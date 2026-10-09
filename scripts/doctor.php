<?php
declare(strict_types=1);
if (PHP_SAPI !== 'cli') {http_response_code(404);exit;}
$root = dirname(__DIR__).'/site';
$good = true;
function check(string $name, bool $ok): void {
  global $good;
  echo ($ok ? '[PASS] ' : '[FAIL] ').$name."\n";
  if (!$ok) $good = false;
}
check('PHP >= 8.0', PHP_VERSION_ID >= 80000);
check('password_hash, hash_file, json',function_exists('password_hash') && function_exists('hash_file') && function_exists('json_encode'));
check('website homepage',is_file($root.'/index.html'));
check('manifest.php',is_file($root.'/manifest.php'));
check('admin backend',is_file($root.'/admin/index.php'));
check('app directory writable',is_dir($root.'/app') && is_writable($root.'/app'));
check('private directory writable',is_dir($root.'/admin/private') && is_writable($root.'/admin/private'));
check('admin initialized',is_file($root.'/admin/private/auth.php'));
echo "Note: Also check public HTTPS, upload size, and private-path access in your web server.\n";
exit($good ? 0 : 1);
