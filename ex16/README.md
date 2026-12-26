# Bài 16 – Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## Giới thiệu

Ứng dụng To-do List tương tác trực tiếp bằng DOM JavaScript (không tải lại trang):

- Thẻ ứng dụng rộng tối đa `600px`, tiêu đề nền tím `#6d28d9`, chữ trắng.
- Thêm việc mới qua ô nhập và nút **Thêm** (`#6d28d9`).
- Bấm vào ô đánh dấu (viền `#a78bfa`, khi xong `#6d28d9`) để gạch ngang công việc đã hoàn thành.
- Nút **Xoá** (nền `#fde2e2`, chữ `#b91c1c`) xoá tức thì từng mục.
- Tự động đếm và cập nhật số việc chưa hoàn thành ở cuối danh sách; lưu trạng thái vào `localStorage`.

## Công nghệ sử dụng

- **HTML5**: `main`, `header`, `section`, `footer`, `form`, `ul`, `aria-live`.
- **CSS3**: Biến `:root`, Flexbox, đường kẻ nét đứt `#ede9fe`, Responsive `@media`, Dark Mode.
- **JavaScript**: Thao tác DOM (`createElement`, `appendChild`), xử lý sự kiện `submit`/`change`/`click`, `localStorage`.

## Cấu trúc thư mục

```
ex16/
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
2. Mở tệp `ex16/index.html` trên trình duyệt hoặc chạy qua **Live Server**.

## Ảnh chụp giao diện

| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
|---|---|
| ![Giao diện Sáng](screenshots/demo.png) | ![Giao diện Tối](screenshots/demo-dark.png) |

## Tác giả

- Họ và tên: Vũ Đức Lợi
- Mã sinh viên: 2551271177
- Môn học: Phát triển web cơ bản (CSE122)
