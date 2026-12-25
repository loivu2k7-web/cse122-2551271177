// Bài 17 - Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

const form = document.getElementById('register-form');
const fullnameInput = document.getElementById('fullname');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmInput = document.getElementById('confirm-password');

const fullnameFb = document.getElementById('fullname-feedback');
const emailFb = document.getElementById('email-feedback');
const passwordFb = document.getElementById('password-feedback');
const confirmFb = document.getElementById('confirm-feedback');
const formStatus = document.getElementById('form-status');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setFieldState(input, feedbackEl, isValid, message) {
    input.classList.toggle('is-valid', isValid);
    input.classList.toggle('is-invalid', !isValid);
    input.setAttribute('aria-invalid', String(!isValid));
    feedbackEl.className = 'feedback ' + (isValid ? 'valid' : 'error');
    feedbackEl.textContent = (isValid ? '✓ ' : '✗ ') + message;
    return isValid;
}

function validateFullname() {
    const val = fullnameInput.value.trim();
    if (!val) {
        return setFieldState(fullnameInput, fullnameFb, false, 'Họ và tên không được để trống');
    }
    return setFieldState(fullnameInput, fullnameFb, true, 'Hợp lệ');
}

function validateEmail() {
    const val = emailInput.value.trim();
    if (!val) {
        return setFieldState(emailInput, emailFb, false, 'Vui lòng nhập địa chỉ email');
    }
    if (!EMAIL_REGEX.test(val)) {
        return setFieldState(emailInput, emailFb, false, 'Email không hợp lệ (ví dụ: ten@tlu.edu.vn)');
    }
    return setFieldState(emailInput, emailFb, true, 'Hợp lệ');
}

function validatePassword() {
    const val = passwordInput.value;
    if (val.length < 6) {
        return setFieldState(passwordInput, passwordFb, false, 'Mật khẩu phải có ít nhất 6 ký tự');
    }
    return setFieldState(passwordInput, passwordFb, true, 'Hợp lệ');
}

function validateConfirm() {
    const val = confirmInput.value;
    if (!val) {
        return setFieldState(confirmInput, confirmFb, false, 'Vui lòng xác nhận mật khẩu');
    }
    if (val !== passwordInput.value) {
        return setFieldState(confirmInput, confirmFb, false, 'Mật khẩu xác nhận không khớp');
    }
    return setFieldState(confirmInput, confirmFb, true, 'Hợp lệ');
}

fullnameInput.addEventListener('blur', validateFullname);
emailInput.addEventListener('blur', validateEmail);
passwordInput.addEventListener('input', function () {
    validatePassword();
    if (confirmInput.value) {
        validateConfirm();
    }
});
confirmInput.addEventListener('input', validateConfirm);

form.addEventListener('submit', function (event) {
    event.preventDefault();
    const ok1 = validateFullname();
    const ok2 = validateEmail();
    const ok3 = validatePassword();
    const ok4 = validateConfirm();

    if (ok1 && ok2 && ok3 && ok4) {
        formStatus.className = 'form-status success';
        formStatus.textContent = '✓ Đăng ký tài khoản thành công!';
    } else {
        formStatus.className = 'form-status error';
        formStatus.textContent = 'Vui lòng kiểm tra lại các trường báo lỗi ở trên.';
    }
});
