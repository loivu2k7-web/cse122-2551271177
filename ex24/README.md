# Bài 24 – Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## Giới thiệu

Trang bảng giá 3 gói khoá học (`Starter`, `Pro`, `Team`) xây dựng bằng CSS Grid và Flexbox:

- Lưới 3 cột bằng nhau (`grid-template-columns: repeat(3, 1fr)`), tự gộp 1 cột trên màn hình nhỏ (`≤ 840px`).
- Thẻ gói nền `#FFFFFF`, viền `#e2e8f0`, bo góc `14px`, nhãn bo tròn (`#eef2ff` / `#4338ca`).
- Gói nổi bật `.hot` (Pro) có viền `#4f46e5`, nâng cao hơn hai gói còn lại, đổ bóng đậm và nút đăng ký màu `#4f46e5` chữ trắng.

## Công nghệ sử dụng

- **HTML5**: `main`, `header`, `section`, `article`, `footer`.
- **CSS3**: Biến `:root`, CSS Grid, Flexbox, `transition`, `transform: translateY()`, Responsive `@media`, Dark Mode.

## Cấu trúc thư mục

```
ex24/
├── index.html
├── css/
│   └── style.css
├── screenshots/
│   ├── demo.png
│   └── demo-dark.png
├── package.json
└── README.md
```

## Cách chạy

1. Clone repository: `git clone https://github.com/loivu2k7-web/cse122-2551271177.git`
2. Mở tệp `ex24/index.html` trên trình duyệt hoặc chạy qua **Live Server**.

## Ảnh chụp giao diện

| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
|---|---|
| ![Giao diện Sáng](screenshots/demo.png) | ![Giao diện Tối](screenshots/demo-dark.png) |

## Tác giả

- Họ và tên: Vũ Đức Lợi
- Mã sinh viên: 2551271177
- Môn học: Phát triển web cơ bản (CSE122)
