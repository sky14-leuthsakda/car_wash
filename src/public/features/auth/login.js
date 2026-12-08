// src/public/features/auth/login.js
// ຄວບຄຸມຟອມ Login + ສະຫຼັບພາສາລາວ/ອັງກິດ (ບໍ່ປົນພາສາ) + ແຊັດຕິດຕໍ່ທີມງານມຸມຂວາລຸ່ມແບບ Messenger

const DEV_WHATSAPP_NUMBER = '8562028988476';
const DEV_WHATSAPP_DISPLAY = '+856 20 2898 8476';

// ຄຳແປພາສາລາວ 100% ແລະ ພາສາອັງກິດ 100%
const LOGIN_I18N = {
    lo: {
        page_title: 'ເຂົ້າສູ່ລະບົບ — ລະບົບຈັດການຮ້ານລ້າງລົດ',
        langLabel: 'ລາວ',
        brand_name: 'ລະບົບຈັດການຮ້ານລ້າງລົດ',
        brand_tagline: 'ລະບົບບໍລິຫານຈັດການຄົບວົງຈອນ',
        hero_title: 'ບໍລິຫານຈັດການຮ້ານລ້າງລົດຄົບວົງຈອນໃນລະບົບດຽວ',
        hero_desc: 'ອອກແບບມາເພື່ອຊ່ວຍໃຫ້ເຈົ້າຂອງຮ້ານ ແລະ ພະນັກງານຈັດການຄິວລ້າງລົດ, ຕິດຕາມຈຸດບໍລິການຜ່ານແຜນທີ່, ອອກໃບບິນ ແລະ ວິເຄາະລາຍຮັບໄດ້ຢ່າງວ່ອງໄວ ແລະ ປອດໄພ.',
        feat_map_title: 'ແຜນທີ່ຈຸດບໍລິການລ້າງລົດ',
        feat_map_desc: 'ປັກໝຸດພິກັດສາຂາ, ເບິ່ງສະຖານະຄິວ ແລະ ນຳທາງໄປສາຂາໄດ້ທັນທີ',
        feat_bill_title: 'ອອກໃບບິນ ແລະ ຊຳລະເງິນຄົບວົງຈອນ',
        feat_bill_desc: 'ຕິດຕາມສະຖານະລ້າງລົດ, ຮັບຊຳລະເງິນສົດ ໂອນ ຫຼື ບັດ ແລະ ພິມໃບບິນ',
        feat_rbac_title: 'ລະບົບກຳນົດສິດທິຜູ້ໃຊ້',
        feat_rbac_desc: 'ແບ່ງສິດທິຕາມບົດບາດ ຜູ້ດູແລລະບົບ, ຜູ້ຈັດການ ແລະ ພະນັກງານໜ້າຮ້ານ',
        brand_footer: 'ການເຊື່ອມຕໍ່ປອດໄພດ້ວຍລະບົບຢືນຢັນຕົວຕົນ ແລະ ສິດທິການເຂົ້າເຖິງ',
        support_btn: 'ຕິດຕໍ່ຜູ້ດູແລລະບົບ',
        login_title: 'ເຂົ້າສູ່ລະບົບ',
        login_subtitle: 'ກະລຸນາປ້ອນຊື່ຜູ້ໃຊ້ ແລະ ລະຫັດຜ່ານຂອງທ່ານເພື່ອດຳເນີນການຕໍ່',
        username_label: 'ຊື່ຜູ້ໃຊ້',
        username_placeholder: 'ປ້ອນຊື່ຜູ້ໃຊ້ຂອງທ່ານ',
        password_label: 'ລະຫັດຜ່ານ',
        password_placeholder: 'ປ້ອນລະຫັດຜ່ານຂອງທ່ານ',
        login_btn: 'ເຂົ້າສູ່ລະບົບ',
        checking_btn: 'ກຳລັງກວດສອບ...',
        login_hint: 'ຫາກລືມລະຫັດຜ່ານ ຫຼື ຕ້ອງການຄວາມຊ່ວຍເຫຼືອ ກະລຸນາກົດປຸ່ມຕິດຕໍ່ຜູ້ດູແລລະບົບ',
        err_required: 'ກະລຸນາປ້ອນຊື່ຜູ້ໃຊ້ ແລະ ລະຫັດຜ່ານໃຫ້ຄົບຖ້ວນ',
        chat_title: 'ທີມງານຊ່ວຍເຫຼືອ',
        chat_online: 'ພ້ອມໃຫ້ບໍລິການ',
        chat_placeholder: 'ພິມຂໍ້ຄວາມຫາທີມງານ...',
        chat_welcome: 'ສະບາຍດີ! ທີມງານຊ່ວຍເຫຼືອຍິນດີໃຫ້ບໍລິການ. ທ່ານສາມາດພິມສອບຖາມບັນຫາການເຂົ້າລະບົບ ຫຼື ເລືອກຫົວຂໍ້ຂ້າງລຸ່ມໄດ້ເລີຍ.',
        chat_auto_reply: 'ຂອບໃຈສຳລັບຂໍ້ຄວາມຂອງທ່ານ! ກົດປຸ່ມຂ້າງລຸ່ມເພື່ອສົ່ງຕໍ່ຂໍ້ຄວາມນີ້ໄປຫາທີມງານຜ່ານວັອດແອັບໄດ້ທັນທີ:',
        chat_whatsapp_cta: 'ສົ່ງຕໍ່ໄປວັອດແອັບ',
        quick_replies: [
            'ລືມລະຫັດຜ່ານ',
            'ບໍ່ສາມາດເຂົ້າສູ່ລະບົບໄດ້',
            'ຂໍເປີດບັນຊີພະນັກງານໃໝ່',
        ],
    },
    en: {
        page_title: 'Sign In — Car Wash Management System',
        langLabel: 'English',
        brand_name: 'Car Wash Management System',
        brand_tagline: 'Complete Operations Platform',
        hero_title: 'All-in-One Car Wash & Detailing Operations',
        hero_desc: 'Built to help shop owners and staff manage service queues, track branches on an interactive map, issue receipts, and monitor revenue securely.',
        feat_map_title: 'Interactive Service Map',
        feat_map_desc: 'Pin branch coordinates, monitor queue status, and launch navigation instantly',
        feat_bill_title: 'Billing & Payment Management',
        feat_bill_desc: 'Track washing progress, record cash, transfer, or card payments, and print receipts',
        feat_rbac_title: 'Role-Based Access Control',
        feat_rbac_desc: 'Granular permissions across Admin, Branch Manager, and Front-Desk Staff roles',
        brand_footer: 'Secured with session authentication and role-based access control',
        support_btn: 'Contact Support',
        login_title: 'Sign In',
        login_subtitle: 'Enter your username and password to access the system',
        username_label: 'Username',
        username_placeholder: 'Enter your username',
        password_label: 'Password',
        password_placeholder: 'Enter your password',
        login_btn: 'Sign In',
        checking_btn: 'Verifying...',
        login_hint: 'Forgot your password or need an account? Click Contact Support above.',
        err_required: 'Please enter both username and password',
        chat_title: 'Support Team',
        chat_online: 'Online and ready to help',
        chat_placeholder: 'Type your message...',
        chat_welcome: 'Hello! Our support team is here to help. Type your question below or pick a quick topic.',
        chat_auto_reply: 'Thanks for reaching out! Click below to continue this conversation with our team directly on WhatsApp:',
        chat_whatsapp_cta: 'Continue on WhatsApp',
        quick_replies: [
            'Forgot password',
            'Cannot sign in',
            'Request a staff account',
        ],
    },
};

