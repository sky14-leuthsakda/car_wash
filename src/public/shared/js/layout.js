// src/public/shared/js/layout.js — ໂຄງສ້າງ Sidebar (Collapsible Desktop/iPad + Mobile Hamburger) + RBAC Permission Filter

window.currentUser = null;

/**
 * ກວດສອບວ່າຜູ້ໃຊ້ປັດຈຸບັນມີສິດທິ (Permission) ນີ້ຫຼືບໍ່
 * ໝາຍເຫດ: ໃຊ້ສຳລັບຊ່ອນ/ສະແດງ UI (UX), ສ່ວນຄວາມປອດໄພແທ້ຈິງຖືກບັງຄັບໃຊ້ຢູ່ Backend RBAC ອີກຊັ້ນ!
 */
function hasPermission(slug) {
    if (!slug) return true;
    if (!window.currentUser || !Array.isArray(window.currentUser.permissions)) return false;
    return window.currentUser.permissions.includes(slug);
}

/**
 * ລາຍການເມນູຫຼັກທັງໝົດ ພ້ອມ Permission ທີ່ຕ້ອງການ (RBAC)
 */
const NAV_SECTIONS = [
    {
        title: 'ຫຼັກ',
        items: [
            { key: 'dashboard', label: 'ພາບລວມລະບົບ',      href: '/public/features/dashboard/index.html', icon: 'bi-grid-1x2-fill',    permission: 'dashboard.view' },
            { key: 'map',       label: 'ແຜນທີ່ຈຸດບໍລິການ',  href: '/public/features/map/map.html',         icon: 'bi-geo-alt-fill',     permission: 'locations.view' },
        ],
    },
    {
        title: 'ການບໍລິການ & ໃບບິນ',
        items: [
            { key: 'bookings',       label: 'ລາຍການບິນ',    href: '/public/features/bookings/bookings.html', icon: 'bi-receipt-cutoff',      permission: 'bookings.view' },
            { key: 'booking_create', label: 'ສ້າງບິນໃໝ່',    href: '/public/features/bookings/create.html',   icon: 'bi-plus-square-fill',    permission: 'bookings.create' },
            { key: 'reports',        label: 'ລາຍງານລາຍຮັບ', href: '/public/features/reports/reports.html',   icon: 'bi-bar-chart-line-fill', permission: 'reports.view' },
        ],
    },
    {
        title: 'ຈັດການຂໍ້ມູນພື້ນຖານ',
        items: [
            { key: 'customers', label: 'ຂໍ້ມູນລູກຄ້າ',    href: '/public/features/customers/customers.html', icon: 'bi-people-fill',       permission: 'customers.view' },
            { key: 'vehicles',  label: 'ຂໍ້ມູນລົດ',       href: '/public/features/vehicles/vehicles.html',   icon: 'bi-car-front-fill',    permission: 'vehicles.view' },
            { key: 'services',  label: 'ລາຍການບໍລິການ', href: '/public/features/services/services.html',   icon: 'bi-droplet-half',      permission: 'services.view' },
            { key: 'employees', label: 'ພະນັກງານ',      href: '/public/features/employees/employees.html', icon: 'bi-person-badge-fill', permission: 'employees.view' },
        ],
    },
    {
        title: 'ຄວາມປອດໄພ & ລະບົບ',
        items: [
            { key: 'roles', label: 'ບົດບາດ & ສິດທິ (RBAC)', href: '/public/features/roles/roles.html', icon: 'bi-shield-lock-fill', permission: 'roles.manage' },
        ],
    },
];

/**
 * ເລີ່ມຕົ້ນ Layout ທຸກໜ້າ: ກວດສອບ Login -> ກວດສອບສິດທິໜ້ານີ້ -> ສ້າງ Sidebar & Topbar
 */
