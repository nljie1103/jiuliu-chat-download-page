<?php
/** Small, self-contained raster CAPTCHA (PHP zlib, no GD or external services). */
declare(strict_types=1);
require_once __DIR__ . '/lib.php';
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');
$isHttps = !empty($_SERVER['HTTPS']) && strtolower((string)$_SERVER['HTTPS']) !== 'off';
if (!$isHttps) { http_response_code(403); exit('HTTPS required'); }
if (!function_exists('gzcompress')) { http_response_code(503); exit('PHP zlib is required'); }
jl_admin_start_session();
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'GET') { http_response_code(405); exit; }

$glyphs = [
 '2'=>['01110','10001','00001','00010','00100','01000','11111'],
 '3'=>['11110','00001','00001','01110','00001','00001','11110'],
 '4'=>['00010','00110','01010','10010','11111','00010','00010'],
 '5'=>['11111','10000','10000','11110','00001','00001','11110'],
 '6'=>['00110','01000','10000','11110','10001','10001','01110'],
 '7'=>['11111','00001','00010','00100','01000','01000','01000'],
 '8'=>['01110','10001','10001','01110','10001','10001','01110'],
 '9'=>['01110','10001','10001','01111','00001','00010','01100'],
 'A'=>['01110','10001','10001','11111','10001','10001','10001'],
 'B'=>['11110','10001','10001','11110','10001','10001','11110'],
 'C'=>['01111','10000','10000','10000','10000','10000','01111'],
 'D'=>['11110','10001','10001','10001','10001','10001','11110'],
 'E'=>['11111','10000','10000','11110','10000','10000','11111'],
 'F'=>['11111','10000','10000','11110','10000','10000','10000'],
 'G'=>['01111','10000','10000','10111','10001','10001','01110'],
 'H'=>['10001','10001','10001','11111','10001','10001','10001'],
 'J'=>['00111','00010','00010','00010','10010','10010','01100'],
 'K'=>['10001','10010','10100','11000','10100','10010','10001'],
 'L'=>['10000','10000','10000','10000','10000','10000','11111'],
 'M'=>['10001','11011','10101','10101','10001','10001','10001'],
 'N'=>['10001','11001','10101','10011','10001','10001','10001'],
 'P'=>['11110','10001','10001','11110','10000','10000','10000'],
 'Q'=>['01110','10001','10001','10001','10101','10010','01101'],
 'R'=>['11110','10001','10001','11110','10100','10010','10001'],
 'S'=>['01111','10000','10000','01110','00001','00001','11110'],
 'T'=>['11111','00100','00100','00100','00100','00100','00100'],
 'U'=>['10001','10001','10001','10001','10001','10001','01110'],
 'V'=>['10001','10001','10001','10001','10001','01010','00100'],
 'W'=>['10001','10001','10001','10101','10101','11011','10001'],
 'X'=>['10001','10001','01010','00100','01010','10001','10001'],
 'Y'=>['10001','10001','01010','00100','00100','00100','00100'],
 'Z'=>['11111','00001','00010','00100','01000','10000','11111'],
];
$alphabet = array_keys($glyphs);
$answer = '';
for ($i=0;$i<5;$i++) $answer .= $alphabet[random_int(0, count($alphabet)-1)];
$_SESSION['captcha_hash'] = hash('sha256', $answer);
$_SESSION['captcha_expires'] = time() + 180;

$w=196; $h=64;
$canvas = array_fill(0, $w * $h, "\xF4\xF7\xFE");
$plot = static function (int $x,int $y,string $rgb) use (&$canvas,$w,$h): void {
    if ($x>=0 && $x<$w && $y>=0 && $y<$h) $canvas[$y*$w+$x]=$rgb;
};
// Deliberately low contrast background noise, without sacrificing readability.
for ($i=0;$i<500;$i++) {
    $x=random_int(0,$w-1);$y=random_int(0,$h-1);
    $plot($x,$y,random_int(0,1) ? "\xC6\xD2\xEA" : "\xDF\xE5\xF2");
}
for ($line=0;$line<5;$line++) {
    $startY=random_int(0,$h-1);$endY=random_int(0,$h-1);
    $rgb=random_int(0,1) ? "\xB5\xC4\xE1" : "\xB6\xD9\xD9";
    for($x=0;$x<$w;$x++) {
        $y=(int)round($startY + ($endY-$startY)*$x/($w-1) + 5*sin($x/15+$line));
        $plot($x,$y,$rgb);
    }
}
for ($i=0;$i<5;$i++) {
    $rows=$glyphs[$answer[$i]];
    $originX=15 + 36*$i + random_int(-2,2);
    $originY=15 + random_int(-5,5);
    $ink=["\x1C\x37\x68","\x27\x4C\x80","\x35\x3C\x88"][random_int(0,2)];
    for($r=0;$r<7;$r++) for($c=0;$c<5;$c++) {
        if ($rows[$r][$c]!=='1') continue;
        for($dy=0;$dy<4;$dy++) for($dx=0;$dx<4;$dx++) {
            $plot($originX+$c*4+$dx,$originY+$r*4+$dy,$ink);
        }
    }
}
$raw='';
for($y=0;$y<$h;$y++) {
    $raw.="\x00"; // PNG row filter: None
    $raw.=implode('',array_slice($canvas,$y*$w,$w));
}
$chunk=static function(string $type,string $payload):string {
    return pack('N',strlen($payload)).$type.$payload.pack('N',crc32($type.$payload));
};
$png="\x89PNG\r\n\x1A\n";
$png.=$chunk('IHDR',pack('NNCCCCC',$w,$h,8,2,0,0,0));
$png.=$chunk('IDAT',gzcompress($raw,6));
$png.=$chunk('IEND','');
header('Content-Type: image/png');
header('Content-Length: '.strlen($png));
echo $png;
