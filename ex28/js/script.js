// Bài 28 - Theo dõi trạng thái Carousel và Tabs cập nhật aria-live

const carouselEl = document.getElementById('destinationCarousel');
const tourTabsEl = document.getElementById('tourTabs');
const statusEl = document.getElementById('carousel-status');
const slides = carouselEl.querySelectorAll('.carousel-item');

let currentSpot = 'Vịnh Hạ Long';
let currentSlideIndex = 1;
let currentTabLabel = 'Giới thiệu';

function updateStatus() {
    statusEl.textContent =
        'Đang xem: ' + currentSpot + ' (' + currentSlideIndex + '/' + slides.length + ') · Mục: ' + currentTabLabel;
}

carouselEl.addEventListener('slid.bs.carousel', function (event) {
    const activeItem = event.relatedTarget;
    currentSlideIndex = event.to + 1;
    currentSpot = (activeItem && activeItem.getAttribute('data-spot')) || 'Điểm đến';
    updateStatus();
});

tourTabsEl.addEventListener('shown.bs.tab', function (event) {
    currentTabLabel = event.target.textContent.trim();
    updateStatus();
});

updateStatus();
