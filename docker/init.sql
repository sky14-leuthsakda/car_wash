SET NAMES utf8mb4;

-- ============================================================
-- ລະບົບຈັດການຮ້ານລ້າງລົດ (Car Wash & Detailing + Service Map + Enterprise RBAC)
-- ຊື່ຖານຂໍ້ມູນ: car_wash_db
-- ============================================================

CREATE DATABASE IF NOT EXISTS car_wash_db
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE car_wash_db;

-- ------------------------------------------------------------
-- 1) ບົດບາດຜູ້ໃຊ້ (Roles - RBAC)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,        -- ຕົວຢ່າງ: admin, manager, staff
    display_name VARCHAR(100) NOT NULL,      -- ຊື່ສະແດງພາສາລາວ
    description VARCHAR(255) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 2) ສິດທິການເຂົ້າເຖິງ (Permissions - RBAC)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS permissions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(80) UNIQUE NOT NULL,        -- ຕົວຢ່າງ: reports.view, locations.manage
    module VARCHAR(50) NOT NULL,             -- ກຸ່ມຟີເຈີ: dashboard, map, bookings...
    description VARCHAR(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 3) ຕາຕະລາງເຊື່ອມໂຍງ Role <-> Permission (Many-to-Many)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS role_permissions (
    role_id INT NOT NULL,
    permission_id INT NOT NULL,
    PRIMARY KEY (role_id, permission_id),
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE,
    FOREIGN KEY (permission_id) REFERENCES permissions(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 4) ຜູ້ໃຊ້ລະບົບ (Users)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,          -- ເກັບແບບ password_hash()
    full_name VARCHAR(100) NOT NULL,
    role_id INT NOT NULL,
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (role_id) REFERENCES roles(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 5) ຈຸດບໍລິການລ້າງລົດ / ສາຂາ (Locations - ສຳລັບ Map ແຜນທີ່)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS locations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    address VARCHAR(255) NOT NULL,
    phone VARCHAR(30) NULL,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    open_hours VARCHAR(100) DEFAULT '08:00 - 18:00',
    status ENUM('open', 'busy', 'closed') DEFAULT 'open',
    description TEXT NULL,
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 6) ລູກຄ້າ (Customers)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS customers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NULL,
    email VARCHAR(100) NULL,
    address VARCHAR(255) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 7) ລົດຂອງລູກຄ້າ (Vehicles)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS vehicles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    plate_number VARCHAR(20) NOT NULL,
    brand VARCHAR(50) NULL,
    model VARCHAR(50) NULL,
    color VARCHAR(30) NULL,
    vehicle_type ENUM('sedan', 'suv', 'pickup', 'truck', 'motorcycle', 'other') DEFAULT 'sedan',
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 8) ບໍລິການລ້າງລົດ (Services)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS services (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT NULL,
    price DECIMAL(10, 2) NOT NULL,
    duration_minutes INT DEFAULT 30,
    is_active TINYINT(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 9) ພະນັກງານ (Employees)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS employees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NULL,
    position VARCHAR(50) NULL,
    location_id INT NULL,
    hire_date DATE NULL,
    is_active TINYINT(1) DEFAULT 1,
    FOREIGN KEY (location_id) REFERENCES locations(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 10) ການຈອງ / ໃບບິນ (Bookings)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    booking_code VARCHAR(20) UNIQUE NOT NULL,
    customer_id INT NOT NULL,
    vehicle_id INT NOT NULL,
    employee_id INT NULL,
    location_id INT NULL,
    booking_date DATETIME NOT NULL,
    status ENUM('pending', 'in_progress', 'completed', 'cancelled') DEFAULT 'pending',
    total_amount DECIMAL(10, 2) DEFAULT 0,
    notes TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id),
    FOREIGN KEY (vehicle_id) REFERENCES vehicles(id),
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE SET NULL,
    FOREIGN KEY (location_id) REFERENCES locations(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 11) ລາຍລະອຽດບໍລິການໃນແຕ່ລະບິນ (Booking Details)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS booking_details (
    id INT AUTO_INCREMENT PRIMARY KEY,
    booking_id INT NOT NULL,
    service_id INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    quantity INT DEFAULT 1,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
    FOREIGN KEY (service_id) REFERENCES services(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 12) ການຊຳລະເງິນ (Payments)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    booking_id INT NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    payment_method ENUM('cash', 'transfer', 'card') DEFAULT 'cash',
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    paid_by INT NULL,
    FOREIGN KEY (booking_id) REFERENCES bookings(id),
    FOREIGN KEY (paid_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- ຂໍ້ມູນເລີ່ມຕົ້ນ RBAC & Seed Data
-- ============================================================

-- ບົດບາດ (Roles)
INSERT INTO roles (id, name, display_name, description) VALUES
(1, 'admin',   'ຜູ້ດູແລລະບົບ',    'ມີສິດເຂົ້າເຖິງ ແລະ ຈັດການທຸກພາກສ່ວນຂອງລະບົບ'),
(2, 'manager', 'ຜູ້ຈັດການສາຂາ',    'ຈັດການຂໍ້ມູນຮ້ານ, ພະນັກງານ, ບິນ ແລະ ເບິ່ງລາຍງານລາຍຮັບ'),
(3, 'staff',   'ພະນັກງານໜ້າຮ້ານ',  'ຮັບບິນ, ຈັດການລູກຄ້າ-ລົດ, ຊຳລະເງິນ ແລະ ເບິ່ງແຜນທີ່ສາຂາ');

-- ສິດທິ (Permissions)
INSERT INTO permissions (id, slug, module, description) VALUES
(1,  'dashboard.view',   'dashboard', 'ເບິ່ງໜ້າພາບລວມລະບົບ'),
(2,  'locations.view',   'locations', 'ເບິ່ງແຜນທີ່ຈຸດບໍລິການລ້າງລົດ'),
(3,  'locations.manage', 'locations', 'ເພີ່ມ, ແກ້ໄຂ ແລະ ລຶບຈຸດບໍລິການ'),
(4,  'customers.view',   'customers', 'ເບິ່ງຂໍ້ມູນລູກຄ້າ'),
(5,  'customers.manage', 'customers', 'ເພີ່ມ, ແກ້ໄຂ ແລະ ລຶບຂໍ້ມູນລູກຄ້າ'),
(6,  'vehicles.view',    'vehicles',  'ເບິ່ງຂໍ້ມູນລົດລູກຄ້າ'),
(7,  'vehicles.manage',  'vehicles',  'ເພີ່ມ, ແກ້ໄຂ ແລະ ລຶບຂໍ້ມູນລົດ'),
(8,  'services.view',    'services',  'ເບິ່ງລາຍການບໍລິການ ແລະ ລາຄາ'),
(9,  'services.manage',  'services',  'ເພີ່ມ, ແກ້ໄຂ, ເປີດ/ປິດ ບໍລິການ'),
(10, 'employees.view',   'employees', 'ເບິ່ງຂໍ້ມູນພະນັກງານ'),
(11, 'employees.manage', 'employees', 'ເພີ່ມ, ແກ້ໄຂ ແລະ ລຶບພະນັກງານ'),
(12, 'bookings.view',    'bookings',  'ເບິ່ງລາຍການບິນ'),
(13, 'bookings.create',  'bookings',  'ສ້າງບິນບໍລິການໃໝ່'),
(14, 'bookings.manage',  'bookings',  'ອັບເດດສະຖານະ ແລະ ຍົກເລີກບິນ'),
(15, 'payments.create',  'payments',  'ບັນທຶກການຊຳລະເງິນ ແລະ ພິມໃບບິນ'),
(16, 'reports.view',     'reports',   'ເບິ່ງລາຍງານລາຍຮັບ ແລະ ສະຖິຕິ'),
(17, 'roles.manage',     'roles',     'ຈັດການບົດບາດ ແລະ ສິດທິການເຂົ້າເຖິງ (RBAC)');

-- ກຳນົດສິດໃຫ້ Admin (ໄດ້ທັງໝົດ 17 ສິດ)
INSERT INTO role_permissions (role_id, permission_id)
SELECT 1, id FROM permissions;

-- ກຳນົດສິດໃຫ້ Manager (ໄດ້ທັງໝົດ ຍົກເວັ້ນ roles.manage)
INSERT INTO role_permissions (role_id, permission_id)
SELECT 2, id FROM permissions WHERE slug <> 'roles.manage';

-- ກຳນົດສິດໃຫ້ Staff (ໜ້າຮ້ານ: ບໍ່ສາມາດເຂົ້າ employees, reports, roles ຫຼື ແກ້ໄຂ locations/services)
INSERT INTO role_permissions (role_id, permission_id)
SELECT 3, id FROM permissions WHERE slug IN (
    'dashboard.view',
    'locations.view',
    'customers.view', 'customers.manage',
    'vehicles.view', 'vehicles.manage',
    'services.view',
    'bookings.view', 'bookings.create', 'bookings.manage',
    'payments.create'
);

-- ຜູ້ໃຊ້ເລີ່ມຕົ້ນ (ລະຫັດຜ່ານທົດສອບໃນ dev: admin123)
INSERT INTO users (username, password, full_name, role_id) VALUES
('admin',   '$2y$10$Cn0OecLFKCWeD6Eiadwb7uvUSIpyo.ZGFz3mFTLLkiwAiGMRZGiIm', 'ຜູ້ດູແລລະບົບຫຼັກ', 1),
('manager', '$2y$10$Cn0OecLFKCWeD6Eiadwb7uvUSIpyo.ZGFz3mFTLLkiwAiGMRZGiIm', 'ຜູ້ຈັດການສາຂາ',    2),
('staff',   '$2y$10$Cn0OecLFKCWeD6Eiadwb7uvUSIpyo.ZGFz3mFTLLkiwAiGMRZGiIm', 'ພະນັກງານໜ້າຮ້ານ',  3);

-- ຈຸດບໍລິການລ້າງລົດ (ພິກັດໃນນະຄອນຫຼວງວຽງຈັນ)
INSERT INTO locations (name, address, phone, latitude, longitude, open_hours, status, description) VALUES
('ສາຂາ 1 - ໂພນໄຊ (ໄຊເສດຖາ)', 'ຖະໜົນໄກສອນ ພົມວິຫານ, ເມືອງໄຊເສດຖາ, ນະຄອນຫຼວງວຽງຈັນ', '020 5555 1111', 17.97570000, 102.63310000, '08:00 - 18:30', 'open', 'ສາຂາຫຼັກ ມີຊ່ອງລ້າງ 4 ຊ່ອງ ພ້ອມຫ້ອງລໍຖ້າແອເຢັນ'),
('ສາຂາ 2 - ໃກ້ປະຕູໄຊ (ຈັນທະບູລີ)', 'ຖະໜົນລ້ານຊ້າງ, ເມືອງຈັນທະບູລີ, ນະຄອນຫຼວງວຽງຈັນ', '020 5555 2222', 17.97060000, 102.61860000, '08:00 - 19:00', 'busy', 'ໃກ້ໃຈກາງເມືອງ ບໍລິການລ້າງດ່ວນ ແລະ ເຄືອບສີ'),
('ສາຂາ 3 - ດົງປ່າລານ (ສີສັດຕະນາກ)', 'ບ້ານດົງປ່າລານ, ເມືອງສີສັດຕະນາກ, ນະຄອນຫຼວງວຽງຈັນ', '020 5555 3333', 17.95650000, 102.62540000, '08:30 - 18:00', 'open', 'ບໍລິການລ້າງລົດໃຫຍ່ SUV, Pickup ແລະ ດູແລເຄື່ອງຈັກ');

-- ບໍລິການລ້າງລົດ
INSERT INTO services (name, description, price, duration_minutes) VALUES
('ລ້າງພາຍນອກ', 'ລ້າງສີພາຍນອກ + ເຊັດແຫ້ງ + ເຄືອບຢາງລໍ້', 30000, 20),
('ລ້າງພາຍນອກ+ພາຍໃນ', 'ລ້າງພາຍນອກ + ເຊັດຄອນໂຊນພາຍໃນ + ລ້າງຜ້າຢາງ', 60000, 40),
('ລ້າງ + ດູດຝຸ່ນ', 'ລ້າງຄົບວົງຈອນ + ດູດຝຸ່ນລະອຽດທົ່ວຄັນ', 80000, 50),
('ເຄືອບ Wax', 'ລ້າງສະອາດ + ຂັດເຄືອບເງົາສີລົດດ້ວຍ Wax ຄຸນນະພາບສູງ', 120000, 60),
('ດູແລເຄື່ອງຈັກ', 'ລ້າງຄາບນໍ້າມັນຫ້ອງເຄື່ອງຈັກ + ເຄືອບບຳລຸງສາຍຢາງ', 250000, 120);

-- ພະນັກງານຕົວຢ່າງ
INSERT INTO employees (full_name, phone, position, location_id, hire_date) VALUES
('ທ້າວ ບຸນມີ ໄຊຍະວົງ', '020 9911 2233', 'ຫົວໜ້າຊ່າງລ້າງ', 1, '2024-01-15'),
('ທ້າວ ສົມພອນ ແກ້ວມະນີ', '020 9922 3344', 'ພະນັກງານລ້າງລົດ', 1, '2024-06-01'),
('ທ້າວ ຄຳພັນ ວົງສະຫວັນ', '020 9933 4455', 'ຊ່າງເຄືອບສີ Detailing', 2, '2024-03-10');

-- ລູກຄ້າຕົວຢ່າງ
INSERT INTO customers (full_name, phone, email, address) VALUES
('ທ້າວ ສົມສັກ ພົມມະວົງ', '020 5512 3456', 'somsack@example.com', 'ບ້ານໂພນສະຫວັນ, ເມືອງໄຊເສດຖາ'),
('ນາງ ມະນີວອນ ຫຼວງພະລາດ', '020 5598 7654', 'manivone@example.com', 'ບ້ານໂພນຕ້ອງ, ເມືອງຈັນທະບູລີ');

-- ລົດຕົວຢ່າງ
INSERT INTO vehicles (customer_id, plate_number, brand, model, color, vehicle_type) VALUES
(1, 'ກກ 1234', 'Toyota', 'Hilux Revo', 'ຂາວ', 'pickup'),
(2, 'ກຂ 5678', 'Honda', 'CR-V', 'ດຳ', 'suv');
