<?php
/** JiuLiu Chat 10.3.1 — backend helpers. PHP 8.0+ */
declare(strict_types=1);
const JL_SITE_VERSION = '10.3.1';
const JL_PLATFORMS = ['windows','android','macos','linux','ios','other'];
const JL_ALLOWED_APPS = ['exe','msi','msix','apk','aab','dmg','pkg','deb','rpm','appimage','ipa','zip','tar.gz','tar.xz','tar.bz2'];
const JL_IMAGES = ['png','jpg','jpeg','webp','gif','avif','svg','bmp'];
const JL_ICONS = ['ico','png','svg','webp','jpg','jpeg'];
define('JL_PRIVATE_DIR', __DIR__ . '/private');
define('JL_APP_DIR', dirname(__DIR__) . '/app');

// Security policy: change these values to suit your audience. Applied per origin IP.
const JL_LOGIN_MAX_FAILURES = 8;
const JL_LOGIN_WINDOW_SECONDS = 900;
const JL_LOGIN_BAN_SECONDS = 1800;

function jl_admin_start_session(): void {
    if (session_status() === PHP_SESSION_ACTIVE) return;
    ini_set('session.use_strict_mode', '1');
    ini_set('session.use_only_cookies', '1');
    session_name('jiuliu_admin_session');
    session_set_cookie_params([
      'lifetime'=>0,'path'=>'/admin/','secure'=>true,
      'httponly'=>true,'samesite'=>'Strict'
    ]);
    session_start();
}

/** A single exclusive lock covers check + verification + update for each IP. */
function jl_login_attempt(string $ip, callable $verify): array {
    if (!is_dir(JL_PRIVATE_DIR) || !is_writable(JL_PRIVATE_DIR)) {
        throw new RuntimeException('后台私有数据目录不可写，请检查 PHP-FPM 文件权限');
    }
    // Never use untrusted X-Forwarded-For / CF-Connecting-IP HTTP headers here.
    $path = JL_PRIVATE_DIR.'/attempt-'.hash('sha256', $ip).'.json';
    $fp = fopen($path, 'c+');
    if ($fp === false) throw new RuntimeException('登录限速文件无法创建');
    try {
        chmod($path,0600);
        if (!flock($fp, LOCK_EX)) throw new RuntimeException('登录限速锁不可用');
        rewind($fp);
        $raw=stream_get_contents($fp);
        $state=json_decode($raw ?: '{}',true);
        if (!is_array($state)) $state=[];
        $now=time();
        if ((int)($state['blockedUntil']??0)>$now) {
            return ['ok'=>false,'blocked'=>true,'wait'=>(int)$state['blockedUntil']-$now];
        }
        if ($now-(int)($state['startedAt']??0)>JL_LOGIN_WINDOW_SECONDS) {
            $state=['startedAt'=>$now,'failures'=>0,'blockedUntil'=>0];
        }
        $ok=(bool)$verify();
        if ($ok) $state=['startedAt'=>$now,'failures'=>0,'blockedUntil'=>0];
        else {
            $state['failures']=(int)($state['failures']??0)+1;
            if ($state['failures']>=JL_LOGIN_MAX_FAILURES) {
                $state['blockedUntil']=$now+JL_LOGIN_BAN_SECONDS;
            }
        }
        rewind($fp);
        if (!ftruncate($fp,0)) throw new RuntimeException('登录限速状态保存失败');
        if (fwrite($fp,json_encode($state,JSON_THROW_ON_ERROR))===false) {
            throw new RuntimeException('登录限速状态保存失败');
        }
        fflush($fp);
        if ($ok) return ['ok'=>true,'blocked'=>false,'wait'=>0];
        if ((int)($state['blockedUntil']??0)>$now) {
            return ['ok'=>false,'blocked'=>true,'wait'=>JL_LOGIN_BAN_SECONDS];
        }
        return ['ok'=>false,'blocked'=>false,'wait'=>0,
          'remaining'=>max(0,JL_LOGIN_MAX_FAILURES-$state['failures'])];
    } finally {
        flock($fp,LOCK_UN);
        fclose($fp);
    }
}

