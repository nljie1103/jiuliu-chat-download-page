<?php
/** JiuLiu Chat release management dashboard v10.3.1 */
declare(strict_types=1);
require_once __DIR__ . '/lib.php';
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('Referrer-Policy: no-referrer');
header("Content-Security-Policy: default-src 'self'; base-uri 'none'; form-action 'self'; object-src 'none'; frame-ancestors 'none'; script-src 'self'; style-src 'self'");
header('Cache-Control: no-store, no-cache, must-revalidate');
// Production website: HTTPS is mandatory for EVERY admin request.
// Never trust HTTP_HOST, X-Forwarded-* or loopback claims for TLS bypass.
$isHttps = !empty($_SERVER['HTTPS']) && strtolower((string)$_SERVER['HTTPS']) !== 'off';
$remote = (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown');
if (!$isHttps) {http_response_code(403);exit('Administration requires HTTPS. Enable TLS and ensure PHP-FPM receives HTTPS=on.');}
jl_admin_start_session();
if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(32));
if (!empty($_SESSION['auth']) && ((time()-(int)($_SESSION['last_seen']??0)) > 14400)) unset($_SESSION['auth']);
if (!empty($_SESSION['auth'])) $_SESSION['last_seen'] = time();
$initialized = is_file(JL_PRIVATE_DIR . '/auth.php');
// Invalidate other authenticated sessions whenever the admin password changes.
// Sessions from older builds without auth_rev must sign in again.
if ($initialized && !empty($_SESSION['auth'])) {
    $activeHash = (string)(jl_read_php_data('auth',[])['password_hash'] ?? '');
    if (empty($_SESSION['auth_rev']) || !hash_equals((string)$_SESSION['auth_rev'], hash('sha256',$activeHash))) {
        unset($_SESSION['auth'],$_SESSION['auth_rev']);
    }
}
$logged = $initialized && !empty($_SESSION['auth']);
$error = '';
$notice = (string)($_SESSION['notice']??'');unset($_SESSION['notice']);

