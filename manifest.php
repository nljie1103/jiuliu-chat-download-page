<?php
/** Public manifest: no credentials or admin state exposed. */
declare(strict_types=1);
require_once __DIR__ . '/admin/lib.php';
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('X-Content-Type-Options: nosniff');
try {
    echo json_encode(jl_manifest(), JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES|JSON_THROW_ON_ERROR);
} catch (Throwable $e) {
    http_response_code(500);
    echo '{"error":"manifest_unavailable"}';
}
