const countdownTarget = new Date('2026-09-09T00:00:00');

function updateCountdown() {
    const now = new Date();
    const difference = countdownTarget - now;

    if (difference <= 0) {
        setCountdownValue('days', 0);
        setCountdownValue('hours', 0);
        setCountdownValue('minutes', 0);
        setCountdownValue('seconds', 0);
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    setCountdownValue('days', days);
    setCountdownValue('hours', hours);
    setCountdownValue('minutes', minutes);
    setCountdownValue('seconds', seconds);
}

function setCountdownValue(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = String(value).padStart(2, '0');
    }
}

updateCountdown();
setInterval(updateCountdown, 1000);
