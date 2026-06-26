const menuIcon = document.querySelector('#menu-icon');
const mobileMenu = document.querySelector('#mobile-menu');
const closeMenu = document.querySelector('#close-menu');
const overlay = document.querySelector('#overlay');

function openMenu() {
  mobileMenu.classList.remove('hidden');
  overlay.classList.remove('hidden');
}

function closeMobileMenu() {
  mobileMenu.classList.add('hidden');
  overlay.classList.add('hidden');
}

menuIcon.addEventListener('click', openMenu);
closeMenu.addEventListener('click', closeMobileMenu);
overlay.addEventListener('click', closeMobileMenu);