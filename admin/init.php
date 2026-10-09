<?php
/** One-time CLI installer. Never callable through the website. */
declare(strict_types=1);
if (PHP_SAPI !== 'cli') { http_response_code(404); exit('Not found'); }
require_once __DIR__.'/lib.php';

$repairOnly = in_array('--repair-permissions', $argv, true);
$initialized = is_file(JL_PRIVATE_DIR.'/auth.php');
if ($initialized && !$repairOnly) {
    fwrite(STDERR,"Already initialized. Your password and releases are preserved.\n");
    fwrite(STDERR,"For ownership repair only, run: sudo php admin/init.php --repair-permissions\n");
    exit(1);
}
if (!$initialized && $repairOnly) { fwrite(STDERR,"Not initialized yet. Run sudo php admin/init.php\n"); exit(1); }
if (!function_exists('password_hash')) { fwrite(STDERR,"PHP password_hash unavailable\n"); exit(1); }

$isRoot = function_exists('posix_geteuid') && posix_geteuid() === 0;
$workerName='';
$workerUid=null;
$workerGid=null;
if ($isRoot) {
    if (!function_exists('posix_getpwnam')) {
        fwrite(STDERR,"POSIX extension needed to identify the PHP-FPM account.\n");exit(1);
    }
    $default = posix_getpwnam('www') ? 'www' : (posix_getpwnam('www-data') ? 'www-data' : '');
    echo "PHP-FPM worker user".($default ? " [{$default}]" : '').": ";
    $workerName=trim((string)fgets(STDIN));
    if ($workerName==='') $workerName=$default;
    if ($workerName==='' || !preg_match('/\A[a-z_][a-z0-9_\-]*\$?\z/iD',$workerName)) {
        fwrite(STDERR,"Invalid user. Specify the actual PHP-FPM worker account.\n"); exit(1);
    }
    $worker=posix_getpwnam($workerName);
    if ($worker===false || (int)$worker['uid']===0) {
        fwrite(STDERR,"PHP-FPM worker account not found or is root; refusing installation.\n");exit(1);
    }
    $workerUid=(int)$worker['uid'];$workerGid=(int)$worker['gid'];
}

function jl_install_prepare(string $path,int $mode,?int $uid,?int $gid): void {
    if (is_link($path)) throw new RuntimeException('Symlink forbidden in install path: '.$path);
    if (!is_dir($path)) {
        if (!mkdir($path,$mode,true) && !is_dir($path)) throw new RuntimeException('Cannot create '.$path);
    }
    if ($uid!==null && (!chown($path,$uid) || !chgrp($path,$gid))) {
        throw new RuntimeException('Cannot assign PHP-FPM owner for '.$path);
    }
    if (!chmod($path,$mode)) throw new RuntimeException('Cannot set permissions for '.$path);
}
function jl_install_chown_state(?int $uid,?int $gid): void {
    foreach (scandir(JL_PRIVATE_DIR) ?: [] as $filename) {
        if ($filename==='.' || $filename==='..') continue;
        $path=JL_PRIVATE_DIR.'/'.$filename;
        if (is_link($path)) throw new RuntimeException('Symlink forbidden in private directory');
        if (!is_file($path)) continue;
        if ($uid!==null && (!chown($path,$uid) || !chgrp($path,$gid))) {
            throw new RuntimeException('Cannot set private file owner: '.$filename);
        }
        if (!chmod($path,0600)) throw new RuntimeException('Cannot protect private file: '.$filename);
    }
}

try {
    // App releases are public downloads; allow Nginx to read them and PHP-FPM to upload.
    jl_install_prepare(JL_APP_DIR,0755,$workerUid,$workerGid);
    jl_install_prepare(JL_PRIVATE_DIR,0700,$workerUid,$workerGid);
    if (!$isRoot && (!is_writable(JL_PRIVATE_DIR) || !is_writable(JL_APP_DIR))) {
        throw new RuntimeException('Folders are not writable by this account. Run sudo php admin/init.php once so it can automatically set permissions.');
    }
    if ($repairOnly) {
        jl_install_chown_state($workerUid,$workerGid);
        echo "Permissions repaired. No password or release data changed.\n";
        exit(0);
    }
    echo "JiuLiu Chat website admin v10.2.0\n";
    echo "Choose any non-empty password (no minimum length / complexity restrictions).\n";
    echo "Password: ";
    $pw=rtrim((string)fgets(STDIN),"\r\n");
    echo "Confirm: ";
    $confirmation=rtrim((string)fgets(STDIN),"\r\n");
    if ($pw==='' || $pw!==$confirmation) {
        throw new RuntimeException('Password cannot be empty; both entries must match.');
    }
    jl_write_php_data('auth',['password_hash'=>password_hash($pw,PASSWORD_DEFAULT),'createdAt'=>time()]);
    if (!is_file(JL_PRIVATE_DIR.'/releases.php')) jl_write_php_data('releases',jl_default_data());
    jl_install_chown_state($workerUid,$workerGid);
    echo "Initialized. Private data owned by ".($workerName!==''?$workerName:'current CLI user').".\n";
    echo "Remember to configure the Nginx deny rules before opening the admin interface.\n";
    echo "Open https://YOUR-DOMAIN/admin/ to sign in.\n";
} catch (Throwable $e) {
    fwrite(STDERR,"Install failed: ".$e->getMessage()."\n");
    exit(1);
}
