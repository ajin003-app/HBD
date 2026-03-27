// Main Application Logic

document.addEventListener('DOMContentLoaded', () => {

    const BIRTHDAY_DATE = "2026-03-28T00:00:00"; // March 28th 2026 Target

    const countdownScreen = document.getElementById('countdown-screen');
    const mainContent = document.getElementById('main-content');

    // Admin Modal Elements
    const adminPromptBtn = document.getElementById('admin-prompt-btn');
    const adminModal = document.getElementById('admin-modal');
    const adminModalContent = document.getElementById('admin-modal-content');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const adminPasswordInput = document.getElementById('admin-password');
    const adminLoginBtn = document.getElementById('admin-login-btn');
    const adminError = document.getElementById('admin-error');

    let isUnlocked = false;

    // --- 1. Admin Login Logic ---
    function openAdminModal() {
        adminModal.classList.remove('hidden');
        setTimeout(() => {
            adminModal.classList.remove('opacity-0');
            adminModalContent.classList.remove('scale-95');
            adminModalContent.classList.add('scale-100');
            adminPasswordInput.focus();
        }, 10);
    }

    function closeAdminModal() {
        adminModal.classList.add('opacity-0');
        adminModalContent.classList.remove('scale-100');
        adminModalContent.classList.add('scale-95');

        setTimeout(() => {
            adminModal.classList.add('hidden');
            adminPasswordInput.value = '';
            adminError.classList.add('hidden');
        }, 300);
    }

    function checkAdminLogin() {
        if (adminPasswordInput.value === "010203") {
            closeAdminModal();
            unlockApp();
        } else {
            adminError.classList.remove('hidden');
            adminPasswordInput.classList.add('border-red-500');
            adminPasswordInput.value = '';

            setTimeout(() => {
                adminError.classList.add('hidden');
                adminPasswordInput.classList.remove('border-red-500');
            }, 3000);
        }
    }

    if (adminPromptBtn) adminPromptBtn.addEventListener('click', openAdminModal);
    if (closeModalBtn) closeModalBtn.addEventListener('click', closeAdminModal);

    if (adminPasswordInput) {
        adminPasswordInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') checkAdminLogin();
        });
    }
    if (adminLoginBtn) adminLoginBtn.addEventListener('click', checkAdminLogin);

    // Close modal on outside click
    if (adminModal) {
        adminModal.addEventListener('click', function (e) {
            if (e.target === adminModal) {
                closeAdminModal();
            }
        });
    }

    // --- 2. App Unlock Logic & Party Mode ---
    function unlockApp() {
        if (isUnlocked) return;
        isUnlocked = true;

        countdownScreen.classList.add('opacity-0');

        setTimeout(() => {
            countdownScreen.style.display = 'none';
            mainContent.classList.remove('hidden');

            setTimeout(() => {
                mainContent.classList.remove('opacity-0');
                mainContent.classList.add('opacity-100');
            }, 100);
        }, 1000);
    }

    // --- 3. Countdown Timer Logic ---
    let countdownInterval;

    function updateCountdown() {
        if (isUnlocked) {
            clearInterval(countdownInterval);
            return;
        }

        const target = new Date(BIRTHDAY_DATE).getTime();
        const now = new Date().getTime();
        const difference = target - now;

        const daysSpan = document.getElementById('days');
        const hoursSpan = document.getElementById('hours');
        const minsSpan = document.getElementById('mins');
        const secsSpan = document.getElementById('secs');

        if (!daysSpan) return;

        if (difference <= 0) {
            clearInterval(countdownInterval);
            // On the birthday! Unlock automatically.
            unlockApp();
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        daysSpan.innerText = String(days).padStart(2, '0');
        hoursSpan.innerText = String(hours).padStart(2, '0');
        minsSpan.innerText = String(minutes).padStart(2, '0');
        secsSpan.innerText = String(seconds).padStart(2, '0');
    }

    countdownInterval = setInterval(updateCountdown, 1000);
    updateCountdown(); // initial call
});
