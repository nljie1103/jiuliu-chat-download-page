<?php
/** One-time secure CLI password initialization; run via php admin/init.php */
declare(strict_types=1);
if (PHP_SAPI !== 'cli') {http_response_code(404);exit('Not found');}
require_once __DIR__.'/lib.php';
if (is_file(JL_PRIVATE_DIR.'/auth.php')) {fwrite(STDERR, "Already initialized. Change password in the admin dashboard.\n");exit(1);}
if (!function_exists('password_hash')) {fwrite(STDERR,"password_hash unavailable\n");exit(1);}
echo "JiuLiu Chat website admin v10.0.0\n";
echo "Set an admin password (minimum 12 characters, unique).\n";
echo "Password: ";
$pw = trim((string)fgets(STDIN));
echo "Confirm: ";
$confirm = trim((string)fgets(STDIN));
if (strlen($pw)<12 || strlen($pw)>512 || $pw!==$confirm) {fwrite(STDERR,"Password too short or confirmation mismatch.\n");exit(1);}
jl_write_php_data('auth',['password_hash'=>password_hash($pw,PASSWORD_DEFAULT),'createdAt'=>time()]);
if (!is_file(JL_PRIVATE_DIR.'/releases.php')) jl_write_php_data('releases',jl_default_data());
echo "Initialized. Open https://YOUR-DOMAIN/admin/ to sign in.\n";
