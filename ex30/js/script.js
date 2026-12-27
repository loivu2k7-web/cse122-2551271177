// Bài 30 - Tương tác menu sidebar và nút xuất báo cáo (ES6+)

const adminNav = document.getElementById('admin-nav');
const pageTitle = document.getElementById('page-title');
const exportBtn = document.getElementById('export-btn');
const exportToast = document.getElementById('export-toast');

adminNav.addEventListener('click', (event) => {
    const link = event.target.closest('.nav-link');
    if (!link) return;
    event.preventDefault();

    adminNav.querySelectorAll('.nav-link').forEach((item) => {
        item.classList.remove('active', 'text-white');
        item.classList.add('text-white-50');
    });

    link.classList.add('active', 'text-white');
    link.classList.remove('text-white-50');
    pageTitle.textContent = link.textContent.trim();
});

exportBtn.addEventListener('click', () => {
    const section = pageTitle.textContent.trim();
    exportToast.textContent = `Đã xuất báo cáo mục "${section}" (CSE122) thành công!`;
    exportToast.classList.remove('d-none');
    setTimeout(() => {
        exportToast.classList.add('d-none');
    }, 3000);
});
