// src/public/shared/js/ui.js — ຟັງຊັນ UI ກາງ: XSS Protection, Formatters, Skeleton Loading, Toast

/**
 * ປ້ອງກັນ XSS ກ່ອນສະແດງຂໍ້ຄວາມລົງ HTML
 */
function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

/**
 * ຈັດຮູບແບບເງິນກີບ
 */
function formatCurrency(amount) {
    const num = Number(amount || 0);
    return num.toLocaleString('en-US') + ' ກີບ';
}

/**
 * ຈັດຮູບແບບວັນທີ-ເວລາ (DD/MM/YYYY HH:mm)
 */
function formatDateTime(dateStr) {
    if (!dateStr) return '—';
    const d = new Date(dateStr.replace(' ', 'T'));
    if (Number.isNaN(d.getTime())) return dateStr;
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/**
 * Badge ສະຖານະບິນ (ພາສາລາວ)
 */
function getBookingStatusBadge(status) {
    const map = {
        pending:     { label: 'ລໍຖ້າ',      cls: 'bg-secondary-subtle text-secondary border border-secondary-subtle' },
        in_progress: { label: 'ກຳລັງລ້າງ',  cls: 'bg-warning-subtle text-warning-emphasis border border-warning-subtle' },
        completed:   { label: 'ສຳເລັດ',     cls: 'bg-success-subtle text-success border border-success-subtle' },
        cancelled:   { label: 'ຍົກເລີກ',   cls: 'bg-danger-subtle text-danger border border-danger-subtle' },
    };
    const item = map[status] || { label: status, cls: 'bg-light text-dark' };
    return `<span class="badge rounded-pill fw-medium px-3 py-2 ${item.cls}">${escapeHtml(item.label)}</span>`;
}

/**
 * Badge ສະຖານະຈຸດບໍລິການ (ພາສາລາວ)
 */
function getLocationStatusBadge(status) {
    const map = {
        open:   { label: 'ເປີດໃຫ້ບໍລິການ', cls: 'bg-success-subtle text-success border border-success-subtle' },
        busy:   { label: 'ຄິວແໜ້ນ',         cls: 'bg-warning-subtle text-warning-emphasis border border-warning-subtle' },
        closed: { label: 'ປິດຊົ່ວຄາວ',       cls: 'bg-danger-subtle text-danger border border-danger-subtle' },
    };
    const item = map[status] || { label: status, cls: 'bg-light text-dark' };
    return `<span class="badge rounded-pill fw-medium px-3 py-1 ${item.cls}">${escapeHtml(item.label)}</span>`;
}

/**
 * ສ້າງ Skeleton Loading ສຳລັບແຖວຕາຕະລາງ
 */
function renderTableSkeleton(cols = 6, rows = 4) {
    const widths = ['65%', '80%', '55%', '75%', '60%', '50%'];
    let html = '';
    for (let r = 0; r < rows; r++) {
        html += '<tr>';
        for (let c = 0; c < cols; c++) {
            const w = widths[c % widths.length];
            html += `<td><span class="skeleton skeleton-line" style="width: ${w}"></span></td>`;
        }
        html += '</tr>';
    }
    return html;
}

/**
 * ສ້າງ Skeleton Loading ສຳລັບລາຍການ Card (ເຊັ່ນ: ຈຸດບໍລິການ)
 */
function renderCardListSkeleton(count = 3) {
    let html = '';
    for (let i = 0; i < count; i++) {
        html += `
            <div class="skeleton-card-box">
                <div class="d-flex justify-content-between align-items-center mb-2">
                    <span class="skeleton skeleton-line" style="width: 58%"></span>
                    <span class="skeleton skeleton-badge"></span>
                </div>
                <span class="skeleton skeleton-line mb-2" style="width: 88%"></span>
                <div class="d-flex justify-content-between">
                    <span class="skeleton skeleton-line" style="width: 36%"></span>
                    <span class="skeleton skeleton-line" style="width: 32%"></span>
                </div>
            </div>
        `;
    }
    return html;
}

/**
 * ສະແດງການແຈ້ງເຕືອນແບບ Toast (ໃຊ້ Bootstrap Icons ເທົ່ານັ້ນ)
 */
function showToast(message, type = 'primary') {
    let container = document.getElementById('cwToastContainer');
    if (!container) {
        container = document.createElement('div');
        container.id = 'cwToastContainer';
        container.className = 'cw-toast-container';
        document.body.appendChild(container);
    }

    const iconMap = {
        success: 'bi-check-circle-fill text-success',
        danger:  'bi-exclamation-circle-fill text-danger',
        primary: 'bi-info-circle-fill text-primary',
    };

    const toast = document.createElement('div');
    toast.className = `cw-toast toast-${type}`;
    toast.innerHTML = `
        <i class="bi ${iconMap[type] || iconMap.primary} fs-5"></i>
        <span class="flex-grow-1">${escapeHtml(message)}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3500);
}
