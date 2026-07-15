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

/*======================
 Lightbox Gallery
======================*/

function openLightbox(element) {
    const img = element.querySelector('.gallery-img');
    const figcaption = element.querySelector('figcaption');
    const lightbox = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    
    if (img) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = figcaption ? figcaption.textContent : '';
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeLightbox(event) {
    const lightbox = document.getElementById('lightboxModal');
    // Close only if clicking on the background, not the image
    if (event.target === lightbox || event.target.classList.contains('lightbox-close')) {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Close lightbox when pressing Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const lightbox = document.getElementById('lightboxModal');
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});
