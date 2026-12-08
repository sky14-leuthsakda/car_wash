// src/public/shared/js/api.js — ຟັງຊັນກາງສຳລັບຍິງ REST API + ຈັດການ HTTP Status Codes (401, 403, 500)

const API_BASE = '/api/features';
const LOGIN_URL = '/public/features/auth/login.html';
const FORBIDDEN_URL = '/public/errors/403.html';

/**
 * ຍິງ Request ໄປຫາ Backend REST API ດ້ວຍ fetch()
 * ຮອງຮັບ Session Cookie (credentials: 'same-origin') ແລະ ຈັດການ 401/403 ອັດຕະໂນມັດ
 */
async function apiFetch(endpoint, options = {}) {
    const {
        skipAuthRedirect = false,
        skipForbiddenRedirect = false,
        ...restOptions
    } = options;

    const fetchOptions = {
        credentials: 'same-origin',
        headers: {
            'Accept': 'application/json',
            ...(restOptions.body ? { 'Content-Type': 'application/json' } : {}),
            ...(restOptions.headers || {}),
        },
        ...restOptions,
    };

    const response = await fetch(`${API_BASE}${endpoint}`, fetchOptions);

    let payload = null;
    try {
        payload = await response.json();
    } catch {
        payload = { success: false, message: 'ບໍ່ສາມາດອ່ານຂໍ້ມູນຈາກເຊີເວີໄດ້' };
    }

    if (response.status === 401 && !skipAuthRedirect && !window.location.pathname.endsWith('login.html')) {
        window.location.href = LOGIN_URL;
        const err = new Error(payload.message || 'ກະລຸນາເຂົ້າສູ່ລະບົບໃໝ່');
        err.status = 401;
        throw err;
    }

    if (response.status === 403 && !skipForbiddenRedirect) {
        window.location.href = FORBIDDEN_URL;
        const err = new Error(payload.message || 'ທ່ານບໍ່ມີສິດທິໃນການເຂົ້າເຖິງສ່ວນນີ້');
        err.status = 403;
        throw err;
    }

    if (!response.ok || !payload.success) {
        const err = new Error(payload.message || 'ເກີດຂໍ້ຜິດພາດໃນການເຊື່ອມຕໍ່ເຊີເວີ');
        err.status = response.status;
        err.payload = payload;
        throw err;
    }

    return payload;
}
