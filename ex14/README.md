# Bài 14 – Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”

## Giới thiệu

Trang chuyên đề giới thiệu 6 kỳ quan thiên nhiên tiêu biểu của Việt Nam (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha):

- Dải tiêu đề nền xanh lá `#2E7D32`, chữ vàng `#FFEB3B`, căn giữa.
- Đoạn dẫn nhập màu xanh đậm `#1b5e20` in nghiêng.
- Mỗi kỳ quan được trình bày trong thẻ `<article>` gồm ảnh viền xanh bo góc `6px`, tiêu đề đánh số 1–6 và mô tả ngắn.
- Hỗ trợ chuyển đổi giữa bố cục **lưới 3 cột** và bố cục **ảnh – chữ so le** (`:nth-child(even)`).

## Công nghệ sử dụng

- **HTML5**: `header`, `main`, `section`, `article`, `footer`, khai báo `width`/`height` cho ảnh.
- **CSS3**: Biến `:root`, CSS Grid, Flexbox, `:nth-child(even)`, Responsive `@media`, Dark Mode.
- **JavaScript**: Chuyển đổi chế độ xem lưới / so le mượt mà không tải lại trang.

## Cấu trúc thư mục

```
ex14/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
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
2. Mở tệp `ex14/index.html` trên trình duyệt hoặc chạy qua **Live Server**.

## Ảnh chụp giao diện

| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
|---|---|
| ![Giao diện Sáng](screenshots/demo.png) | ![Giao diện Tối](screenshots/demo-dark.png) |

## Tác giả

- Họ và tên: Vũ Đức Lợi
- Mã sinh viên: 2551271177
- Môn học: Phát triển web cơ bản (CSE122)
