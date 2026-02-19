document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const setupView = document.getElementById('setup-view');
    const countdownView = document.getElementById('countdown-view');
    const eventTitleInput = document.getElementById('event-title');
    const targetDateInput = document.getElementById('target-date');
    const startBtn = document.getElementById('start-btn');
    const resetBtn = document.getElementById('reset-btn');

    const displayTitle = document.getElementById('display-title');
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    let countdownInterval;
    let savedData = JSON.parse(localStorage.getItem('zenith_countdown'));

    // Initialize
    if (savedData) {
        startCountdown(savedData.title, savedData.date);
    }

    // Event Listeners
    startBtn.addEventListener('click', () => {
        const title = eventTitleInput.value.trim() || 'UNTITLED EVENT';
        const dateValue = targetDateInput.value;

        if (!dateValue) {
            alert('Please select a moment in the future.');
            return;
        }

        const targetTime = new Date(dateValue).getTime();
        const now = new Date().getTime();

        if (targetTime <= now) {
            alert('The moment must be in the future.');
            return;
        }

        const data = { title, date: dateValue };
        localStorage.setItem('zenith_countdown', JSON.stringify(data));
        startCountdown(title, dateValue);
    });

    resetBtn.addEventListener('click', () => {
        clearInterval(countdownInterval);
        localStorage.removeItem('zenith_countdown');
        setupView.classList.remove('hidden');
        countdownView.classList.add('hidden');
        setupView.classList.add('fade-in');
    });

    // Core Functions
    function startCountdown(title, dateValue) {
        const targetDate = new Date(dateValue).getTime();
        displayTitle.textContent = title.toUpperCase();
        
        setupView.classList.add('hidden');
        countdownView.classList.remove('hidden');
        countdownView.classList.add('fade-in');

        updateTimer(targetDate);
        countdownInterval = setInterval(() => updateTimer(targetDate), 1000);
    }

    function updateTimer(targetDate) {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            clearInterval(countdownInterval);
            daysEl.textContent = '00';
            hoursEl.textContent = '00';
            minutesEl.textContent = '00';
            secondsEl.textContent = '00';
            displayTitle.textContent = "THE MOMENT HAS ARRIVED";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        daysEl.textContent = String(days).padStart(2, '0');
        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
    }
});
