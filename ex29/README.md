# Bài 29 – Bảng dữ liệu & Phân trang (Bootstrap 6)

## Giới thiệu

Trang hiển thị bảng danh sách sinh viên có phân trang tương tác xây dựng bằng Bootstrap 6:

- Bảng bọc trong `table-responsive` để cuộn ngang tốt trên màn hình nhỏ.
- Sử dụng `table-striped table-hover`, tiêu đề nền `#212529` (`table-dark`), căn giữa cột Điểm.
- Trạng thái dùng `badge` màu: **Đạt** (`#198754` / `text-bg-success`) và **Thi lại** (`#ffc107` / `text-bg-warning`).
- Thanh phân trang `pagination` căn giữa, chuyển trang dữ liệu thực tế bằng JavaScript.

## Công nghệ sử dụng

- **HTML5**: `main`, `section`, `header`, `table`, `nav`, `footer`.
- **Bootstrap 6 (nạp CDN Bootstrap 6.3.3 tương thích ổn định)**: `table-responsive`, `table-striped`, `table-hover`, `badge`, `pagination`.
- **JavaScript**: Phân trang mảng dữ liệu sinh viên động theo `PAGE_SIZE = 5`.

- **Trợ năng & Trải nghiệm**: Hỗ trợ `:focus-visible`, `aria-live="polite"`, `@media (prefers-reduced-motion: reduce)`, `favicon.svg` và `<meta name="theme-color">`.

## Cấu trúc thư mục

```
ex29/
├── index.html
├── favicon.svg
├── css/
│   └── style.css
├── js/
│   └── script.js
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
2. Mở tệp `ex29/index.html` trên trình duyệt.

## Ảnh chụp giao diện

| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
|---|---|
| ![Giao diện Sáng](screenshots/demo.png) | ![Giao diện Tối](screenshots/demo-dark.png) |

## Tác giả

- Họ và tên: Vũ Đức Lợi
- Mã sinh viên: 2551271177
- Môn học: Phát triển web cơ bản (CSE122)
