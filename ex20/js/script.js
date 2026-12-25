// Bài 20 - Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

const targetImg = document.getElementById('target-img');
const currentLabel = document.getElementById('current-label');
const controls = document.getElementById('filter-controls');
const buttons = controls.querySelectorAll('.filter-btn');

controls.addEventListener('click', function (event) {
    const btn = event.target.closest('.filter-btn');
    if (!btn) {
        return;
    }

    const effect = btn.getAttribute('data-effect');
    targetImg.className = 'effect-' + effect;
    currentLabel.textContent = 'Hiệu ứng đang áp dụng: ' + btn.textContent;

    buttons.forEach(function (item) {
        item.classList.toggle('active', item === btn);
    });
});
