# Car Wash & Detailing Management System + Interactive Service Map

A full-stack **Car Wash Management System** built with **Pure PHP 8.2 REST API**, **MySQL 8.0 (Docker)**, **Enterprise RBAC (Roles & Permissions)**, **Leaflet.js Service Map**, and a **Blue & White Design Token Frontend** (HTML5 + Bootstrap 5 + Vanilla JS).

## Key Highlights
- **Pure PHP 8.2 RESTful JSON API** (No PHP Framework — PDO Prepared Statements, Transactions, `.env` loader)
- **Enterprise-Style RBAC**: Granular `roles`, `permissions`, and `role_permissions` enforced on both Backend API (`403 Forbidden`) and Frontend Navigation
- **Feature-Based Architecture**: Clean modular folders (`src/api/features/*` & `src/public/features/*`)
- **Design Token System**: Centralized CSS custom properties (`tokens.css`) for consistent Blue & White theme
- **Responsive UX**: Collapsible Sidebar (Desktop & Tablet/iPad), Hamburger Drawer (Mobile), Skeleton Loading, and Custom HTTP Error Pages (`403`, `404`, `500`)
- **Interactive Service Map**: Leaflet.js + OpenStreetMap for car wash branch pins, GPS picking, and Google Maps navigation

## Quick Start (Docker)
1. Copy `.env.example` to `.env` and adjust credentials if needed:
   ```bash
   cp .env.example .env
   ```
2. Start containers:
   ```bash
   docker compose up -d --build
   ```
3. Open in browser:
   - App: `http://localhost:8080`
   - phpMyAdmin: `http://localhost:8081`
