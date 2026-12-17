(function () {
    'use strict';

    const RESIGN_STORAGE_KEY = 'leap_hris_resignation_state';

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
    }

    window.addEventListener('storage', updateResignNavigation);
    window.addEventListener('leap-resignation-state-changed', updateResignNavigation);

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', updateResignNavigation);
    } else {
        updateResignNavigation();
    }
})();
