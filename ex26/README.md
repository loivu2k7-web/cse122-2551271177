# Bài 26 – Form đăng ký CLB Lập trình Web với Bootstrap 6

## Giới thiệu

Biểu mẫu đăng ký tham gia CLB Lập trình Web xây dựng bằng Bootstrap 6:

- Đặt trong `card` bo góc có `card-header` màu xanh `bg-success` (`#198754`), chữ trắng.
- Bố cục lưới `row g-3` kết hợp `col-md-6` và `col-12` responsive.
- Đầy đủ thành phần `form-control`, `form-select`, `form-check-inline` (radio), checkbox cam kết và nút `btn-outline-secondary` / `btn-success`.
- Kiểm tra hợp lệ đầu vào với thuộc tính `required` và lớp `was-validated`.

## Công nghệ sử dụng

- **HTML5**: `main`, `header`, `form`, `fieldset`, `legend`, `footer`.
- **Bootstrap 6 (nạp CDN Bootstrap 6.3.3 tương thích ổn định)**: `card`, `row/col`, `form-control`, `form-select`, `form-check`, `btn`.
- **JavaScript**: Kích hoạt kiểm tra hợp lệ Bootstrap Validation và hiển thị thông báo kết quả.

- **Trợ năng & Trải nghiệm**: Hỗ trợ `:focus-visible`, `aria-live="polite"`, `@media (prefers-reduced-motion: reduce)`, `favicon.svg` và `<meta name="theme-color">`.

## Cấu trúc thư mục

```
ex26/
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
2. Mở tệp `ex26/index.html` trên trình duyệt.

## Ảnh chụp giao diện

| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
|---|---|
| ![Giao diện Sáng](screenshots/demo.png) | ![Giao diện Tối](screenshots/demo-dark.png) |

## Tác giả

- Họ và tên: Vũ Đức Lợi
- Mã sinh viên: 2551271177
- Môn học: Phát triển web cơ bản (CSE122)