function jl_redirect(string $msg): never {
    $_SESSION['notice'] = $msg;
    header('Location: ./');exit;
}
function jl_post(string $key, int $max=5000): string {
    $s = (string)($_POST[$key]??'');
    if (strlen($s)>$max) throw new RuntimeException($key.' exceeds size limit');
    return trim($s);
}
function jl_password_post(string $key): string {
    $value = $_POST[$key] ?? '';
    if (!is_string($value) || strlen($value) > 4096) throw new RuntimeException('密码输入无效');
    return $value;
}
function jl_validate_release(string $platform, array $files): array {
    if (!in_array($platform,JL_PLATFORMS,true)) throw new RuntimeException('Invalid platform');
    $filename = jl_post('filename',190);
    $file = jl_find_file($files,$filename);
    if (!$file || jl_platform($file['ext']) !== $platform) throw new RuntimeException('请先选择匹配此平台的实际安装包');
    $version = jl_post('version',50);
    if (!preg_match('/\A[0-9A-Za-z][0-9A-Za-z.\-_+]{0,49}\z/D',$version)) throw new RuntimeException('版本号格式不正确');
    $date = jl_post('releasedAt',20);
    if (!preg_match('/\A20\d\d-\d\d-\d\d\z/D',$date)) throw new RuntimeException('日期格式不正确');
    [$year,$month,$day]=array_map('intval',explode('-',$date));
    if (!checkdate($month,$day,$year)) throw new RuntimeException('发布日期无效');
    return ['platform'=>$platform,'version'=>$version,'releasedAt'=>$date,'notesZh'=>jl_post('notesZh',8000),'notesEn'=>jl_post('notesEn',8000),'filename'=>$file['name']];
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    try {
        if (!hash_equals((string)($_SESSION['csrf']??''), (string)($_POST['csrf']??''))) throw new RuntimeException('安全令牌已过期，请刷新页面');
        $action = jl_post('action',50);
        if ($action === 'login' && $initialized && !$logged) {
            $password = jl_password_post('password');
            $captchaInput = jl_post('captcha',20);
            $auth = jl_read_php_data('auth',[]);
            $captchaValid = jl_verify_captcha($captchaInput);
            $result = jl_login_attempt($remote, static function () use ($captchaValid,$password,$auth): bool {
                // The one-time CAPTCHA is checked server-side before password verification.
                return $captchaValid && password_verify($password, (string)($auth['password_hash']??''));
            });
            jl_login_cleanup();
            if (!$result['ok']) {
                if ($result['blocked']) {
                    throw new RuntimeException('此 IP 登录失败次数过多，暂时禁止登录。约 '.max(1,(int)ceil($result['wait']/60)).' 分钟后再试。');
                }
                throw new RuntimeException('密码或验证码错误，或者验证码已过期。剩余尝试次数：'.$result['remaining']);
            }
            session_regenerate_id(true);
            $_SESSION['auth']=true;$_SESSION['auth_rev']=hash('sha256',(string)($auth['password_hash']??''));$_SESSION['last_seen']=time();
            $_SESSION['csrf']=bin2hex(random_bytes(32));
            jl_redirect('登录成功');
        }
        if (!$logged) throw new RuntimeException('请先登录后台');
        if ($action === 'logout') {
            $_SESSION=[];session_regenerate_id(true);$_SESSION['csrf']=bin2hex(random_bytes(32));
            jl_redirect('已退出');
        }
        $data = jl_read_data();
        $files = jl_all_packages();
        if ($action === 'save_release') {
            $platform = jl_post('platform',20);
            $release = jl_validate_release($platform,$files);
            $old = $data['current'][$platform]??null;
            if (is_array($old) && ($old['version']??'')!=='' && ($old['version']!==$release['version'] || $old['filename']!==$release['filename'])) {
                array_unshift($data['history'],$old);
                $data['history'] = array_slice($data['history'],0,80);
            }
            $file = jl_find_file($files,$release['filename']);
            jl_update_sha($data,$file);
            $data['current'][$platform]=$release;
            $data['updatedAt']=time();
            jl_write_php_data('releases',$data);
            jl_redirect('已发布 '.strtoupper($platform).' '.$release['version'].'；前台和校验值已同步');
        }
        if ($action === 'delete_history') {
            $idx = filter_var(jl_post('index',5),FILTER_VALIDATE_INT);
            if ($idx===false || $idx<0 || !isset($data['history'][$idx])) throw new RuntimeException('历史记录不存在');
            array_splice($data['history'],$idx,1);
            $data['updatedAt']=time();jl_write_php_data('releases',$data);
            jl_redirect('已移除历史发布记录（没有删除安装包）');
        }
        if ($action === 'hash_all') {
            foreach ($files as $file) jl_update_sha($data,$file);
            $data['updatedAt']=time();jl_write_php_data('releases',$data);
            jl_redirect('已计算 '.count($files).' 个安装包的 SHA-256');
        }
        if ($action === 'upload') {
            $upload=$_FILES['package']??null;
            if (!is_array($upload) || ($upload['error']??UPLOAD_ERR_NO_FILE)!==UPLOAD_ERR_OK) {
                $code=(int)($upload['error']??UPLOAD_ERR_NO_FILE);
                throw new RuntimeException('文件上传失败（代码 '.$code.'）；请检查 PHP 上传大小限制');
            }
            $name=(string)($upload['name']??'');
            if (!jl_valid_filename($name)) throw new RuntimeException('文件名只能使用英文字母、数字、空格和 ._-()，且必须为允许的安装包后缀');
            if ((int)$upload['size']<=0 || (int)$upload['size']>1024*1024*1024) throw new RuntimeException('文件大小必须在 1 B 至 1 GB 之间');
            if (!is_uploaded_file((string)$upload['tmp_name'])) throw new RuntimeException('无效的上传来源');
            $dest=JL_APP_DIR.'/'.$name;
            if (file_exists($dest) || is_link($dest)) throw new RuntimeException('同名文件已经存在，请先重命名本次上传文件');
            if (!is_dir(JL_APP_DIR) || !is_writable(JL_APP_DIR)) throw new RuntimeException('app 目录不可写，请检查 PHP 运行账户权限');
            if (!move_uploaded_file((string)$upload['tmp_name'],$dest)) throw new RuntimeException('保存安装包失败');
            chmod($dest,0644);
            $uploaded=jl_find_file(jl_all_packages(),$name);
            if (!$uploaded) throw new RuntimeException('保存后未能识别安装包');
            jl_update_sha($data,$uploaded);
            $data['updatedAt']=time();jl_write_php_data('releases',$data);
            jl_redirect('已上传 '.$name.'，现在可在相应平台选择并发布');
        }
        if ($action === 'change_password') {
            $auth=jl_read_php_data('auth',[]);
            if (!password_verify(jl_password_post('old_password'),(string)($auth['password_hash']??''))) throw new RuntimeException('原密码不正确');
            $new=jl_password_post('new_password');
            if ($new === '' || $new!==jl_password_post('confirm_password')) throw new RuntimeException('新密码不能为空且两次输入必须一致');
            $newHash=password_hash($new,PASSWORD_DEFAULT);
            jl_write_php_data('auth',['password_hash'=>$newHash,'createdAt'=>time()]);
            $_SESSION['auth_rev']=hash('sha256',$newHash);
            session_regenerate_id(true);
            jl_redirect('后台登录密码已修改');
        }
        throw new RuntimeException('未知操作');
    } catch (Throwable $e) { $error=$e->getMessage(); }
}
$files = $logged ? jl_all_packages() : [];
$data = $logged ? jl_read_data() : jl_default_data();
$platformNames=['windows'=>'Windows','android'=>'Android','macos'=>'macOS','linux'=>'Linux','ios'=>'iOS','other'=>'其他归档'];
$csrf = jl_h((string)$_SESSION['csrf']);
?><!doctype html>
<html lang="zh-CN" data-theme="dark"><head><script src="./admin-theme.js?v=10.3.1"></script><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>九流Chat · 发布管理</title><link rel="stylesheet" href="./admin.css?v=10.3.1"><link rel="stylesheet" href="./admin-refined.css?v=10.3.1"></head>
<body><div class="bg-glow"></div><main class="layout">
<header class="topbar"><a class="brand" href="../"><span class="brand-icon">九</span><span><strong>九流Chat</strong><small>RELEASE MANAGER / 10.3.1</small></span></a><div class="top-actions"><button class="admin-theme-switch" type="button" id="admin-theme-switch" aria-label="切换日间夜间模式" title="切换日间夜间模式"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"/></svg><span>外观</span></button><a href="../" target="_blank" rel="noopener">查看官网 ↗</a><?php if($logged): ?><form method="post"><input type="hidden" name="csrf" value="<?=$csrf?>"><button class="ghost" name="action" value="logout">退出登录</button></form><?php endif ?></div></header>
<?php if ($notice): ?><div class="notice ok" role="status"><?=jl_h($notice)?></div><?php endif ?>
<?php if ($error): ?><div class="notice error" role="alert"><?=jl_h($error)?></div><?php endif ?>
<?php if (!$initialized): ?>
<section class="login card"><div class="kicker">INITIAL SETUP</div><h1>后台尚未初始化</h1><p>为了防止访问者抢先设置管理员，首次密码必须在服务器终端初始化。请先按照 README.md 配置 Nginx 私有目录保护。全新部署可使用安装程序自动设置私有目录权限。</p><p>在网站根目录运行：</p><pre>sudo php admin/init.php</pre><p>完成后刷新当前页面。请先确保 PHP 已启用，并通过 HTTPS 访问。</p></section>
<?php elseif (!$logged): ?>
<section class="login card"><div class="kicker">WELCOME BACK</div><h1>登录发布后台</h1><p>管理各平台版本、更新日志、安装包和安全校验。</p><form method="post"><input type="hidden" name="csrf" value="<?=$csrf?>"><label>管理员密码<input required type="password" name="password" autocomplete="current-password"></label><div class="captcha-wrap"><label for="captcha-input">图形验证码</label><div class="captcha-inline"><input id="captcha-input" required type="text" name="captcha" maxlength="5" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="输入图中 5 位字符"><img id="captcha-image" src="./captcha.php?r=<?=bin2hex(random_bytes(8))?>" alt="五位字母数字图形验证码" width="196" height="64"></div><button class="ghost captcha-refresh" id="captcha-refresh" type="button">看不清？换一张 ↻</button></div><p class="captcha-hint">连续错误 <?=JL_LOGIN_MAX_FAILURES?> 次，此 IP 暂停登录 <?=JL_LOGIN_BAN_SECONDS/60?> 分钟。验证码有效 3 分钟，提交一次后即失效。</p><button class="primary" name="action" value="login">安全登录 →</button></form></section>
<?php else: ?>
<div class="intro"><div><div class="kicker">PUBLISH & MANAGE</div><h1>软件发布中心 <span>v10.3.1</span></h1><p>填写版本、日期和中英文更新日志，选择已上传安装包，点击发布即可同步到官网。</p></div><div class="metric"><b><?=count($files)?></b><small>已识别安装包</small></div></div>
<section class="card panel"><div class="panel-title"><div><div class="kicker">01 / RELEASES</div><h2>各平台当前版本</h2></div><span class="hint">官网版本 10.3.1 ≠ 客户端版本</span></div>
<nav class="tabs" aria-label="平台选择"><?php foreach($platformNames as $k=>$name):?><button type="button" class="tab" data-platform="<?=jl_h($k)?>"><?=jl_h($name)?><?php if(isset($data['current'][$k])):?><i>●</i><?php endif?></button><?php endforeach?></nav>
<?php foreach($platformNames as $platform=>$name):
    $release=is_array($data['current'][$platform]??null)?$data['current'][$platform]:[];
    $choices=array_values(array_filter($files, fn($f)=>jl_platform($f['ext'])===$platform)); ?>
