# Bài 15 – Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## Giới thiệu

Ứng dụng máy tính bỏ túi viết bằng HTML5, CSS3 và JavaScript thuần:

- Vỏ máy tính tối màu (`#111827`), bo góc `16px`, đổ bóng.
- Màn hình hiển thị 2 dòng: phép tính ở trên và kết quả cỡ lớn ở dưới (nền `#022c22`, chữ `#4ade80`).
- Bàn phím lưới 4×5 gồm các chữ số `0–9`, dấu `.`, các phép tính `+`, `−`, `×`, `÷`, `%`, `( )`, nút xoá `C` (`#dc2626`) và nút bằng `=` (`#16a34a`).
- Hỗ trợ cả bấm chuột lẫn nhập từ bàn phím (`0-9`, `+ - * /`, `Enter`, `Backspace`, `Escape`).

## Công nghệ sử dụng

- **HTML5**: Thẻ ngữ nghĩa `main`, `header`, `section`, `footer`, `aria-live`, `aria-label`.
- **CSS3**: Biến `:root`, CSS Grid 4 cột (`grid-column: span 2` cho nút `0`), Responsive `@media`, Dark Mode.
- **JavaScript**: Event delegation trên lưới nút, xử lý chuỗi phép tính, kiểm tra hợp lệ biểu thức trước khi tính.

## Cấu trúc thư mục

```
ex15/
├── index.html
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

1. Clone repository: `git clone https://github.com/loivu2k7-web/cse122-2551271177.git`
2. Mở tệp `ex15/index.html` trên trình duyệt hoặc chạy bằng **Live Server**.

## Ảnh chụp giao diện

| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
|---|---|
| ![Giao diện Sáng](screenshots/demo.png) | ![Giao diện Tối](screenshots/demo-dark.png) |

## Tác giả

- Họ và tên: Vũ Đức Lợi
- Mã sinh viên: 2551271177
- Môn học: Phát triển web cơ bản (CSE122)
