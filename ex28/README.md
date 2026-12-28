# Bài 28 – Carousel & Tabs (Bootstrap 6)

## Giới thiệu

Trang giới thiệu điểm đến sử dụng hai thành phần tương tác phổ biến của Bootstrap 6:

- **Carousel** tự chạy 3 ảnh danh thắng Việt Nam (chiều cao cố định `340px`, `object-fit: cover`), kèm chú thích trên nền mờ, nút `prev`/`next` và chỉ báo `indicators`.
- **Tabs (`nav-pills` + `tab-content`)** chuyển đổi tức thì giữa 3 mục: **Giới thiệu**, **Lịch trình**, **Chi phí** mà không tải lại trang.

## Công nghệ sử dụng

- **HTML5**: `main`, `header`, `section`, `footer`, `role="tablist"`, `role="tabpanel"`.
- **Bootstrap 6 (nạp CDN Bootstrap 6.3.3 tương thích ổn định)**: `carousel`, `nav-pills`, `tab-content`, `bootstrap.bundle.min.js`.
- **CSS3**: Biến `:root`, `object-fit: cover`, Responsive `@media`, Dark Mode.

- **Trợ năng & Trải nghiệm**: Hỗ trợ `:focus-visible`, `aria-live="polite"`, `@media (prefers-reduced-motion: reduce)`, `favicon.svg` và `<meta name="theme-color">`.

## Cấu trúc thư mục

```
ex28/
├── index.html
├── favicon.svg
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   └── 3-thac-ban-gioc.jpg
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
2. Mở tệp `ex28/index.html` trên trình duyệt.

## Ảnh chụp giao diện

| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
|---|---|
| ![Giao diện Sáng](screenshots/demo.png) | ![Giao diện Tối](screenshots/demo-dark.png) |

## Tác giả

- Họ và tên: Vũ Đức Lợi
- Mã sinh viên: 2551271177
- Môn học: Phát triển web cơ bản (CSE122)
