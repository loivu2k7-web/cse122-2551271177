// Bài 26 - Kích hoạt kiểm tra hợp lệ Bootstrap 5 cho form đăng ký CLB

const clubForm = document.getElementById('club-form');
const submitAlert = document.getElementById('submit-alert');

clubForm.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!clubForm.checkValidity()) {
        event.stopPropagation();
        submitAlert.classList.add('d-none');
    } else {
        submitAlert.classList.remove('d-none');
    }
    clubForm.classList.add('was-validated');
});

clubForm.addEventListener('reset', function () {
    clubForm.classList.remove('was-validated');
    submitAlert.classList.add('d-none');
});
