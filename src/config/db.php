<?php
// src/config/db.php — ເຊື່ອມຕໍ່ຖານຂໍ້ມູນ car_wash_db ໂດຍອ່ານຄ່າລັບຈາກ .env

require_once __DIR__ . '/env.php';

$host   = env('DB_HOST', 'db');
$port   = env('DB_PORT', '3306');
$dbname = env('DB_NAME', 'car_wash_db');
$user   = env('DB_USER', 'root');
$pass   = env('DB_PASSWORD', '');

try {
    $dsn = "mysql:host={$host};port={$port};dbname={$dbname};charset=utf8mb4";
    $pdo = new PDO($dsn, $user, $pass, [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    header('Content-Type: application/json; charset=utf-8');
    $response = [
        'success' => false,
        'message' => 'ເຊື່ອມຕໍ່ຖານຂໍ້ມູນບໍ່ໄດ້ (Database Connection Error)',
    ];
    // ສະແດງລາຍລະອຽດ Error ສະເພາະຕອນ development ເທົ່ານັ້ນ (ປ້ອງກັນຂໍ້ມູນຫຼຸດໃນ production)
    if (env('APP_ENV', 'production') === 'development') {
        $response['error'] = $e->getMessage();
    }
    echo json_encode($response, JSON_UNESCAPED_UNICODE);
    exit;
}
