// Bài 13 - Đồng hồ số điện tử thời gian thực (setInterval)

const hourTens = document.getElementById('hour-tens');
const hourOnes = document.getElementById('hour-ones');
const minTens = document.getElementById('min-tens');
const minOnes = document.getElementById('min-ones');
const secTens = document.getElementById('sec-tens');
const secOnes = document.getElementById('sec-ones');
const colons = document.querySelectorAll('.colon');
const greetingText = document.getElementById('greeting-text');
const dateText = document.getElementById('date-text');

const dateFormatter = new Intl.DateTimeFormat('vi-VN', {
    weekday: 'long',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
});

// Hàm đổi một số (0..59) thành 2 ảnh chữ số (hàng chục và hàng đơn vị)
function setTwoDigitImages(value, tensImg, onesImg) {
    const tens = Math.floor(value / 10);
    const ones = value % 10;
    tensImg.src = 'images/0' + tens + '.svg';
    tensImg.alt = String(tens);
    onesImg.src = 'images/0' + ones + '.svg';
    onesImg.alt = String(ones);
}

// Xác định lời chào theo giờ hiện tại
function getGreeting(hours) {
    if (hours < 12) {
        return 'Chào buổi sáng';
    }
    if (hours < 18) {
        return 'Chào buổi chiều';
    }
    return 'Chào buổi tối';
}

function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    setTwoDigitImages(hours, hourTens, hourOnes);
    setTwoDigitImages(minutes, minTens, minOnes);
    setTwoDigitImages(seconds, secTens, secOnes);

    // Nhấp nháy dấu hai chấm theo giây chẵn/lẻ
    const isDim = seconds % 2 === 1;
    colons.forEach(function (colon) {
        colon.classList.toggle('dim', isDim);
    });

    greetingText.textContent = getGreeting(hours);
    dateText.textContent = dateFormatter.format(now);
}

// Cập nhật ngay khi tải trang và lặp lại mỗi 1000ms
updateClock();
setInterval(updateClock, 1000);