async function initLayout(activeKey, pageTitle, requiredPermission = null) {
    let user = null;
    try {
        const res = await apiFetch('/auth/index.php', { method: 'GET' });
        user = res.data;
        window.currentUser = user;
    } catch {
        return null;
    }

    // ກວດສອບສິດທິ RBAC ຂອງໜ້ານີ້ — ຖ້າບໍ່ມີສິດໃຫ້ສົ່ງໄປໜ້າ 403 Forbidden
    if (requiredPermission && !hasPermission(requiredPermission)) {
        window.location.href = '/public/errors/403.html';
        return null;
    }

    // ກູ້ຄ່າສະຖານະການຫຍໍ້ Sidebar (Desktop & Tablet/iPad)
    if (localStorage.getItem('cw_sidebar_collapsed') === '1') {
        document.body.classList.add('sidebar-collapsed');
    }

    // ກອງເມນູຕາມ RBAC Permissions ຂອງຜູ້ໃຊ້
    const navHtml = NAV_SECTIONS.map((section) => {
        const visibleItems = section.items.filter((item) => hasPermission(item.permission));
        if (!visibleItems.length) return '';

        const linksHtml = visibleItems.map((item) => {
            const isActive = item.key === activeKey ? 'active' : '';
            return `
                <a href="${item.href}" class="sidebar-link ${isActive}" title="${escapeHtml(item.label)}">
                    <i class="bi ${item.icon}"></i>
                    <span class="sidebar-link-text">${escapeHtml(item.label)}</span>
                </a>
            `;
        }).join('');

        return `<div class="nav-section-label">${escapeHtml(section.title)}</div>${linksHtml}`;
    }).join('');

    const sidebarMount = document.getElementById('appSidebarMount');
    const topbarMount  = document.getElementById('appTopbarMount');

    if (sidebarMount) {
        sidebarMount.innerHTML = `
            <div class="sidebar-backdrop" id="sidebarBackdrop"></div>
            <aside class="app-sidebar" id="appSidebar" aria-label="ເມນູຫຼັກ">
                <div class="sidebar-header">
                    <a href="/public/features/dashboard/index.html" class="sidebar-brand">
                        <span class="brand-icon-box"><i class="bi bi-droplet-fill"></i></span>
                        <span class="sidebar-brand-text">ຮ້ານລ້າງລົດ</span>
                    </a>
                    <button type="button" class="sidebar-toggle-btn desktop-collapse-btn" id="btnCollapseSidebar" title="ຫຍໍ້/ຂະຫຍາຍແຖບເມນູ">
                        <i class="bi bi-layout-sidebar-inset"></i>
                    </button>
                    <button type="button" class="sidebar-toggle-btn mobile-close-btn" id="btnCloseMobileMenu" title="ປິດເມນູ">
                        <i class="bi bi-x-lg"></i>
                    </button>
                </div>
                <nav class="sidebar-nav">${navHtml}</nav>
                <div class="sidebar-footer">
                    <button type="button" class="btn-sidebar-logout" id="btnLogout" title="ອອກຈາກລະບົບ">
                        <i class="bi bi-box-arrow-right"></i>
                        <span class="sidebar-link-text">ອອກຈາກລະບົບ</span>
                    </button>
                </div>
            </aside>
        `;
    }

    if (topbarMount) {
        topbarMount.innerHTML = `
            <header class="app-topbar">
                <div class="topbar-left">
                    <button type="button" class="mobile-menu-btn" id="btnOpenMobileMenu" aria-label="ເປີດເມນູ">
                        <i class="bi bi-list"></i>
                    </button>
                    <h1 class="topbar-title">${escapeHtml(pageTitle)}</h1>
                </div>
                <div class="topbar-user">
                    <div class="user-avatar"><i class="bi bi-person-fill"></i></div>
                    <div class="user-meta">
                        <div class="user-name">${escapeHtml(user.full_name)}</div>
                        <div class="user-role">${escapeHtml(user.role_display_name)}</div>
                    </div>
                </div>
            </header>
        `;
    }

    // Event: Collapsible Sidebar (Desktop & Tablet/iPad)
    document.getElementById('btnCollapseSidebar')?.addEventListener('click', () => {
        const collapsed = document.body.classList.toggle('sidebar-collapsed');
        localStorage.setItem('cw_sidebar_collapsed', collapsed ? '1' : '0');
        setTimeout(() => window.dispatchEvent(new Event('resize')), 240);
    });

    // Event: Hamburger Menu (Mobile)
    const backdrop = document.getElementById('sidebarBackdrop');
    const closeMobileMenu = () => {
        document.body.classList.remove('mobile-menu-open');
        backdrop?.classList.remove('show');
    };

    document.getElementById('btnOpenMobileMenu')?.addEventListener('click', () => {
        document.body.classList.add('mobile-menu-open');
        backdrop?.classList.add('show');
    });
    document.getElementById('btnCloseMobileMenu')?.addEventListener('click', closeMobileMenu);
    backdrop?.addEventListener('click', closeMobileMenu);

    // Event: Logout
    document.getElementById('btnLogout')?.addEventListener('click', async () => {
        try {
            await apiFetch('/auth/index.php?action=logout', {
                method: 'POST',
                skipAuthRedirect: true,
                skipForbiddenRedirect: true,
            });
        } finally {
            window.location.href = '/public/features/auth/login.html';
        }
    });

    return user;
}