let currentLang = localStorage.getItem('cw_lang') || 'lo';
if (!LOGIN_I18N[currentLang]) currentLang = 'lo';

// ກວດສອບວ່າ Login ຢູ່ແລ້ວຫຼືບໍ່ (ໃຊ້ action=session ເພື່ອບໍ່ໃຫ້ຂຶ້ນ 401 ສີແດງໃນ Console)
(async () => {
    try {
        const res = await apiFetch('/auth/index.php?action=session', {
            method: 'GET',
            skipAuthRedirect: true,
            skipForbiddenRedirect: true,
        });
        if (res.data && res.data.authenticated) {
            window.location.href = '/public/features/dashboard/index.html';
        }
    } catch {
        // ຍັງບໍ່ທັນ Login — ຢູ່ໜ້າ Login ຕໍ່ໄປ
    }
})();

const loginForm            = document.getElementById('loginForm');
const usernameInput        = document.getElementById('username');
const passwordInput        = document.getElementById('password');
const usernameGroup        = document.getElementById('usernameGroup');
const passwordGroup        = document.getElementById('passwordGroup');
const errBox               = document.getElementById('loginError');
const errText              = document.getElementById('loginErrorText');
const btnSubmit            = document.getElementById('btnSubmit');
const btnTogglePassword    = document.getElementById('btnTogglePassword');
const togglePasswordIcon   = document.getElementById('togglePasswordIcon');

