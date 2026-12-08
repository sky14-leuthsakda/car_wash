<?php
// src/config/env.php — ໂຫຼດຄ່າຈາກໄຟລ໌ .env ດ້ວຍ Pure PHP (ບໍ່ຕ້ອງຕິດຕັ້ງ Library ເພີ່ມ)

/**
 * ອ່ານໄຟລ໌ .env (ຖ້າມີ) ແລ້ວໂຫຼດເຂົ້າ $_ENV ແລະ getenv()
 */
function loadEnvFile(string $filePath): void
{
    if (!is_readable($filePath)) {
        return;
    }

    $lines = file($filePath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    if ($lines === false) {
        return;
    }

    foreach ($lines as $line) {
        $line = trim($line);
        // ຂ້າມແຖວ Comment ທີ່ຂຶ້ນຕົ້ນດ້ວຍ #
        if ($line === '' || str_starts_with($line, '#') || !str_contains($line, '=')) {
            continue;
        }

        [$key, $value] = explode('=', $line, 2);
        $key   = trim($key);
        $value = trim($value);

        // ຕັດເຄື່ອງໝາຍ "..." ຫຼື '...' ອ້ອມຄ່າ
        if (
            (str_starts_with($value, '"') && str_ends_with($value, '"')) ||
            (str_starts_with($value, "'") && str_ends_with($value, "'"))
        ) {
            $value = substr($value, 1, -1);
        }

        // ຖ້າ Container ຍັງບໍ່ໄດ້ກຳນົດຄ່ານີ້ ຈຶ່ງໂຫຼດຈາກໄຟລ໌ .env
        if (getenv($key) === false) {
            putenv("{$key}={$value}");
            $_ENV[$key] = $value;
        }
    }
}

// ຄົ້ນຫາໄຟລ໌ .env (ໃນ Docker mount ໄວ້ທີ່ /var/www/.env ນອກ webroot ເພື່ອຄວາມປອດໄພ)
loadEnvFile('/var/www/.env');
loadEnvFile(dirname(__DIR__, 2) . '/.env');

/**
 * ຟັງຊັນດຶງຄ່າ Environment Variable ຢ່າງປອດໄພ
 */
function env(string $key, ?string $default = null): ?string
{
    $val = $_ENV[$key] ?? getenv($key);
    if ($val === false || $val === null || $val === '') {
        return $default;
    }
    return (string) $val;
}
