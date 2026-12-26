# Bài 18 – Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột

## Giới thiệu

Trang bài viết ẩm thực miền Tây áp dụng các kỹ thuật bố cục CSS3 hiện đại:

- Tiêu đề bài viết “Bông điên điển – Món ngon mùa nước nổi” màu cam `#E65100`.
- Chữ cái đầu đoạn văn dạng drop cap (`p::first-letter`) màu cam `#E65100`.
- Ảnh minh hoạ hoa điên điển đặt trong `<figure>` nổi bên phải, bo góc.
- Khối “Hương vị miền Nam” viền xanh `#2E7D32`, nền `#f4fbf4`, tiêu đề in nghiêng màu xanh và danh sách 7 món chia 2 cột bằng `columns: 2`.

## Công nghệ sử dụng

- **HTML5**: `main`, `article`, `header`, `section`, `figure`, `figcaption`, `aside`, `footer`.
- **CSS3**: Biến `:root`, `::first-letter`, `float: right`, `columns: 2`, Responsive `@media`, Dark Mode.

## Cấu trúc thư mục

```
ex18/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── dien-dien.jpg
│   └── icon-list.png
├── screenshots/
│   ├── demo.png
│   └── demo-dark.png
├── package.json
└── README.md
```

## Cách chạy

1. Clone repository: `git clone https://github.com/loivu2k7-web/cse122-2551271177.git`
2. Mở tệp `ex18/index.html` trên trình duyệt hoặc chạy qua **Live Server**.

## Ảnh chụp giao diện

| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
|---|---|
| ![Giao diện Sáng](screenshots/demo.png) | ![Giao diện Tối](screenshots/demo-dark.png) |

## Tác giả

- Họ và tên: Vũ Đức Lợi
- Mã sinh viên: 2551271177
- Môn học: Phát triển web cơ bản (CSE122)
