const swiper = new Swiper('.new-swiper', {
  loop: true,
  pagination: { el: '.swiper-pagination', clickable: true },
});

const modalName = document.querySelector('.modal-name');
const detailBtns = document.querySelectorAll('.detail-btn');

detailBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    modalName.textContent = btn.textContent;
    modal.classList.add('open');
  });
});
