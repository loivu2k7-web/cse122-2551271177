# Bài 25 – Trang du lịch với Bootstrap 5 Navbar & Grid

## Giới thiệu

Trang web du lịch “CSE.TLU Travel” thiết kế bằng Bootstrap 5.3.3 CDN:

- **Navbar** `bg-primary` màu `#0d6efd`, tự động thu gọn thành nút hamburger trên màn hình nhỏ.
- **Khối Hero** nền trắng bo góc, tiêu đề “Khám phá Việt Nam” và nút `btn-primary`.
- **Lưới 3 thẻ du lịch** (`row g-4`, `col-md-4`, `card h-100 shadow-sm`) giới thiệu Vịnh Hạ Long, Thác Bản Giốc, Fansipan.
- **Footer** nền tối `#212529`, chữ trắng.

## Công nghệ sử dụng

- **HTML5**: `header`, `nav`, `main`, `section`, `article`, `footer`.
- **Bootstrap 5.3.3**: `navbar`, `container`, `row/col-md-4`, `card`, `btn`, `shadow-sm`.
- **CSS3**: Biến `:root`, `object-fit: cover`, Responsive `@media`, Dark Mode.

## Cấu trúc thư mục

```
ex25/
├── index.html
├── css/
│   └── style.css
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

1. Clone repository: `git clone https://github.com/loivu2k7-web/cse122-2551271177.git`
2. Mở tệp `ex25/index.html` trên trình duyệt (cần Internet để nạp Bootstrap 5 CDN).

## Ảnh chụp giao diện

| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
|---|---|
| ![Giao diện Sáng](screenshots/demo.png) | ![Giao diện Tối](screenshots/demo-dark.png) |

## Tác giả

- Họ và tên: Vũ Đức Lợi
- Mã sinh viên: 2551271177
- Môn học: Phát triển web cơ bản (CSE122)
