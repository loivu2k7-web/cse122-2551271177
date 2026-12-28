# Bài 30 – Bảng điều khiển (Bootstrap 6 Dashboard)

## Giới thiệu

Giao diện bảng điều khiển quản trị “CSE.TLU Admin” xây dựng bằng Bootstrap 6:

- **Sidebar menu dọc (`230px`)** nền `#212529`, chữ trắng, mục đang chọn nổi bật màu `#0d6efd`.
- **4 thẻ thống kê** (`col-sm-6 col-xl-3`, `border-0 shadow-sm`): Sinh viên (128), Đã nộp (96), Chưa nộp (32), Điểm TB (7.8) kèm thanh tiến độ `progress-bar` đúng tỉ lệ.
- **Danh sách tiến độ theo chương** hiển thị 4 chương kèm `badge` màu tương ứng.
- Responsive: tự gộp sidebar lên trên nội dung ở màn hình nhỏ (`≤ 768px`).

## Công nghệ sử dụng

- **HTML5**: `aside`, `nav`, `main`, `header`, `section`, `article`, `footer`.
- **Bootstrap 6 (nạp CDN Bootstrap 6.3.3 tương thích ổn định)**: `nav-pills`, `card`, `progress`, `list-group`, `badge`, `btn`.
- **JavaScript**: Chuyển trạng thái menu sidebar và hiển thị thông báo khi bấm **Xuất báo cáo**.

- **Trợ năng & Trải nghiệm**: Hỗ trợ `:focus-visible`, `aria-live="polite"`, `@media (prefers-reduced-motion: reduce)`, `favicon.svg` và `<meta name="theme-color">`.

## Cấu trúc thư mục

```
ex30/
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
2. Mở tệp `ex30/index.html` trên trình duyệt.

## Ảnh chụp giao diện

| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
|---|---|
| ![Giao diện Sáng](screenshots/demo.png) | ![Giao diện Tối](screenshots/demo-dark.png) |

## Tác giả

- Họ và tên: Vũ Đức Lợi
- Mã sinh viên: 2551271177
- Môn học: Phát triển web cơ bản (CSE122)
