<?php
// JiuLiu Chat public asset manifest.
// Scans only the fixed public folders below. No user supplied path is accepted.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');

$root = __DIR__;

function compound_extension($name) {
    $lower = strtolower($name);
    foreach (array('tar.gz', 'tar.xz', 'tar.bz2') as $ext) {
        if (substr($lower, -strlen('.' . $ext)) === '.' . $ext) return $ext;
    }
    $ext = strtolower(pathinfo($name, PATHINFO_EXTENSION));
    return $ext;
}

function public_file($folder, $name, $mtime, $size) {
    return array(
        'name' => $name,
        'url' => $folder . '/' . rawurlencode($name) . '?v=' . $mtime,
        'mtime' => $mtime,
        'size' => $size,
        'ext' => compound_extension($name),
    );
}

function scan_public_folder($root, $folder, $allowedExts) {
    $dir = $root . DIRECTORY_SEPARATOR . $folder;
    if (!is_dir($dir)) return array();
    $out = array();
    $items = @scandir($dir);
    if ($items === false) return array();
    foreach ($items as $name) {
        if ($name === '.' || $name === '..' || substr($name, 0, 1) === '.') continue;
        $path = $dir . DIRECTORY_SEPARATOR . $name;
        if (!is_file($path)) continue;
        $ext = compound_extension($name);
        if (!in_array($ext, $allowedExts, true)) continue;
        $mtime = @filemtime($path);
        $size = @filesize($path);
        $out[] = public_file($folder, $name, $mtime === false ? 0 : $mtime, $size === false ? 0 : $size);
    }
    // Stable chronological order: oldest -> newest. Filename breaks ties deterministically.
    usort($out, function ($a, $b) {
        if ($a['mtime'] === $b['mtime']) return strnatcasecmp($a['name'], $b['name']);
        return $a['mtime'] <=> $b['mtime'];
    });
    return $out;
}

function newest_item($items) {
    if (!$items) return null;
    return $items[count($items) - 1];
}

$imageExts = array('png','jpg','jpeg','webp','gif','avif','svg','bmp');
$iconExts = array('ico','png','svg','webp','jpg','jpeg');
$appExts = array('exe','msi','msix','apk','aab','dmg','pkg','deb','rpm','appimage','ipa','zip','tar.gz','tar.xz','tar.bz2');

$main1 = scan_public_folder($root, 'main1', $imageExts);
$main2 = scan_public_folder($root, 'main2', $imageExts);
$main3 = scan_public_folder($root, 'main3', $imageExts);
// Be tolerant of the common typo requested during setup: /miain3.
if (!$main3 && is_dir($root . DIRECTORY_SEPARATOR . 'miain3')) {
    $main3 = scan_public_folder($root, 'miain3', $imageExts);
}
$main4 = scan_public_folder($root, 'main4', $imageExts);

$icons = scan_public_folder($root, 'ico', $iconExts);
$logos = scan_public_folder($root, 'logo', $imageExts);

$appsAll = scan_public_folder($root, 'app', $appExts);
// For installers, keep only the newest file for each suffix.
$latestByExt = array();
foreach ($appsAll as $item) {
    $ext = $item['ext'];
    if (!isset($latestByExt[$ext]) || $item['mtime'] > $latestByExt[$ext]['mtime'] || ($item['mtime'] === $latestByExt[$ext]['mtime'] && strnatcasecmp($item['name'], $latestByExt[$ext]['name']) > 0)) {
        $latestByExt[$ext] = $item;
    }
}
$apps = array_values($latestByExt);
usort($apps, function ($a, $b) {
    $cmp = strnatcasecmp($a['ext'], $b['ext']);
    if ($cmp !== 0) return $cmp;
    return strnatcasecmp($a['name'], $b['name']);
});

$response = array(
    'generatedAt' => time(),
    'favicon' => newest_item($icons),
    'logo' => newest_item($logos),
    'galleries' => array(
        'main1' => $main1,
        'main2' => $main2,
        'main3' => $main3,
        'main4' => $main4,
    ),
    'apps' => $apps,
);

echo json_encode($response, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
