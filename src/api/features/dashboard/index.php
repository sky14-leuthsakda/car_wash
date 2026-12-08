<?php
// src/api/features/dashboard/index.php — API ພາບລວມລະບົບ (ປ້ອງກັນດ້ວຍ RBAC: dashboard.view)

require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../core/rbac.php';

// ກວດສອບສິດທິ RBAC ກ່ອນດຶງຂໍ້ມູນ
$currentUser = requirePermission($pdo, 'dashboard.view');

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    jsonResponse(false, 'ອະນຸຍາດສະເພາະ Method GET ເທົ່ານັ້ນ', null, 405);
}

try {
    $today = date('Y-m-d');

    $customersCount = (int) $pdo->query('SELECT COUNT(*) FROM customers')->fetchColumn();
    $vehiclesCount  = (int) $pdo->query('SELECT COUNT(*) FROM vehicles')->fetchColumn();
    $locationsCount = (int) $pdo->query('SELECT COUNT(*) FROM locations WHERE is_active = 1')->fetchColumn();

    $stmtToday = $pdo->prepare('SELECT COUNT(*) FROM bookings WHERE DATE(booking_date) = ?');
    $stmtToday->execute([$today]);
    $todayBookingsCount = (int) $stmtToday->fetchColumn();

    // ສະແດງລາຍຮັບມື້ນີ້ (ຖ້າມີສິດ reports.view ຫຼື payments.create)
    $stmtRev = $pdo->prepare('SELECT COALESCE(SUM(amount), 0) FROM payments WHERE DATE(payment_date) = ?');
    $stmtRev->execute([$today]);
    $todayRevenue = (float) $stmtRev->fetchColumn();

    $recentBookings = $pdo->query("
        SELECT b.id, b.booking_code, b.booking_date, b.status, b.total_amount,
               c.full_name AS customer_name, c.phone AS customer_phone,
               v.plate_number,
               l.name AS location_name
        FROM bookings b
        JOIN customers c ON c.id = b.customer_id
        JOIN vehicles v ON v.id = b.vehicle_id
        LEFT JOIN locations l ON l.id = b.location_id
        ORDER BY b.id DESC
        LIMIT 6
    ")->fetchAll();

    $locations = $pdo->query("
        SELECT id, name, address, phone, open_hours, status, latitude, longitude
        FROM locations
        WHERE is_active = 1
        ORDER BY id ASC
    ")->fetchAll();

    jsonResponse(true, 'ດຶງຂໍ້ມູນພາບລວມສຳເລັດ', [
        'stats' => [
            'customers_count'      => $customersCount,
            'vehicles_count'       => $vehiclesCount,
            'locations_count'      => $locationsCount,
            'today_bookings_count' => $todayBookingsCount,
            'today_revenue'        => $todayRevenue,
        ],
        'recent_bookings' => $recentBookings,
        'locations'       => $locations,
    ]);
} catch (PDOException $e) {
    jsonResponse(false, 'ເກີດຂໍ້ຜິດພາດໃນການດຶງຂໍ້ມູນພາບລວມ', null, 500);
}
