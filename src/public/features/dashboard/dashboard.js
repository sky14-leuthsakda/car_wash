// src/public/features/dashboard/dashboard.js — ໂຫຼດຂໍ້ມູນ Dashboard ພ້ອມ Skeleton Loading + RBAC

(async () => {
    const tbody  = document.getElementById('recentBookingsBody');
    const locBox = document.getElementById('locationsList');

    // 1. ສະແດງ Skeleton Loading ທັນທີກ່ອນຍິງ API
    tbody.innerHTML  = renderTableSkeleton(6, 4);
    locBox.innerHTML = renderCardListSkeleton(3);

    // 2. ກວດສອບ Login & RBAC Permission (dashboard.view)
    const user = await initLayout('dashboard', 'ພາບລວມລະບົບ', 'dashboard.view');
    if (!user) return;

    // 3. ສະແດງປຸ່ມລັດຕາມສິດທິ RBAC
    const quickMount = document.getElementById('quickActionsMount');
    let quickHtml = '';
    if (hasPermission('locations.view')) {
        quickHtml += `
            <a href="/public/features/map/map.html" class="btn btn-outline-primary d-inline-flex align-items-center gap-2">
                <i class="bi bi-geo-alt-fill"></i>
                <span>ເປີດແຜນທີ່ຈຸດບໍລິການ</span>
            </a>
        `;
        document.getElementById('linkViewMap')?.classList.replace('d-none', 'd-inline-flex');
    }
    if (hasPermission('bookings.create')) {
        quickHtml += `
            <a href="/public/features/bookings/create.html" class="btn btn-primary d-inline-flex align-items-center gap-2">
                <i class="bi bi-plus-lg"></i>
                <span>ສ້າງບິນໃໝ່</span>
            </a>
        `;
    }
    if (hasPermission('bookings.view')) {
        document.getElementById('linkAllBookings')?.classList.replace('d-none', 'd-inline-flex');
    }
    quickMount.innerHTML = quickHtml;

    // 4. ດຶງຂໍ້ມູນຈິງຈາກ Backend API
    try {
        const res = await apiFetch('/dashboard/index.php');
        const { stats, recent_bookings, locations } = res.data;

        document.getElementById('statCustomers').textContent     = Number(stats.customers_count).toLocaleString();
        document.getElementById('statVehicles').textContent      = Number(stats.vehicles_count).toLocaleString();
        document.getElementById('statTodayBookings').textContent = Number(stats.today_bookings_count).toLocaleString();
        document.getElementById('statTodayRevenue').textContent  = formatCurrency(stats.today_revenue);

        if (!recent_bookings.length) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center text-muted py-5">
                        <i class="bi bi-inbox fs-2 d-block mb-2 text-primary-token opacity-50"></i>
                        ຍັງບໍ່ມີລາຍການບິນໃນລະບົບ
                    </td>
                </tr>
            `;
        } else {
            tbody.innerHTML = recent_bookings.map((b) => `
                <tr>
                    <td class="fw-semibold text-primary-token">${escapeHtml(b.booking_code)}</td>
                    <td>
                        <div class="fw-medium">${escapeHtml(b.customer_name)}</div>
                        <div class="text-muted small">${escapeHtml(b.customer_phone || '')}</div>
                    </td>
                    <td><span class="badge bg-light text-dark border px-2 py-1">${escapeHtml(b.plate_number)}</span></td>
                    <td class="small text-muted">${escapeHtml(b.location_name || 'ບໍ່ໄດ້ລະບຸ')}</td>
                    <td class="text-end fw-semibold">${formatCurrency(b.total_amount)}</td>
                    <td>${getBookingStatusBadge(b.status)}</td>
                </tr>
            `).join('');
        }

        if (!locations.length) {
            locBox.innerHTML = '<div class="text-center text-muted py-4 small">ຍັງບໍ່ມີຂໍ້ມູນຈຸດບໍລິການ</div>';
        } else {
            locBox.innerHTML = locations.map((loc) => `
                <div class="p-3 rounded-3 border bg-white">
                    <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
                        <div class="fw-semibold small">${escapeHtml(loc.name)}</div>
                        ${getLocationStatusBadge(loc.status)}
                    </div>
                    <div class="text-muted small mb-1">
                        <i class="bi bi-pin-map me-1 text-primary-token"></i>${escapeHtml(loc.address)}
                    </div>
                    <div class="d-flex justify-content-between align-items-center text-muted small">
                        <span><i class="bi bi-clock me-1 text-primary-token"></i>${escapeHtml(loc.open_hours)}</span>
                        <span><i class="bi bi-telephone me-1 text-primary-token"></i>${escapeHtml(loc.phone || '—')}</span>
                    </div>
                </div>
            `).join('');
        }
    } catch (err) {
        showToast(err.message, 'danger');
    }
})();
