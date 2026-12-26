// Bài 22 - Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

const STORAGE_KEY = 'cse122_ex22_theme';
const toggleBtn = document.getElementById('theme-toggle');
const statusText = document.getElementById('theme-status');

function applyTheme(isDark) {
    document.body.classList.toggle('toi', isDark);
    toggleBtn.setAttribute('aria-checked', String(isDark));
    statusText.textContent = isDark
        ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
        : 'Đây là giao diện ở chế độ SÁNG (đang bật).';
}

// Khởi tạo theo trạng thái đã lưu (mặc định tối giống hình minh hoạ)
let initialDark = true;
try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light') {
        initialDark = false;
    }
} catch (err) {
    // Bỏ qua nếu trình duyệt chặn localStorage
}
applyTheme(initialDark);

toggleBtn.addEventListener('click', function () {
    const isDark = !document.body.classList.contains('toi');
    applyTheme(isDark);
    try {
        localStorage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch (err) {
        // Bỏ qua
    }
});
