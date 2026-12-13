const swiper = new Swiper('.new-swiper', {
  loop: true,
  pagination: { el: '.swiper-pagination' },
});

AOS.init();

const modal = document.querySelector('.modal');
const modalBg = document.querySelector('.modal-bg');
const closeBtn = document.querySelector('.modal .close');
const modalName = document.querySelector('.modal-name');
const detailBtns = document.querySelectorAll('.detail-btn');

detailBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    modalName.textContent = btn.textContent;
    modal.classList.add('open');
  });
});

function closeModal() {
  modal.classList.remove('open');
}

closeBtn.addEventListener('click', closeModal);
modalBg.addEventListener('click', closeModal);
