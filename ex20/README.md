# Bài 20 – Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## Giới thiệu

Ứng dụng trình diễn 13 hiệu ứng xử lý ảnh hiện đại bằng `filter`, `transform`, `opacity` và SVG Filter:

- Khung ảnh nền tối (`#1c2226`), bo góc `12px`, hiển thị ảnh hoa hồng và dòng chữ *Special For You* gradient vàng gold.
- 13 nút hiệu ứng (`#232b30`, nút đang chọn `#0d6efd`): `Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave` (`feTurbulence` + `feDisplacementMap`), `Mask`, `Alpha`.
- Chuyển hiệu ứng mượt mà bằng `transition` khi bấm nút.

## Công nghệ sử dụng

- **HTML5**: `main`, `header`, `section`, `nav`, `footer`, nhúng `<svg>` định nghĩa bộ lọc `wave-filter`.
- **CSS3**: Biến `:root`, `filter`, `transform`, `background-clip: text`, Flexbox, Responsive `@media`.
- **JavaScript**: Event delegation chuyển đổi class hiệu ứng và trạng thái nút đang chọn.

## Cấu trúc thư mục

```
ex20/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── rose.png
├── screenshots/
│   ├── demo.png
│   └── demo-dark.png
├── package.json
└── README.md
```

## Cách chạy

1. Clone repository: `git clone https://github.com/loivu2k7-web/cse122-2551271177.git`
2. Mở tệp `ex20/index.html` trên trình duyệt hoặc chạy qua **Live Server**.

## Ảnh chụp giao diện

| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
|---|---|
| ![Giao diện Sáng](screenshots/demo.png) | ![Giao diện Tối](screenshots/demo-dark.png) |

## Tác giả

- Họ và tên: Vũ Đức Lợi
- Mã sinh viên: 2551271177
- Môn học: Phát triển web cơ bản (CSE122)