// ອົງປະກອບຂອງກ່ອງແຊັດມຸມຂວາລຸ່ມ (Messenger Style)
const supportChatWidget    = document.getElementById('supportChatWidget');
const btnToggleSupportChat = document.getElementById('btnToggleSupportChat');
const btnCloseSupportChat  = document.getElementById('btnCloseSupportChat');
const supportChatMessages  = document.getElementById('supportChatMessages');
const supportQuickReplies  = document.getElementById('supportQuickReplies');
const supportChatForm      = document.getElementById('supportChatForm');
const supportChatInput     = document.getElementById('supportChatInput');

document.getElementById('copyrightYear').textContent = new Date().getFullYear();
document.getElementById('directWhatsappLink').href = `https://wa.me/${DEV_WHATSAPP_NUMBER}`;

function getCurrentTimeLabel() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

function appendChatMessage(sender, text, whatsappText = null) {
    const isSupport = sender === 'support';
    const dict = LOGIN_I18N[currentLang];
    const row = document.createElement('div');
    row.className = `chat-msg-row ${isSupport ? 'is-support' : 'is-user'}`;

    const waBtnHtml = whatsappText
        ? `<div class="mt-2">
               <a href="https://wa.me/${DEV_WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}"
                  target="_blank" rel="noopener noreferrer"
                  class="btn btn-primary btn-sm d-inline-flex align-items-center gap-2 py-1 px-3">
                   <i class="bi bi-whatsapp"></i>
                   <span>${escapeHtml(dict.chat_whatsapp_cta)} (${DEV_WHATSAPP_DISPLAY})</span>
               </a>
           </div>`
        : '';

    row.innerHTML = `
        ${isSupport ? '<div class="chat-msg-avatar"><i class="bi bi-headset"></i></div>' : ''}
        <div>
            <div class="chat-bubble">
                <div>${escapeHtml(text)}</div>
                ${waBtnHtml}
            </div>
            <div class="chat-time">${getCurrentTimeLabel()}</div>
        </div>
    `;

    supportChatMessages.appendChild(row);
    supportChatMessages.scrollTop = supportChatMessages.scrollHeight;
}

function renderChatStarter() {
    const dict = LOGIN_I18N[currentLang];
    supportChatMessages.innerHTML = '';
    appendChatMessage('support', dict.chat_welcome);

    supportQuickReplies.innerHTML = dict.quick_replies.map((label) => `
        <button type="button" class="quick-reply-chip">${escapeHtml(label)}</button>
    `).join('');

    supportQuickReplies.querySelectorAll('.quick-reply-chip').forEach((chip) => {
        chip.addEventListener('click', () => handleUserChatSend(chip.textContent));
    });
}

function handleUserChatSend(messageText) {
    const clean = messageText.trim();
    if (!clean) return;

    appendChatMessage('user', clean);
    supportChatInput.value = '';

    const dict = LOGIN_I18N[currentLang];
    setTimeout(() => {
        appendChatMessage('support', dict.chat_auto_reply, clean);
    }, 350);
}

