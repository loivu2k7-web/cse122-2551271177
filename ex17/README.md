# Bài 17 – Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## Giới thiệu

Biểu mẫu đăng ký tài khoản kiểm tra tính hợp lệ của dữ liệu bằng JavaScript và biểu thức chính quy (RegEx) trước khi gửi:

- Thẻ form nền `#FFFFFF`, viền `#fed7aa`, bo góc `12px`, tiêu đề `#c2410c`.
- Kiểm tra 4 trường: **Họ và tên** (không để trống), **Email** (đúng định dạng tên miền), **Mật khẩu** (≥ 6 ký tự), **Xác nhận mật khẩu** (trùng khớp).
- Ô sai đổi viền đỏ `#dc2626` kèm thông báo lỗi ngay bên dưới; ô hợp lệ đổi viền xanh `#16a34a` kèm dấu `✓ Hợp lệ`.
- Chặn gửi form bằng `event.preventDefault()` khi còn dữ liệu chưa hợp lệ.

## Công nghệ sử dụng

- **HTML5**: `main`, `header`, `form` (`novalidate`), `label`, `aria-invalid`, `aria-live`, `role="status"`.
- **CSS3**: Biến `:root`, trạng thái `.is-valid`/`.is-invalid`, Responsive `@media`, Dark Mode.
- **JavaScript**: Biểu thức chính quy kiểm tra email, sự kiện `blur`, `input` và `submit`.

## Cấu trúc thư mục

```
ex17/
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
2. Mở tệp `ex17/index.html` trên trình duyệt hoặc chạy qua **Live Server**.

## Ảnh chụp giao diện

| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
|---|---|
| ![Giao diện Sáng](screenshots/demo.png) | ![Giao diện Tối](screenshots/demo-dark.png) |

## Tác giả

- Họ và tên: Vũ Đức Lợi
- Mã sinh viên: 2551271177
- Môn học: Phát triển web cơ bản (CSE122)
