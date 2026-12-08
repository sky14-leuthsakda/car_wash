<?php
// src/api/features/auth/index.php — API ການເຂົ້າສູ່ລະບົບ (Login / Logout / Current User + RBAC Permissions)

require_once __DIR__ . '/../../../config/db.php';
require_once __DIR__ . '/../../core/rbac.php';

startApiSession();

$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? '';

// 1) GET ?action=session — ກວດສອບສະຖານະແບບບໍ່ສົ່ງ 401 (ສຳລັບໜ້າ Login ເພື່ອບໍ່ໃຫ້ຂຶ້ນ Error ແດງໃນ Browser Console)
if ($method === 'GET' && $action === 'session') {
    if (empty($_SESSION['user_id'])) {
        jsonResponse(true, 'ຍັງບໍ່ທັນເຂົ້າສູ່ລະບົບ', [
            'authenticated' => false,
            'user'          => null,
        ], 200);
    }

    $user = requireApiAuth($pdo);
    jsonResponse(true, 'ເຂົ້າສູ່ລະບົບຢູ່ແລ້ວ', [
        'authenticated' => true,
        'user'          => $user,
    ], 200);
}

// 2) GET — ດຶງຂໍ້ມູນຜູ້ໃຊ້ປັດຈຸບັນ ພ້ອມ Role ແລະ Permissions (ບັງຄັບ Login -> 401 ຖ້າຍັງບໍ່ Login)
if ($method === 'GET') {
    $user = requireApiAuth($pdo);
    jsonResponse(true, 'ກວດສອບສະຖານະການເຂົ້າລະບົບສຳເລັດ', $user, 200);
}

// 2) POST ?action=login — ເຂົ້າສູ່ລະບົບ
if ($method === 'POST' && ($action === 'login' || $action === '')) {
    $input    = getRequestData();
    $username = cleanStr($input, 'username');
    $password = (string) ($input['password'] ?? '');

    if ($username === '' || $password === '') {
        jsonResponse(false, 'ກະລຸນາປ້ອນຊື່ຜູ້ໃຊ້ ແລະ ລະຫັດຜ່ານໃຫ້ຄົບຖ້ວນ', null, 400);
    }

    try {
        $stmt = $pdo->prepare("
            SELECT u.id, u.username, u.password, u.full_name, u.role_id, u.is_active,
                   r.name AS role_name, r.display_name AS role_display_name
            FROM users u
            JOIN roles r ON r.id = u.role_id
            WHERE u.username = ?
            LIMIT 1
        ");
        $stmt->execute([$username]);
        $user = $stmt->fetch();

        if (!$user || !password_verify($password, $user['password'])) {
            jsonResponse(false, 'ຊື່ຜູ້ໃຊ້ ຫຼື ລະຫັດຜ່ານບໍ່ຖືກຕ້ອງ ກະລຸນາກວດສອບແລ້ວລອງໃໝ່', null, 401);
        }

        if (!(int) $user['is_active']) {
            jsonResponse(false, 'ບັນຊີຂອງທ່ານຖືກລະງັບການໃຊ້ງານ ກະລຸນາຕິດຕໍ່ຜູ້ດູແລລະບົບ', null, 403);
        }

        // ປ່ຽນ Session ID ໃໝ່ປ້ອງກັນ Session Fixation
        session_regenerate_id(true);
        $_SESSION['user_id'] = (int) $user['id'];

        $permissions = getRolePermissions($pdo, (int) $user['role_id']);

        jsonResponse(true, 'ເຂົ້າສູ່ລະບົບສຳເລັດ', [
            'id'                => (int) $user['id'],
            'username'          => $user['username'],
            'full_name'         => $user['full_name'],
            'role_id'           => (int) $user['role_id'],
            'role'              => $user['role_name'],
            'role_display_name' => $user['role_display_name'],
            'permissions'       => $permissions,
        ], 200);
    } catch (PDOException $e) {
        jsonResponse(false, 'ເກີດຂໍ້ຜິດພາດໃນລະບົບຖານຂໍ້ມູນ', null, 500);
    }
}

// 3) POST ?action=logout — ອອກຈາກລະບົບ
if ($method === 'POST' && $action === 'logout') {
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(
            session_name(),
            '',
            time() - 42000,
            $params['path'],
            $params['domain'],
            $params['secure'],
            $params['httponly']
        );
    }
    session_destroy();
    jsonResponse(true, 'ອອກຈາກລະບົບສຳເລັດ', null, 200);
}

jsonResponse(false, 'ບໍ່ຮອງຮັບຄຳສັ່ງ HTTP Method ນີ້', null, 405);
