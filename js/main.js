const body = document.querySelector('body');
const themeBtn = document.querySelector('.theme-btn');
const menuBtn = document.querySelector('.menu-btn');
const gnb = document.querySelector('.gnb');
const gnbLinks = document.querySelectorAll('.gnb a');

function toggleTheme() {
  body.classList.toggle('dark-mode');

  if (body.classList.contains('dark-mode')) {
    themeBtn.textContent = '라이트모드';
  } else {
    themeBtn.textContent = '다크모드';
  }
}

function toggleMenu() {
  gnb.classList.toggle('open');

  if (gnb.classList.contains('open')) {
    menuBtn.textContent = '✕';
  } else {
    menuBtn.textContent = '☰';
  }
}

function closeMenu() {
  gnb.classList.remove('open');
  menuBtn.textContent = '☰';
}

themeBtn.addEventListener('click', toggleTheme);
menuBtn.addEventListener('click', toggleMenu);
gnbLinks.forEach(function (link) {
  link.addEventListener('click', closeMenu);
});
