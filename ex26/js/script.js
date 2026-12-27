// Bài 26 - Kích hoạt kiểm tra hợp lệ Bootstrap cho form đăng ký CLB (ES6+)

const clubForm = document.getElementById('club-form');
const submitAlert = document.getElementById('submit-alert');
const studentNameInput = document.getElementById('student-name');

clubForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!clubForm.checkValidity()) {
        event.stopPropagation();
        submitAlert.classList.add('d-none');
    } else {
        const name = studentNameInput.value.trim();
        submitAlert.textContent = `Đăng ký tham gia CLB Lập trình Web thành công cho ${name}!`;
        submitAlert.classList.remove('d-none');
    }
    clubForm.classList.add('was-validated');
});

clubForm.addEventListener('reset', () => {
    clubForm.classList.remove('was-validated');
    submitAlert.classList.add('d-none');
});
