<?php
// src/api/core/rbac.php — ລະບົບກວດສອບສິດທິແບບ Enterprise (RBAC: Roles & Permissions)

require_once __DIR__ . '/helpers.php';

/**
 * ດຶງລາຍການ Permission Slugs ທັງໝົດຂອງ Role ຈາກຖານຂໍ້ມູນ
 */
function getRolePermissions(PDO $pdo, int $roleId): array
{
    $stmt = $pdo->prepare("
        SELECT p.slug
        FROM role_permissions rp
        JOIN permissions p ON p.id = rp.permission_id
        WHERE rp.role_id = ?
        ORDER BY p.id ASC
    ");
    $stmt->execute([$roleId]);
    return $stmt->fetchAll(PDO::FETCH_COLUMN);
}

/**
 * ກວດສອບການ Login (401 Unauthorized) ແລະ ໂຫຼດຂໍ້ມູນ Role + Permissions ລ່າສຸດຈາກ DB
 * ການໂຫຼດສິດທິໃໝ່ຈາກ DB ທຸກຄັ້ງເຮັດໃຫ້ຖ້າ Admin ປັບສິດທິ ຫຼື ປິດບັນຊີ ຈະມີຜົນທັນທີ!
 */
function requireApiAuth(PDO $pdo): array
{
    startApiSession();

    if (empty($_SESSION['user_id'])) {
        jsonResponse(false, 'ກະລຸນາເຂົ້າສູ່ລະບົບກ່ອນໃຊ້ງານ', null, 401);
    }

    $stmt = $pdo->prepare("
        SELECT u.id, u.username, u.full_name, u.role_id, u.is_active,
               r.name AS role_name, r.display_name AS role_display_name
        FROM users u
        JOIN roles r ON r.id = u.role_id
        WHERE u.id = ?
        LIMIT 1
    ");
    $stmt->execute([(int) $_SESSION['user_id']]);
    $user = $stmt->fetch();

    if (!$user || !(int) $user['is_active']) {
        session_destroy();
        jsonResponse(false, 'ບັນຊີຜູ້ໃຊ້ນີ້ຖືກລະງັບ ຫຼື ບໍ່ພົບໃນລະບົບ', null, 401);
    }

    $permissions = getRolePermissions($pdo, (int) $user['role_id']);

    return [
        'id'                => (int) $user['id'],
        'username'          => $user['username'],
        'full_name'         => $user['full_name'],
        'role_id'           => (int) $user['role_id'],
        'role'              => $user['role_name'],
        'role_display_name' => $user['role_display_name'],
        'permissions'       => $permissions,
    ];
}

/**
 * ກວດສອບສິດທິສະເພາະ (Enterprise Access Control)
 * ຖ້າບໍ່ມີສິດທິ -> ສົ່ງ 403 Forbidden ທັນທີ!
 */
function requirePermission(PDO $pdo, string $permissionSlug): array
{
    $user = requireApiAuth($pdo);

    if (!in_array($permissionSlug, $user['permissions'], true)) {
        jsonResponse(
            false,
            'ທ່ານບໍ່ມີສິດທິໃນການເຂົ້າເຖິງຂໍ້ມູນ ຫຼື ດຳເນີນການໃນສ່ວນນີ້',
            ['required_permission' => $permissionSlug],
            403
        );
    }

    return $user;
}

/**
 * ກວດສອບວ່າຜູ້ໃຊ້ມີສິດທິຢ່າງໜ້ອຍ 1 ອັນໃນລາຍການຫຼືບໍ່
 */
function requireAnyPermission(PDO $pdo, array $permissionSlugs): array
{
    $user = requireApiAuth($pdo);

    foreach ($permissionSlugs as $slug) {
        if (in_array($slug, $user['permissions'], true)) {
            return $user;
        }
    }

    jsonResponse(
        false,
        'ທ່ານບໍ່ມີສິດທິໃນການເຂົ້າເຖິງສ່ວນນີ້',
        ['required_permissions' => $permissionSlugs],
        403
    );
}
