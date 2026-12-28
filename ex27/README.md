# Bài 27 – Trang Danh lam thắng cảnh với Card, Modal & Accordion

## Giới thiệu

Trang giới thiệu danh lam thắng cảnh Việt Nam kết hợp các thành phần tương tác của Bootstrap 6:

- **Lưới 3 thẻ** (`col-sm-6 col-lg-4`, `h-100`, ảnh cao `180px` với `object-fit: cover`, nút đẩy xuống đáy `mt-auto`).
- **Modal** (`modal fade`, `modal-dialog-centered`) hiển thị thông tin chi tiết động cho từng địa danh kèm nút Đóng / Đặt ngay.
- **Accordion** (`data-bs-parent`) gồm 2 mục “Kinh nghiệm du lịch” và “Chi phí dự kiến”, chỉ mở một mục tại một thời điểm.

## Công nghệ sử dụng

- **HTML5**: `main`, `header`, `section`, `article`, `footer`.
- **Bootstrap 6 (nạp CDN Bootstrap 6.3.3 tương thích ổn định)**: `card`, `modal`, `accordion`, `bootstrap.bundle.min.js`.
- **JavaScript**: Sự kiện `show.bs.modal` truyền dữ liệu địa danh vào Modal.

- **Trợ năng & Trải nghiệm**: Hỗ trợ `:focus-visible`, `aria-live="polite"`, `@media (prefers-reduced-motion: reduce)`, `favicon.svg` và `<meta name="theme-color">`.

## Cấu trúc thư mục

```
ex27/
├── index.html
├── favicon.svg
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 2-son-doong.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── screenshots/
│   ├── demo.png
│   └── demo-dark.png
├── package.json
└── README.md
```

## Cách chạy

### Yêu cầu môi trường

- Trình duyệt hiện đại: Google Chrome, Microsoft Edge hoặc Mozilla Firefox (bật JavaScript).
- Kết nối Internet để nạp Bootstrap CDN.
- Tùy chọn: VS Code + tiện ích **Live Server** (hoặc Node.js ≥ 18 để chạy `npm run dev`).

1. Clone repository: `git clone https://github.com/loivu2k7-web/cse122-2551271177.git`
2. Mở tệp `ex27/index.html` trên trình duyệt.

## Ảnh chụp giao diện

| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
|---|---|
| ![Giao diện Sáng](screenshots/demo.png) | ![Giao diện Tối](screenshots/demo-dark.png) |

## Tác giả

- Họ và tên: Vũ Đức Lợi
- Mã sinh viên: 2551271177
- Môn học: Phát triển web cơ bản (CSE122)
