# AGENTS.md — AI Agent Rules & Project Guidelines

This file defines the mandatory rules, architecture standards, UI/UX guidelines, security standards, and teaching workflow for all AI agents working on this repository.

---

## 1. Project Overview
- **Project Name:** Car Wash & Detailing Management System + Interactive Service Map (`car_wash_db`)
- **Language for Communication:** Lao (ພາສາລາວ) with English technical terms and Lao phonetic pronunciations (`ຄຳອ່ານພາສາອັງກິດ`).
- **Tech Stack (No Frameworks — Pure & Lightweight):**
  - **Infrastructure:** Docker Compose (`carwash_web` PHP 8.2-Apache, `carwash_db` MySQL 8.0, `carwash_phpmyadmin`) configured via `.env`
  - **Database:** MySQL 8.0 (`car_wash_db`, `utf8mb4_unicode_ci`, 12 tables including `locations` + Enterprise RBAC `roles`, `permissions`, `role_permissions`)
  - **Backend:** Pure PHP 8.2 RESTful JSON API (`src/api/features/`) using PDO Prepared Statements
  - **Frontend:** HTML5 + Bootstrap 5 + Vanilla JavaScript (`fetch` API) in `src/public/features/`
  - **Map Feature:** Leaflet.js + OpenStreetMap + custom `map-helper.js`
  - **Charts:** Chart.js

---

## 2. Mandatory Workflow & Learning Rules
1. **Plan First Before Coding:** Always present a clear, structured plan and get user approval before writing implementation code.
2. **Step-by-Step / Phase-by-Phase:** Build and explain one phase at a time. Do not dump the entire codebase at once without explanation.
3. **Teach PHP Syntax & Vocabulary:** In every phase, include:
   - Key English technical terms with **Lao pronunciation** (`ຄຳອ່ານພາສາອັງກິດ`) and meaning.
   - Clear explanation of new **PHP / SQL / JS / Security syntax** and what each block of code does.
4. **User Runs Commands (Docker & Git):** Let the user run all terminal commands (Docker, Git commits/pushes, CLI tests) themselves. Provide exact commands and explain every flag. After every completed Phase or meaningful change, provide clean Conventional Commit Git commands (`feat:`, `refactor:`, `fix:`, `docs:`, `chore:`).
5. **Full-Stack Delivery (API + Frontend Together):** Build each feature's **Backend API together with its supporting Frontend UI** so the user can immediately test and see the result in the browser.

---

## 3. Strict UI/UX & Design Token Rules
1. **Single Source of Truth — Design Tokens (`src/public/shared/css/tokens.css`):**
   - ALL colors, spacing, radii, shadows, and typography live in `src/public/shared/css/tokens.css`.
   - **NEVER** hardcode raw hex color codes (e.g. `#1d4ed8`, `#ffffff`, `#eff6ff`) in feature CSS/HTML files. ALWAYS use `var(--color-*)`, `var(--space-*)`, `var(--radius-*)` tokens.
2. **Icons ONLY — Strictly NO Emojis and NO Gimmicks:**
   - **NEVER** use Unicode emojis (e.g., 🚗, 🧼, 💵, 📊, 👥, ✏️, 🗑, 🖨, ✔, ✕) anywhere in UI, HTML, JS, alerts, tables, buttons, receipts, error pages, or map popups.
   - **ALWAYS** use crisp vector icons from **Bootstrap Icons** (`<i class="bi bi-..."></i>`) or clean inline SVGs.
3. **Color Theme — Strictly Blue & White (via `tokens.css`):**
   - Primary Blue (`--color-primary`), Soft Blue Tint (`--color-primary-soft`), Surface White (`--color-surface`), Page Background (`--color-bg`), Clean Borders (`--color-border`).
   - Use subtle semantic status badges only for status indicators (`open`/`busy`/`closed`, `pending`/`in_progress`/`completed`/`cancelled`).
4. **Skeleton Loading Required:**
   - Every data-loading view (Dashboard cards, tables, lists) MUST render clean **Skeleton Loading** placeholders (`.skeleton`, `renderTableSkeleton()`, `renderCardListSkeleton()`) while fetching from APIs.