<form method="post" class="release-form" data-form-platform="<?=jl_h($platform)?>">
<input type="hidden" name="csrf" value="<?=$csrf?>"><input type="hidden" name="platform" value="<?=jl_h($platform)?>">
<div class="fields"><label>客户端版本号<input type="text" required name="version" maxlength="50" placeholder="例如 3.1.0" value="<?=jl_h((string)($release['version']??''))?>"></label>
<label>发布日期<input required type="date" name="releasedAt" value="<?=jl_h((string)($release['releasedAt']??date('Y-m-d')))?>"></label>
<label class="full">关联安装包<select required name="filename"><option value="">请选择 /app 里的安装包</option><?php foreach($choices as $file):?><option value="<?=jl_h($file['name'])?>" <?=($release['filename']??'')===$file['name']?'selected':''?>><?=jl_h($file['name'])?> · <?=number_format($file['size']/1048576,1)?> MB</option><?php endforeach?></select><?php if (!$choices): ?><span class="warn">此平台尚无安装包，请先在下方上传或使用 FTP 放入 /app。</span><?php endif?></label>
<label class="full">中文更新日志（每行一条）<textarea name="notesZh" rows="4" maxlength="8000" placeholder="新增……&#10;优化……&#10;修复……"><?=jl_h((string)($release['notesZh']??''))?></textarea></label>
<label class="full">English release notes（可选）<textarea name="notesEn" rows="3" maxlength="8000" placeholder="Added...&#10;Fixed..."><?=jl_h((string)($release['notesEn']??''))?></textarea></label></div>
<div class="form-footer"><span>发布时自动计算当前安装包的 SHA-256，旧版本自动进入历史记录。</span><button class="primary" name="action" value="save_release" <?=!$choices?'disabled':''?>>发布 <?=jl_h($name)?> 版本</button></div>
</form><?php endforeach?></section>
<div class="two-col"><section class="card panel"><div class="panel-title"><div><div class="kicker">02 / PACKAGE UPLOAD</div><h2>安装包上传</h2></div></div>
<form method="post" enctype="multipart/form-data" class="upload-form"><input type="hidden" name="csrf" value="<?=$csrf?>"><label>选择安装包<input type="file" name="package" required accept=".exe,.msi,.msix,.apk,.aab,.dmg,.pkg,.deb,.rpm,.AppImage,.ipa,.zip,.gz,.xz,.bz2"></label><p>支持 EXE、MSI、APK 等；同名不会覆盖。文件超过 PHP 上传上限时，可继续通过宝塔文件管理器上传至 <code>/app</code>，这里会自动识别。</p><button class="primary" name="action" value="upload">上传文件</button></form></section>
<section class="card panel"><div class="panel-title"><div><div class="kicker">03 / INTEGRITY</div><h2>安装包校验</h2></div></div><p>发布新版本时自动计算 SHA-256。对于以前通过 FTP 上传的文件，也可以在这里批量生成校验值。</p><form method="post"><input type="hidden" name="csrf" value="<?=$csrf?>"><button class="secondary" name="action" value="hash_all">为全部安装包生成 SHA-256</button></form><p class="hint">大文件计算可能需要一些时间；仅在手动发布/操作时计算，不会拖慢访客打开网页。</p></section></div>
<section class="card panel"><div class="panel-title"><div><div class="kicker">04 / PACKAGE LIBRARY</div><h2>已识别安装包</h2></div></div><div class="table-wrap"><table><thead><tr><th>文件名</th><th>所属平台</th><th>大小</th><th>SHA-256</th></tr></thead><tbody><?php foreach(array_reverse($files) as $file):$hash=jl_get_sha($data,$file); ?><tr><td><?=jl_h($file['name'])?></td><td><?=jl_h($platformNames[jl_platform($file['ext'])]??'其他')?></td><td><?=number_format($file['size']/1048576,2)?> MB</td><td class="hash"><?= $hash ? '<code title="'.jl_h($hash).'">'.jl_h(substr($hash,0,16)).'…</code>' : '<span class="hint">尚未生成</span>' ?></td></tr><?php endforeach?><?php if(!$files):?><tr><td colspan="4">暂无安装包</td></tr><?php endif?></tbody></table></div></section>
<section class="card panel"><div class="panel-title"><div><div class="kicker">05 / HISTORY</div><h2>历史发布记录</h2></div></div><?php if(!$data['history']):?><p class="hint">首次发布后，更新版本时旧版会自动进入历史记录。安装包不会被删除。</p><?php else:?><div class="history-list"><?php foreach($data['history'] as $i=>$old):?><article class="history-item"><div><strong><?=jl_h(strtoupper((string)($old['platform']??'')))?> · <?=jl_h((string)($old['version']??''))?></strong><p><?=jl_h((string)($old['filename']??''))?> · <?=jl_h((string)($old['releasedAt']??''))?></p></div><form method="post" data-confirm="移除这条历史记录？不会删除安装包。"><input type="hidden" name="csrf" value="<?=$csrf?>"><input type="hidden" name="index" value="<?=$i?>"><button class="ghost" name="action" value="delete_history">移除记录</button></form></article><?php endforeach?></div><?php endif?></section>
<section class="card panel"><div class="panel-title"><div><div class="kicker">06 / SECURITY</div><h2>修改后台密码</h2></div></div><form method="post" class="password-form"><input type="hidden" name="csrf" value="<?=$csrf?>"><label>原密码<input type="password" name="old_password" required autocomplete="current-password"></label><label>新密码<input type="password" name="new_password" required autocomplete="new-password"></label><label>确认新密码<input type="password" name="confirm_password" required autocomplete="new-password"></label><button class="secondary" name="action" value="change_password">更新密码</button></form></section>
<?php endif ?>
<footer><span>九流Chat · 网站发布管理 v10.3.1</span><span>所有发布信息保存在本机，不依赖第三方后台。</span></footer>
</main><script src="./admin.js?v=10.3.1"></script></body></html>
