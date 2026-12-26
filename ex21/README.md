# Bài 21 – Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## Giới thiệu

Trang cổng thông tin “Hệ thống bài tập Lập trình Web” chia 4 vùng bằng CSS Grid Areas (không dùng bảng):

- **Banner trên cùng**: nền `#C62828`, logo và tiêu đề chữ trắng.
- **Menu dọc bên trái (`200px`)**: nền gradient `#C62828 → #8E0000`, hỗ trợ chuyển đổi chủ đề bài học bằng JavaScript.
- **Nội dung chính ở giữa**: hộp menu con nền vàng `#FFE082` bo góc và khung nội dung nền `#FFFFFF`, viền `#e0e0e0`.
- **Cột quảng cáo bên phải (`160px`)**: chứa 2 banner xếp dọc; tự động gộp về 1 cột trên màn hình nhỏ (`≤ 820px`).

## Công nghệ sử dụng

- **HTML5**: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`.
- **CSS3**: Biến `:root`, `grid-template-areas`, Flexbox, Responsive `@media`, Dark Mode.
- **JavaScript**: Chuyển đổi nội dung động khi chọn mục ở menu trái.

## Cấu trúc thư mục

```
ex21/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── logo.png
│   ├── banner-bg.jpg
│   ├── ad-1.png
│   └── ad-2.png
├── screenshots/
│   ├── demo.png
│   └── demo-dark.png
├── package.json
└── README.md
```

## Cách chạy

1. Clone repository: `git clone https://github.com/loivu2k7-web/cse122-2551271177.git`
2. Mở tệp `ex21/index.html` trên trình duyệt hoặc chạy qua **Live Server**.

## Ảnh chụp giao diện

| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
|---|---|
| ![Giao diện Sáng](screenshots/demo.png) | ![Giao diện Tối](screenshots/demo-dark.png) |

## Tác giả

- Họ và tên: Vũ Đức Lợi
- Mã sinh viên: 2551271177
- Môn học: Phát triển web cơ bản (CSE122)