function jl_login_cleanup(): void {
    if (random_int(1,50)!==1) return;
    $now=time(); $checked=0;
    foreach (glob(JL_PRIVATE_DIR.'/attempt-*.json') ?: [] as $path) {
        if (++$checked>300) break;
        if (!is_link($path) && is_file($path) && filemtime($path)<$now-7*86400) @unlink($path);
    }
}

function jl_verify_captcha(string $given): bool {
    $hash = (string)($_SESSION['captcha_hash'] ?? '');
    $expires=(int)($_SESSION['captcha_expires']??0);
    unset($_SESSION['captcha_hash'],$_SESSION['captcha_expires']);
    $given=strtoupper(trim($given));
    return $hash!=='' && $expires>=time() && (bool)preg_match('/\A[A-Z2-9]{5}\z/D',$given)
      && hash_equals($hash,hash('sha256',$given));
}


function jl_ext(string $name): string {
    $name = strtolower($name);
    foreach (['tar.gz','tar.xz','tar.bz2'] as $compound) {
        if (str_ends_with($name, '.'.$compound)) return $compound;
    }
    return strtolower((string)pathinfo($name, PATHINFO_EXTENSION));
}
function jl_platform(string $ext): string {
    return match ($ext) {
        'exe','msi','msix' => 'windows',
        'apk','aab' => 'android',
        'dmg','pkg' => 'macos',
        'deb','rpm','appimage','tar.gz','tar.xz','tar.bz2' => 'linux',
        'ipa' => 'ios',
        default => 'other'
    };
}
function jl_is_installable(string $ext): bool {
    return !in_array($ext, ['aab','ipa'], true);
}
function jl_public_files(string $dir, string $folder, array $exts): array {
    if (!is_dir($dir)) return [];
    $out = [];
    foreach (scandir($dir) ?: [] as $name) {
        if ($name === '.' || $name === '..' || str_starts_with($name, '.') || is_link($dir.'/'.$name)) continue;
        if (!is_file($dir.'/'.$name) || !in_array(jl_ext($name), $exts, true)) continue;
        $st = stat($dir.'/'.$name);
        if (!$st) continue;
        $out[] = ['name'=>$name,'url'=>$folder.'/'.rawurlencode($name).'?v='.$st['mtime'],
          'mtime'=>$st['mtime'],'size'=>$st['size'],'ext'=>jl_ext($name)];
    }
    usort($out, fn($a,$b)=> ($a['mtime'] <=> $b['mtime']) ?: strnatcasecmp($a['name'],$b['name']));
    return $out;
}
function jl_default_data(): array {
    return ['schema'=>1,'siteVersion'=>JL_SITE_VERSION,'current'=>[], 'history'=>[], 'hashes'=>[], 'updatedAt'=>0];
}
function jl_read_php_data(string $name, array $fallback): array {
    $path = JL_PRIVATE_DIR.'/'.$name.'.php';
    if (!is_file($path)) return $fallback;
    $value = require $path;
    return is_array($value) ? $value : $fallback;
}
function jl_read_data(): array {
    return array_replace(jl_default_data(), jl_read_php_data('releases', []));
}
function jl_write_php_data(string $name, array $value): void {
    if (!is_dir(JL_PRIVATE_DIR) && !mkdir(JL_PRIVATE_DIR, 0700, true) && !is_dir(JL_PRIVATE_DIR)) throw new RuntimeException('Cannot create private directory');
    $target = JL_PRIVATE_DIR.'/'.$name.'.php';
    $temp = JL_PRIVATE_DIR.'/.write-'.bin2hex(random_bytes(12)).'.php';
    try {
        $content = "<?php\n/* Private state — never serve raw PHP source. */\nreturn " . var_export($value, true) . ";\n";
        if (file_put_contents($temp, $content, LOCK_EX) === false) throw new RuntimeException('Write failure');
        chmod($temp, 0600);
        if (!rename($temp, $target)) throw new RuntimeException('Atomic rename failure');
    } finally { if (is_file($temp)) unlink($temp); }
}
function jl_valid_filename(string $name): bool {
    return $name !== '' && !str_contains($name, '/') && !str_contains($name, '\\') &&
      !str_starts_with($name,'.') && (bool)preg_match('/\A[A-Za-z0-9][A-Za-z0-9_.()\- ]{0,180}\z/D', $name) &&
      !str_ends_with($name, '.') && in_array(jl_ext($name), JL_ALLOWED_APPS, true);
}
function jl_all_packages(): array {
    return jl_public_files(JL_APP_DIR, 'app', JL_ALLOWED_APPS);
}
function jl_find_file(array $items, string $name): ?array {
    foreach ($items as $item) if ($item['name'] === $name) return $item;
    return null;
}
function jl_fingerprint(array $file): string {
    return $file['size'].':'.$file['mtime'];
}
function jl_get_sha(array $data, array $file): ?string {
    $rec = $data['hashes'][$file['name']] ?? null;
    if (!is_array($rec) || ($rec['fingerprint'] ?? '') !== jl_fingerprint($file)) return null;
    $hash = (string)($rec['sha256'] ?? '');
    return preg_match('/\A[a-f0-9]{64}\z/D', $hash) ? $hash : null;
}
function jl_update_sha(array &$data, array $file): void {
    $real = realpath(JL_APP_DIR.'/'.$file['name']);
    if ($real === false || dirname($real) !== realpath(JL_APP_DIR)) throw new RuntimeException('Invalid package path');
    $sha = hash_file('sha256', $real);
    if ($sha === false) throw new RuntimeException('Hash calculation failed');
    $data['hashes'][$file['name']] = ['fingerprint'=>jl_fingerprint($file),'sha256'=>$sha];
}
function jl_release_public(array $release, array $files, array $data): ?array {
    $file = jl_find_file($files, (string)($release['filename'] ?? ''));
    if (!$file) return null;
    return [
      'platform'=>jl_platform($file['ext']), 'version'=>(string)($release['version']??''),
      'releasedAt'=>(string)($release['releasedAt']??''), 'notesZh'=>(string)($release['notesZh']??''),
      'notesEn'=>(string)($release['notesEn']??''), 'file'=>$file,
      'sha256'=>jl_get_sha($data, $file)
    ];
}
function jl_manifest(): array {
    $root = dirname(__DIR__);
    $data = jl_read_data();
    $all = jl_all_packages();
    $byExt = [];
    foreach ($all as $file) $byExt[$file['ext']] = $file;
    // An explicitly published build has priority over directory timestamp.
    foreach (JL_PLATFORMS as $platform) {
        $release = $data['current'][$platform] ?? null;
        if (!is_array($release)) continue;
        $chosen = jl_find_file($all, (string)($release['filename']??''));
        if ($chosen && jl_platform($chosen['ext']) === $platform) $byExt[$chosen['ext']] = $chosen;
    }
    $apps = array_values($byExt);
    usort($apps, fn($a,$b)=>strnatcasecmp($a['ext'],$b['ext']));
    foreach ($apps as &$file) {
        $file['platform'] = jl_platform($file['ext']);
        $file['installable'] = jl_is_installable($file['ext']);
        $file['sha256'] = jl_get_sha($data, $file);
    }
    unset($file);
    $current = [];
    foreach (JL_PLATFORMS as $platform) {
        $release = $data['current'][$platform] ?? null;
        if (!is_array($release)) continue;
        $public = jl_release_public($release, $all, $data);
        if ($public && $public['platform'] === $platform) $current[$platform] = $public;
    }
    $history = [];
    foreach (($data['history'] ?? []) as $row) {
        if (!is_array($row)) continue;
        $public = jl_release_public($row, $all, $data);
        if ($public) $history[] = $public;
    }
    usort($history, fn($a,$b)=>strcmp($b['releasedAt'],$a['releasedAt']));
    $galleries = [];
    foreach (['main1','main2','main3','main4'] as $dir) {
        $galleries[$dir] = jl_public_files($root.'/'.$dir,$dir,JL_IMAGES);
        // Gallery order follows filenames (01, 02, ...) instead of upload timestamps.
        usort($galleries[$dir], fn($a,$b) => strnatcasecmp($a['name'],$b['name']));
    }
    $icons = jl_public_files($root.'/ico','ico',JL_ICONS);
    $logos = jl_public_files($root.'/logo','logo',JL_IMAGES);
    return ['siteVersion'=>JL_SITE_VERSION,'generatedAt'=>time(), 'favicon'=>$icons?end($icons):null,
      'logo'=>$logos?end($logos):null, 'galleries'=>$galleries,'apps'=>$apps,
      'releases'=>$current, 'history'=>array_slice($history,0,80)];
}
function jl_h(string $value): string {return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');}
