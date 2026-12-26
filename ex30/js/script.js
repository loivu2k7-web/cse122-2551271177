// Bài 30 - Tương tác menu sidebar và nút xuất báo cáo

const adminNav = document.getElementById('admin-nav');
const pageTitle = document.getElementById('page-title');
const exportBtn = document.getElementById('export-btn');
const exportToast = document.getElementById('export-toast');

adminNav.addEventListener('click', function (event) {
    const link = event.target.closest('.nav-link');
    if (!link) {
        return;
    }
    event.preventDefault();
    adminNav.querySelectorAll('.nav-link').forEach(function (item) {
        item.classList.remove('active', 'text-white');
        item.classList.add('text-white-50');
    });
    link.classList.add('active', 'text-white');
    link.classList.remove('text-white-50');
    pageTitle.textContent = link.textContent;
});

exportBtn.addEventListener('click', function () {
    exportToast.classList.remove('d-none');
    setTimeout(function () {
        exportToast.classList.add('d-none');
    }, 3000);
});
