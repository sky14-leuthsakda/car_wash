<?php
// src/api/core/helpers.php — ຟັງຊັນຊ່ວຍເຫຼືອກາງສຳລັບ Backend REST API

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

/**
 * ເລີ່ມຕົ້ນ PHP Session ຢ່າງປອດໄພ
 */
function startApiSession(): void
{
    if (session_status() === PHP_SESSION_NONE) {
        session_set_cookie_params([
            'lifetime' => 0,
            'path'     => '/',
            'httponly' => true,
            'samesite' => 'Lax',
        ]);
        session_start();
    }
}

/**
 * ສົ່ງຜົນລັບກັບໄປຫາ Frontend ໃນຮູບແບບ JSON ມາດຕະຖານ
 */
function jsonResponse(bool $success, string $message, mixed $data = null, int $statusCode = 200): never
{
    http_response_code($statusCode);
    echo json_encode([
        'success' => $success,
        'message' => $message,
        'data'    => $data,
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

/**
 * ອ່ານຂໍ້ມູນທີ່ Frontend ສົ່ງມາ (ຮອງຮັບທັງ JSON Body ແລະ Form $_POST)
 */
function getRequestData(): array
{
    $raw = file_get_contents('php://input');
    if (!empty($raw)) {
        $decoded = json_decode($raw, true);
        if (is_array($decoded)) {
            return $decoded;
        }
    }
    return $_POST;
}

/**
 * ຕັດຍະຫວ່າງຂໍ້ຄວາມຢ່າງປອດໄພ
 */
function cleanStr(array $data, string $key, string $default = ''): string
{
    return trim((string) ($data[$key] ?? $default));
}