5. **Layout, Spacing & Responsiveness:**
   - **Generous Spacing (Never Cramped):** Never let cards, tables, forms, or text sit too close to screen edges or each other (`var(--space-page-desktop)`, `var(--space-page-mobile)`, `var(--space-card)`).
   - **Desktop & Tablet / iPad (`>= 768px`):** Fixed **Collapsible Sidebar** (`264px` expanded, `80px` icon-only collapsed) persisted in `localStorage`.
   - **Mobile (`< 768px`):** Topbar with **Hamburger Menu (`bi-list`)** opening a slide-in drawer with backdrop overlay.
   - **Primary UI Language — Lao (ພາສາລາວ):** All navigation items, headings, labels, buttons, placeholders, validation messages, error pages, and receipts must be written primarily in Lao.
6. **Login Page Rules:**
   - Clean **2-Column Layout**: Left column = Blue brand header with Logo + system introduction & key capabilities; Right column = Clean white login form.
   - **NEVER** display test usernames or passwords on the Login UI.
   - **NEVER** clear/reset the username or password inputs when authentication fails — keep the user's input intact with error feedback so they can edit the typo directly.
7. **Custom HTTP Error Pages:**
   - Maintain clean Blue & White custom error pages in `src/public/errors/` (`403.html`, `404.html`, `500.html`) wired via `src/.htaccess` and Frontend `apiFetch()`.

---

## 4. Backend API, `.env` & Enterprise RBAC Security Standards
1. **Environment Variables (`.env`) — Zero Hardcoded Secrets:**
   - NEVER hardcode DB credentials or secrets in PHP or `docker-compose.yml`.
   - Always load configuration through `src/config/env.php` (`env('DB_HOST')`, `env('DB_PASSWORD')`, etc.).
   - `.env` is strictly gitignored; maintain `.env.example` as the safe template.
2. **Enterprise RBAC (Roles & Permissions):**
   - Roles (`roles`), Permissions (`permissions`), and Role-Permission mappings (`role_permissions`) live in MySQL.
   - Every protected Backend API endpoint MUST enforce `requirePermission($pdo, '<permission.slug>')`, returning **`403 Forbidden`** when the authenticated user lacks permission.
   - Frontend hides unauthorized nav items for UX and redirects unauthorized direct page visits to `/public/errors/403.html` — while Backend RBAC remains the true security boundary.
3. **JSON Envelope Format & HTTP Status Codes:**
   - Every API endpoint MUST return `Content-Type: application/json; charset=utf-8` with `JSON_UNESCAPED_UNICODE`:
     ```json
     {
       "success": true,
       "message": "ຂໍ້ຄວາມແຈ້ງຜົນ",
       "data": {}
     }
     ```
   - Proper HTTP status codes: `200`, `201`, `400`, `401`, `403`, `404`, `405`, `409`, `500`.
4. **Database & App Security:**
   - **ALWAYS** use PDO Prepared Statements (`$pdo->prepare()` + `$stmt->execute()`).
   - **ALWAYS** use `password_hash()` / `password_verify()` and `session_regenerate_id(true)`.
   - **ALWAYS** wrap multi-table write operations (bookings + details, payments + booking update) in `PDO Transactions`.
   - Escape all dynamic HTML on Frontend with `escapeHtml()`.

---

## 5. Feature-Based Folder Structure
```text
php-learning/
├── .env / .env.example / .gitignore
├── AGENTS.md
├── README.md
├── docker-compose.yml
├── docker/
│   ├── Dockerfile
│   └── init.sql
└── src/
    ├── .htaccess
    ├── index.php
    ├── config/
    │   ├── env.php
    │   └── db.php
    ├── api/
    │   ├── core/
    │   │   ├── helpers.php
    │   │   └── rbac.php
    │   └── features/
    │       ├── auth/index.php
    │       ├── dashboard/index.php
    │       ├── locations/index.php
    │       ├── customers/index.php
    │       ├── vehicles/index.php
    │       ├── services/index.php
    │       ├── employees/index.php
    │       ├── bookings/index.php
    │       ├── payments/index.php
    │       ├── reports/index.php
    │       └── roles/index.php
    └── public/
        ├── shared/
        │   ├── css/ (tokens.css, layout.css, components.css)
        │   └── js/  (api.js, ui.js, layout.js)
        ├── errors/  (403.html, 404.html, 500.html)
        └── features/
            ├── auth/       (login.html, login.js)
            ├── dashboard/  (index.html, dashboard.js)
            ├── map/        (map.html, map-helper.js, map.js)
            ├── customers/
            ├── vehicles/
            ├── services/
            ├── employees/
            ├── bookings/
            ├── payments/
            ├── reports/
            └── roles/
```
