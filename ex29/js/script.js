// Bài 29 - Phân trang dữ liệu sinh viên tương tác (Bootstrap 6 & ES6+)

const STUDENTS = [
    { id: '2551271177', name: 'Vũ Đức Lợi', cls: '67CNTT1', score: 8.8 },
    { id: '2251060001', name: 'Nguyễn Văn An', cls: '67CNTT1', score: 8.5 },
    { id: '2251060002', name: 'Trần Thị Bình', cls: '67CNTT1', score: 7.0 },
    { id: '2251060003', name: 'Lê Minh Cường', cls: '67CNTT2', score: 5.5 },
    { id: '2251060004', name: 'Phạm Thu Dung', cls: '67KTPM1', score: 9.0 },
    { id: '2251060005', name: 'Hoàng Gia Hân', cls: '67KTPM1', score: 6.5 },
    { id: '2251060006', name: 'Đỗ Quang Huy', cls: '67CNTT2', score: 4.5 },
    { id: '2251060007', name: 'Bùi Ngọc Khánh', cls: '67HTTT1', score: 8.0 },
    { id: '2251060008', name: 'Vũ Thị Lan', cls: '67CNTT1', score: 7.5 },
    { id: '2251060009', name: 'Ngô Văn Mạnh', cls: '67KTPM1', score: 5.0 },
    { id: '2251060010', name: 'Đặng Hải Nam', cls: '67HTTT1', score: 9.2 },
    { id: '2251060011', name: 'Phan Thảo Nhi', cls: '67CNTT2', score: 6.8 },
    { id: '2251060012', name: 'Trịnh Quốc Phong', cls: '67CNTT1', score: 4.0 },
    { id: '2251060013', name: 'Lý Thanh Quỳnh', cls: '67KTPM1', score: 8.2 },
    { id: '2251060014', name: 'Nguyễn Đức Sơn', cls: '67HTTT1', score: 7.4 }
];

const PAGE_SIZE = 5;
const totalPages = Math.ceil(STUDENTS.length / PAGE_SIZE);
let currentPage = 1;

const tbody = document.getElementById('student-tbody');
const paginationEl = document.getElementById('pagination');

const renderPagination = () => {
    const prevDisabled = currentPage === 1 ? ' disabled' : '';
    const nextDisabled = currentPage === totalPages ? ' disabled' : '';
    const pageItems = Array.from({ length: totalPages }, (_, index) => {
        const page = index + 1;
        const activeClass = page === currentPage ? ' active' : '';
        return `<li class="page-item${activeClass}"><button type="button" class="page-link" data-page="${page}">${page}</button></li>`;
    }).join('');

    paginationEl.innerHTML =
        `<li class="page-item${prevDisabled}"><button type="button" class="page-link" data-page="${currentPage - 1}" aria-label="Trang trước">&laquo;</button></li>` +
        pageItems +
        `<li class="page-item${nextDisabled}"><button type="button" class="page-link" data-page="${currentPage + 1}" aria-label="Trang sau">&raquo;</button></li>`;
};

const renderTable = (page) => {
    currentPage = page;
    const start = (page - 1) * PAGE_SIZE;
    const slice = STUDENTS.slice(start, start + PAGE_SIZE);

    tbody.innerHTML = slice.map((sv, idx) => {
        const passed = sv.score >= 6.0;
        const badgeTheme = passed ? 'theme-success' : 'theme-warning';
        const statusText = passed ? 'Đạt' : 'Thi lại';
        return `<tr>
            <td>${start + idx + 1}</td>
            <td>${sv.id}</td>
            <td>${sv.name}</td>
            <td>${sv.cls}</td>
            <td class="text-center fw-semibold">${sv.score.toFixed(1)}</td>
            <td><span class="badge ${badgeTheme}">${statusText}</span></td>
        </tr>`;
    }).join('');

    renderPagination();
};

paginationEl.addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-page]');
    if (!btn) return;
    const next = Number(btn.getAttribute('data-page'));
    if (next >= 1 && next <= totalPages && next !== currentPage) {
        renderTable(next);
    }
});

renderTable(1);
