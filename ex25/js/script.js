// Bài 25 - Tương tác điều hướng và chọn tour du lịch (ES6+)

const travelNav = document.getElementById('travel-nav');
const mainNav = document.getElementById('mainNav');
const btnBookHero = document.getElementById('btn-book-hero');
const tourStatus = document.getElementById('tour-status');
const spotButtons = document.querySelectorAll('.btn-spot');

const showTourNotice = (message) => {
    tourStatus.textContent = message;
    tourStatus.classList.remove('d-none');
};

travelNav.addEventListener('click', (event) => {
    const link = event.target.closest('.nav-link');
    if (!link) return;

    travelNav.querySelectorAll('.nav-link').forEach((item) => {
        item.classList.toggle('active', item === link);
    });

    if (mainNav.classList.contains('show') && typeof bootstrap !== 'undefined') {
        bootstrap.Collapse.getOrCreateInstance(mainNav).hide();
    }
});

btnBookHero.addEventListener('click', () => {
    showTourNotice('Vui lòng chọn một điểm đến bên dưới hoặc liên hệ CSE.TLU Travel để đặt tour.');
    document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' });
});

spotButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const spot = btn.getAttribute('data-spot') || 'điểm đến này';
        showTourNotice(`Bạn đang xem thông tin tour ${spot}. Khởi hành hằng tuần từ Hà Nội.`);
    });
});
