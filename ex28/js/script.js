// Bài 28 - Điều khiển Carousel tự chạy & Tabs chuẩn ES6+ tương thích Bootstrap 6.0.0-alpha.2

const carouselEl = document.getElementById('destinationCarousel');
const tourTabsEl = document.getElementById('tourTabs');
const statusEl = document.getElementById('carousel-status');
const slides = Array.from(carouselEl.querySelectorAll('.carousel-item'));
const indicators = Array.from(carouselEl.querySelectorAll('.carousel-indicators button'));
const tabButtons = Array.from(tourTabsEl.querySelectorAll('[role="tab"]'));
const tabPanes = Array.from(document.querySelectorAll('#tourTabsContent .tab-pane'));

let currentIndex = 0;
let currentTabLabel = 'Giới thiệu';

const updateStatus = () => {
    const spot = slides[currentIndex]?.getAttribute('data-spot') || 'Điểm đến';
    statusEl.textContent = `Đang xem: ${spot} (${currentIndex + 1}/${slides.length}) · Mục: ${currentTabLabel}`;
};

const showSlide = (nextIndex) => {
    currentIndex = (nextIndex + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('active', i === currentIndex));
    indicators.forEach((btn, i) => {
        btn.classList.toggle('active', i === currentIndex);
        btn.setAttribute('aria-current', i === currentIndex ? 'true' : 'false');
    });
    updateStatus();
};

const activateTab = (button) => {
    const targetSelector = button.getAttribute('data-bs-target');
    if (!targetSelector) return;

    tabButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
    });

    tabPanes.forEach((pane) => {
        const match = `#${pane.id}` === targetSelector;
        pane.classList.toggle('active', match);
        pane.classList.toggle('show', match);
    });

    currentTabLabel = button.textContent.trim();
    updateStatus();
};

carouselEl.querySelector('.carousel-control-prev')?.addEventListener('click', () => showSlide(currentIndex - 1));
carouselEl.querySelector('.carousel-control-next')?.addEventListener('click', () => showSlide(currentIndex + 1));

indicators.forEach((btn, idx) => {
    btn.addEventListener('click', () => showSlide(idx));
});

tourTabsEl.addEventListener('click', (event) => {
    const btn = event.target.closest('[role="tab"]');
    if (btn) activateTab(btn);
});

carouselEl.addEventListener('slid.bs.carousel', (event) => {
    if (typeof event.to === 'number') {
        currentIndex = event.to;
        updateStatus();
    }
});

// Tự động chuyển slide mỗi 4 giây (tôn trọng prefers-reduced-motion)
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(() => showSlide(currentIndex + 1), 4000);
}

updateStatus();
