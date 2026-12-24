// Bài 14 - Chuyển đổi chế độ hiển thị lưới 3 cột / so le ảnh - chữ

const wondersList = document.getElementById('wonders-list');
const layoutButtons = document.querySelectorAll('.btn-layout');

layoutButtons.forEach(function (button) {
    button.addEventListener('click', function () {
        const mode = button.getAttribute('data-layout');
        layoutButtons.forEach(function (btn) {
            btn.classList.toggle('active', btn === button);
        });
        wondersList.classList.toggle('zigzag', mode === 'zigzag');
    });
});