function setSupportChatOpen(open) {
    supportChatWidget.classList.toggle('is-open', open);
    btnToggleSupportChat.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
        if (!supportChatMessages.children.length) {
            renderChatStarter();
        }
        setTimeout(() => supportChatInput.focus(), 180);
    }
}

btnToggleSupportChat.addEventListener('click', () => {
    const isOpen = supportChatWidget.classList.contains('is-open');
    setSupportChatOpen(!isOpen);
});

btnCloseSupportChat.addEventListener('click', () => setSupportChatOpen(false));

supportChatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleUserChatSend(supportChatInput.value);
});

// ສະຫຼັບພາສາລາວ / ອັງກິດ
function applyLanguage(lang) {
    currentLang = LOGIN_I18N[lang] ? lang : 'lo';
    localStorage.setItem('cw_lang', currentLang);
    document.documentElement.lang = currentLang;

    const dict = LOGIN_I18N[currentLang];
    document.title = dict.page_title;
    document.getElementById('currentLangLabel').textContent = dict.langLabel;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.textContent = dict[key];
    });

    usernameInput.placeholder = dict.username_placeholder;
    passwordInput.placeholder = dict.password_placeholder;
    supportChatInput.placeholder = dict.chat_placeholder;

    document.querySelectorAll('[data-check]').forEach((icon) => {
        icon.classList.toggle('d-none', icon.getAttribute('data-check') !== currentLang);
    });

    renderChatStarter();
}

document.querySelectorAll('.lang-option').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang')));
});
applyLanguage(currentLang);

// ຄວບຄຸມຟອມ Login (ບໍ່ Reset ຄ່າທີ່ປ້ອນເມື່ອຜິດ)
function clearValidationHighlight() {
    usernameGroup.classList.remove('input-invalid-group');
    passwordGroup.classList.remove('input-invalid-group');
    errBox.classList.add('d-none');
    errBox.classList.remove('d-flex');
}

function showLoginError(message, invalidFields = ['username', 'password']) {
    errText.textContent = message;
    errBox.classList.remove('d-none');
    errBox.classList.add('d-flex');

    if (invalidFields.includes('username')) {
        usernameGroup.classList.add('input-invalid-group');
    }
    if (invalidFields.includes('password')) {
        passwordGroup.classList.add('input-invalid-group');
    }
}

btnTogglePassword.addEventListener('click', () => {
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    togglePasswordIcon.className = isPassword ? 'bi bi-eye-slash' : 'bi bi-eye';
});

usernameInput.addEventListener('input', () => usernameGroup.classList.remove('input-invalid-group'));
passwordInput.addEventListener('input', () => passwordGroup.classList.remove('input-invalid-group'));

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearValidationHighlight();

    const dict     = LOGIN_I18N[currentLang];
    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    const missing = [];
    if (!username) missing.push('username');
    if (!password) missing.push('password');

    if (missing.length > 0) {
        showLoginError(dict.err_required, missing);
        if (missing[0] === 'username') usernameInput.focus();
        else passwordInput.focus();
        return;
    }

    btnSubmit.disabled = true;
    btnSubmit.innerHTML = `<span class="spinner-border spinner-border-sm"></span><span>${dict.checking_btn}</span>`;

    try {
        await apiFetch('/auth/index.php?action=login', {
            method: 'POST',
            skipAuthRedirect: true,
            skipForbiddenRedirect: true,
            body: JSON.stringify({ username, password }),
        });
        window.location.href = '/public/features/dashboard/index.html';
    } catch (err) {
        // ບໍ່ Reset ຄ່າໃນ Input — ໃຫ້ຜູ້ໃຊ້ລຶບ/ແກ້ໄຂສ່ວນທີ່ຜິດໄດ້ທັນທີ
        showLoginError(err.message);
        btnSubmit.disabled = false;
        btnSubmit.innerHTML = `<i class="bi bi-box-arrow-in-right"></i><span id="btnSubmitText">${dict.login_btn}</span>`;
        passwordInput.focus();
    }
});
