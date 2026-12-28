# Bài 25 – Trang du lịch với Bootstrap 6 Navbar & Grid

## Giới thiệu

Trang web du lịch “CSE.TLU Travel” thiết kế bằng Bootstrap 6 (nạp CDN Bootstrap 6.3.3 tương thích ổn định) CDN:

- **Navbar** `bg-primary` màu `#0d6efd`, tự động thu gọn thành nút hamburger trên màn hình nhỏ.
- **Khối Hero** nền trắng bo góc, tiêu đề “Khám phá Việt Nam” và nút `btn-primary`.
- **Lưới 3 thẻ du lịch** (`row g-4`, `col-md-4`, `card h-100 shadow-sm`) giới thiệu Vịnh Hạ Long, Thác Bản Giốc, Fansipan.
- **Footer** nền tối `#212529`, chữ trắng.

## Công nghệ sử dụng

- **HTML5**: `header`, `nav`, `main`, `section`, `article`, `footer`.
- **Bootstrap 6 (nạp CDN Bootstrap 6.3.3 tương thích ổn định)**: `navbar`, `container`, `row/col-md-4`, `card`, `btn`, `shadow-sm`.
- **CSS3**: Biến `:root`, `object-fit: cover`, Responsive `@media`, Dark Mode.

- **Trợ năng & Trải nghiệm**: Hỗ trợ `:focus-visible`, `aria-live="polite"`, `@media (prefers-reduced-motion: reduce)`, `favicon.svg` và `<meta name="theme-color">`.

## Cấu trúc thư mục

```
ex25/
├── index.html
├── favicon.svg
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 3-thac-ban-gioc.jpg
│   └── 4-fansipan.jpg
├── screenshots/
│   ├── demo.png
│   └── demo-dark.png
├── package.json
└── README.md
```

## Cách chạy

### Yêu cầu môi trường

- Trình duyệt hiện đại: Google Chrome, Microsoft Edge hoặc Mozilla Firefox (bật JavaScript).
- Kết nối Internet để nạp Bootstrap CDN.
- Tùy chọn: VS Code + tiện ích **Live Server** (hoặc Node.js ≥ 18 để chạy `npm run dev`).

1. Clone repository: `git clone https://github.com/loivu2k7-web/cse122-2551271177.git`
2. Mở tệp `ex25/index.html` trên trình duyệt (cần Internet để nạp Bootstrap 6 CDN).

## Ảnh chụp giao diện

| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
|---|---|
| ![Giao diện Sáng](screenshots/demo.png) | ![Giao diện Tối](screenshots/demo-dark.png) |

## Tác giả

- Họ và tên: Vũ Đức Lợi
- Mã sinh viên: 2551271177
- Môn học: Phát triển web cơ bản (CSE122)
