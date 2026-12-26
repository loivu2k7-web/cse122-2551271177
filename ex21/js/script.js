// Bài 21 - Điều hướng nội dung trong cổng thông tin 4 vùng

const TOPICS = {
    html: {
        title: 'Bài tập HTML cơ bản',
        subs: ['Đảo chuỗi', 'Phân tích chuỗi', 'Tìm và thay thế'],
        desc: 'Thiết kế trang web có nội dung như sau:',
        sample: 'Trung Tâm Tin học – ĐH KHTN\nChào mừng các bạn đến với ngôn ngữ HTML'
    },
    js: {
        title: 'Ngôn ngữ JavaScript',
        subs: ['Biến và kiểu dữ liệu', 'Hàm và sự kiện', 'Thao tác DOM'],
        desc: 'Thực hành xử lý tương tác người dùng bằng JavaScript:',
        sample: 'Ứng dụng In lịch, Đồng hồ số và Kiểm tra biểu mẫu'
    },
    obj: {
        title: 'Các đối tượng trong JavaScript',
        subs: ['Đối tượng Date', 'Đối tượng String', 'Đối tượng Array'],
        desc: 'Sử dụng các phương thức có sẵn của đối tượng chuẩn:',
        sample: 'Date(), Intl.DateTimeFormat(), Array.prototype.map()'
    },
    css: {
        title: 'CSS và bố cục hiện đại',
        subs: ['CSS Flexbox', 'CSS Grid Areas', 'CSS Variables & Responsive'],
        desc: 'Xây dựng bố cục trang 4 vùng không dùng bảng:',
        sample: 'grid-template-areas giúp chia banner, menu, nội dung và quảng cáo linh hoạt'
    }
};

const sidebarMenu = document.getElementById('sidebar-menu');
const topicTitle = document.getElementById('topic-title');
const subMenuList = document.getElementById('sub-menu-list');
const topicContent = document.getElementById('topic-content');

sidebarMenu.addEventListener('click', function (event) {
    const btn = event.target.closest('.menu-btn');
    if (!btn) {
        return;
    }
    const key = btn.getAttribute('data-topic');
    const data = TOPICS[key];
    if (!data) {
        return;
    }

    sidebarMenu.querySelectorAll('.menu-btn').forEach(function (item) {
        item.classList.toggle('active', item === btn);
    });

    topicTitle.textContent = data.title;
    subMenuList.innerHTML = '';
    data.subs.forEach(function (sub) {
        const li = document.createElement('li');
        li.textContent = sub;
        subMenuList.appendChild(li);
    });

    topicContent.innerHTML = '';
    const p1 = document.createElement('p');
    p1.textContent = data.desc;
    const p2 = document.createElement('p');
    p2.className = 'center-sample';
    p2.textContent = data.sample;
    p2.style.whiteSpace = 'pre-line';
    topicContent.appendChild(p1);
    topicContent.appendChild(p2);
});
