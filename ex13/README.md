# Bài 13 – Đồng hồ số điện tử thời gian thực (setInterval)

## Giới thiệu

Ứng dụng hiển thị đồng hồ số điện tử dạng `HH:MM:SS` cập nhật tự động mỗi giây bằng `setInterval`, kèm lời chào tự động theo khung giờ thực tế của máy tính:

- Nền đồng hồ màu đen (`#000000`), chữ số LED màu đỏ cao `52px` hiển thị bằng ảnh (`00.svg` – `09.svg` và `colon.svg`).
- Hàm tách số nguyên thành 2 chữ số hàng chục và hàng đơn vị để gán ảnh tương ứng.
- Dấu hai chấm nhấp nháy nhẹ theo nhịp giây; lời chào màu đỏ (`#c62828`) trên nền trắng (`#FFFFFF`).

## Công nghệ sử dụng

- **HTML5**: Thẻ ngữ nghĩa `main`, `header`, `section`, `footer`, khai báo `width`/`height` cho ảnh để tránh nhảy bố cục (CLS).
- **CSS3**: Biến CSS trong `:root`, Flexbox, responsive `@media (max-width: 480px)`, Dark Mode `prefers-color-scheme`.
- **JavaScript**: `Date`, `getHours()`, `getMinutes()`, `getSeconds()`, `setInterval`, `Intl.DateTimeFormat`.

## Cấu trúc thư mục

```
ex13/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 00.svg … 09.svg
│   └── colon.svg
├── screenshots/
│   ├── demo.png
│   └── demo-dark.png
├── package.json
└── README.md
```

## Cách chạy

1. Clone repository: `git clone https://github.com/loivu2k7-web/cse122-2551271177.git`
2. Mở tệp `ex13/index.html` bằng trình duyệt hoặc chạy qua **Live Server** trong VS Code.

## Ảnh chụp giao diện

| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
|---|---|
| ![Giao diện Sáng](screenshots/demo.png) | ![Giao diện Tối](screenshots/demo-dark.png) |

## Tác giả

- Họ và tên: Vũ Đức Lợi
- Mã sinh viên: 2551271177
- Môn học: Phát triển web cơ bản (CSE122)
