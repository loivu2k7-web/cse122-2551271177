// Bài 12 - Ứng dụng In lịch tờ theo Ngày - Tháng - Năm

const formLich = document.getElementById('formlich');
const oNgay = document.getElementById('nhap-ngay');
const oThang = document.getElementById('nhap-thang');
const oNam = document.getElementById('nhap-nam');

const lichNam = document.getElementById('lich-nam');
const lichThang = document.getElementById('lich-thang');
const lichNgay = document.getElementById('lich-ngay');
const lichThu = document.getElementById('lich-thu');
const loiChao = document.getElementById('loi-chao');
const thongBaoLoi = document.getElementById('thong-bao-loi');

// Bộ định dạng tên thứ theo tiếng Việt, ví dụ: "Thứ Năm", "Chủ Nhật"
const dinhDangThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

// Viết hoa chữ cái đầu mỗi từ: "thứ năm" -> "Thứ Năm"
function vietHoaDauTu(chuoi) {
    return chuoi
        .split(' ')
        .map(function (tu) {
            return tu.charAt(0).toUpperCase() + tu.slice(1);
        })
        .join(' ');
}

// Tạo đối tượng Date; dùng setFullYear để năm < 100 không bị đổi thành 19xx
function taoNgay(nam, thang, ngay) {
    const d = new Date(nam, thang - 1, ngay);
    d.setFullYear(nam);
    return d;
}

// Kiểm tra ngày có tồn tại thật (ví dụ 31/2 là sai)
function laNgayHopLe(nam, thang, ngay) {
    if (!Number.isInteger(nam) || !Number.isInteger(thang) || !Number.isInteger(ngay)) {
        return false;
    }
    if (nam < 1 || nam > 9999 || thang < 1 || thang > 12 || ngay < 1) {
        return false;
    }
    const d = taoNgay(nam, thang, ngay);
    return d.getFullYear() === nam && d.getMonth() === thang - 1 && d.getDate() === ngay;
}

// Lời chào theo giờ thực tế của máy tính
function layLoiChao() {
    const gio = new Date().getHours();
    if (gio < 12) {
        return 'Chào buổi sáng!';
    }
    if (gio < 18) {
        return 'Chào buổi chiều!';
    }
    return 'Chào buổi tối!';
}

// Hiển thị tờ lịch cho một ngày
function inLich(nam, thang, ngay) {
    const d = taoNgay(nam, thang, ngay);
    lichNam.textContent = nam;
    lichThang.textContent = 'Tháng ' + thang;
    lichNgay.textContent = ngay;
    lichThu.textContent = vietHoaDauTu(dinhDangThu.format(d));
    loiChao.textContent = layLoiChao();
}

function danhDauLoi(coLoi) {
    [oNgay, oThang, oNam].forEach(function (o) {
        o.classList.toggle('loi', coLoi);
        o.setAttribute('aria-invalid', coLoi ? 'true' : 'false');
    });
}

// Xử lý khi bấm nút "In lịch"
formLich.addEventListener('submit', function (event) {
    event.preventDefault(); // chặn tải lại trang

    const ngay = Number(oNgay.value);
    const thang = Number(oThang.value);
    const nam = Number(oNam.value);

    if (oNgay.value === '' || oThang.value === '' || oNam.value === '') {
        thongBaoLoi.textContent = 'Vui lòng nhập đủ Ngày, Tháng và Năm.';
        danhDauLoi(true);
        return;
    }

    if (!laNgayHopLe(nam, thang, ngay)) {
        thongBaoLoi.textContent = 'Ngày ' + oNgay.value + '/' + oThang.value + '/' + oNam.value + ' không tồn tại.';
        danhDauLoi(true);
        return;
    }

    thongBaoLoi.textContent = '';
    danhDauLoi(false);
    inLich(nam, thang, ngay);
});

// Khi mở trang: hiển thị ngày hôm nay và điền sẵn vào biểu mẫu
const homNay = new Date();
oNgay.value = homNay.getDate();
oThang.value = homNay.getMonth() + 1;
oNam.value = homNay.getFullYear();
inLich(homNay.getFullYear(), homNay.getMonth() + 1, homNay.getDate());
