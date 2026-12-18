(function () {
    'use strict';

    const RESIGN_STORAGE_KEY = 'leap_hris_resignation_state';
    const RESIGN_FORM_URL = 'profil.html?openResignForm=1';

    function hasActiveResignation() {
        try {
            const state = JSON.parse(localStorage.getItem(RESIGN_STORAGE_KEY) || 'null');
            return Boolean(state && typeof state === 'object' && state.ticketId);
        } catch (error) {
            console.error('Gagal membaca status pengajuan resign untuk navigasi.', error);
            return false;
        }
    }

    function updateResignNavigation() {
        const isVisible = hasActiveResignation();
        document.querySelectorAll('[data-resign-nav]').forEach(item => {
            item.classList.toggle('d-none', !isVisible);
        });

        document.querySelectorAll('[data-account-resign-menu]').forEach(item => {
            item.classList.toggle('d-none', false);
            const badge = item.querySelector('[data-resign-badge]');
            if (badge) badge.classList.toggle('d-none', !isVisible);
        });
    }

    function ensureAccountResignMenu() {
        if (document.getElementById('accountResignMenu') || document.getElementById('resignAccountMenu')) return;

        const profileLink = document.querySelector('a[href="profil.html"]');
        if (!profileLink) return;

        const profileItem = profileLink.closest('li');
        if (!profileItem) return;

        const resignItem = document.createElement('li');
        resignItem.setAttribute('data-account-resign-menu', '');
        resignItem.className = 'py-1 border-bottom';

        resignItem.innerHTML = `
            <a class="dropdown-item text-danger d-flex align-items-center gap-2" href="${RESIGN_FORM_URL}">
                <i class="bi bi-box-arrow-left fs-6"></i>
                <span>Pengajuan Resign</span>
                <span class="badge rounded-pill badge-soft-danger ms-auto d-none" data-resign-badge style="font-size: 0.65rem;">Aktif</span>
            </a>
        `;

        if (profileItem.nextElementSibling) {
            profileItem.parentNode.insertBefore(resignItem, profileItem.nextElementSibling);
        } else {
            profileItem.parentNode.appendChild(resignItem);
        }
    }

    function updateAccountResignLinks() {
        document.querySelectorAll('[data-account-resign-menu] a, #resignAccountMenu a').forEach(link => {
            link.href = RESIGN_FORM_URL;
        });
    }

    function initializeResignMenus() {
        ensureAccountResignMenu();
        updateAccountResignLinks();
        updateResignNavigation();
    }

    window.addEventListener('storage', updateResignNavigation);
    window.addEventListener('leap-resignation-state-changed', updateResignNavigation);

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeResignMenus);
    } else {
        initializeResignMenus();
    }
})();
