# Bài 23 – Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Giới thiệu

Thư viện 6 danh thắng Việt Nam trình bày bằng CSS Grid 3 cột kết hợp hiệu ứng phóng to ảnh và lớp phủ chú thích gradient:

- Lưới 3 cột (`gap: 16px`), tự động thu về 2 cột và 1 cột trên màn hình nhỏ.
- Mỗi ảnh bọc trong `<figure>` bo góc, đổ bóng, `overflow: hidden`.
- Khi rê chuột (`:hover`), ảnh phóng to mượt (`transform: scale(1.12)`, `transition: 0.4s`) kèm lớp phủ gradient từ trong suốt đến đen (`#000000`) căn đáy ảnh.

## Công nghệ sử dụng

- **HTML5**: `main`, `header`, `section`, `figure`, `figcaption`, `footer`.
- **CSS3**: Biến `:root`, CSS Grid, `aspect-ratio`, `object-fit: cover`, `transform: scale()`, `linear-gradient`, Responsive `@media`, Dark Mode.

## Cấu trúc thư mục

```
ex23/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── screenshots/
│   ├── demo.png
│   └── demo-dark.png
├── package.json
└── README.md
```

## Cách chạy

1. Clone repository: `git clone https://github.com/loivu2k7-web/cse122-2551271177.git`
2. Mở tệp `ex23/index.html` trên trình duyệt hoặc chạy qua **Live Server**.

## Ảnh chụp giao diện

| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
|---|---|
| ![Giao diện Sáng](screenshots/demo.png) | ![Giao diện Tối](screenshots/demo-dark.png) |

## Tác giả

- Họ và tên: Vũ Đức Lợi
- Mã sinh viên: 2551271177
- Môn học: Phát triển web cơ bản (CSE122)
