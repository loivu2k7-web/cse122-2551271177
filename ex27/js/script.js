// Bài 27 - Cập nhật nội dung Modal theo địa danh được chọn và xác nhận đặt tour

const spotModal = document.getElementById('spotModal');
const modalTitle = document.getElementById('spotModalLabel');
const modalDesc = document.getElementById('modal-desc');
const modalPrice = document.getElementById('modal-price');
const btnBookNow = document.getElementById('btn-book-now');
const bookingToast = document.getElementById('booking-toast');

let selectedSpot = '';

spotModal.addEventListener('show.bs.modal', function (event) {
    const button = event.relatedTarget;
    if (!button) {
        return;
    }
    selectedSpot = button.getAttribute('data-title') || 'địa danh này';
    modalTitle.textContent = selectedSpot;
    modalDesc.textContent = button.getAttribute('data-desc') || '';
    modalPrice.textContent = button.getAttribute('data-price') || '';
});

btnBookNow.addEventListener('click', function () {
    if (!selectedSpot) {
        return;
    }
    bookingToast.textContent = 'Đã ghi nhận yêu cầu đặt tour "' + selectedSpot + '". Chúng tôi sẽ liên hệ tư vấn sớm!';
    bookingToast.classList.remove('d-none');
});
