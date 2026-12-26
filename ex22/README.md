# Bài 22 – Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## Giới thiệu

Trang web minh hoạ kỹ thuật chuyển đổi giao diện Sáng / Tối mượt mà chỉ bằng CSS Variables và JavaScript:

- Toàn bộ bảng màu khai báo trong `:root` (`--nen`, `--chu`, `--the`, `--vien`, `--nhan`, `--nut-gat`).
- Chế độ tối ghi đè biến màu bằng class `.toi` trên `<body>` (`#0f172a`, `#e2e8f0`, `#60a5fa`).
- Nút gạt (`role="switch"`) bật/tắt class `.toi`, lưu lựa chọn vào `localStorage` và chuyển màu mượt với `transition`.

## Công nghệ sử dụng

- **HTML5**: `main`, `header`, `section`, `article`, `footer`, `role="switch"`, `aria-checked`, `aria-live`.
- **CSS3**: CSS Custom Properties (`:root` / `.toi`), `transition`, `transform`, Flexbox, Responsive `@media`.
- **JavaScript**: `classList.toggle('toi')`, `localStorage`.

## Cấu trúc thư mục

```
ex22/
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
2. Mở tệp `ex22/index.html` trên trình duyệt hoặc chạy qua **Live Server**.

## Ảnh chụp giao diện

| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
|---|---|
| ![Giao diện Sáng](screenshots/demo.png) | ![Giao diện Tối](screenshots/demo-dark.png) |

## Tác giả

- Họ và tên: Vũ Đức Lợi
- Mã sinh viên: 2551271177
- Môn học: Phát triển web cơ bản (CSE122)
