# Bài 12 – Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

## Giới thiệu

Trang web mô phỏng một **tờ lịch bloc** truyền thống. Người dùng nhập Ngày, Tháng, Năm rồi bấm **In lịch**, tờ lịch cập nhật ngay mà không tải lại trang:

- Năm (đỏ `#C62828`, 14px), Tháng (xanh `#1565C0`, 18px), số ngày (đỏ, 52px, in đậm), thứ trong tuần (xanh, 18px).
- Thứ được tính tự động bằng `new Date(year, monthIndex, day)` và `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`.
- Lời chào theo giờ thực tế của máy (`new Date().getHours()`): trước 12h là buổi sáng, 12h–17h là buổi chiều, từ 18h là buổi tối.
- Kiểm tra ngày không tồn tại (ví dụ 31/02) và báo lỗi ngay dưới biểu mẫu.

## Công nghệ và kỹ thuật

| Phần | Kỹ thuật |
|---|---|
| HTML5 | Thẻ ngữ nghĩa `main`, `header`, `section`, `footer`; `label` cho từng ô nhập; `aria-live`, `role="alert"` |
| CSS3 | Biến CSS trong `:root`, Flexbox, responsive `@media (max-width: 480px)`, chế độ tối `prefers-color-scheme` |
| JavaScript | Sự kiện `submit` với `event.preventDefault()`, đối tượng `Date`, `Intl.DateTimeFormat` |

## Cấu trúc thư mục

```
ex12/
├── index.html          # Trang chính
├── css/
│   └── style.css       # Toàn bộ CSS
├── js/
│   └── script.js       # Toàn bộ JavaScript
├── images/
│   └── background.png  # Ảnh nền lặp (Nen.gif trong đề)
├── screenshots/
│   ├── demo.png        # Ảnh giao diện Sáng
│   └── demo-dark.png   # Ảnh giao diện Tối
├── package.json
└── README.md
```

## Cách chạy

1. Clone repository: `git clone https://github.com/loivu2k7-web/cse122-2551271177.git`
2. Mở tệp `ex12/index.html` bằng trình duyệt (Chrome, Edge, Firefox).
3. Hoặc mở thư mục trong VS Code và chạy bằng tiện ích **Live Server**.
4. Nhập Ngày, Tháng, Năm rồi bấm **In lịch**.

## Ảnh chụp giao diện

| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
|---|---|
| ![Giao diện Sáng](screenshots/demo.png) | ![Giao diện Tối](screenshots/demo-dark.png) |

## Tác giả

- Họ và tên: Vũ Đức Lợi
- Mã sinh viên: 2551271177
- Môn học: Phát triển web cơ bản (CSE122)
