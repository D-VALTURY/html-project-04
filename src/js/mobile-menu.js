const menu = document.querySelector('[data-menu]');
const openBtn = document.querySelector('[data-menu-open]');
const closeBtn = document.querySelector('[data-menu-close]');

function openMenu() {
  menu.classList.add('is-open');
}

function closeMenu() {
  menu.classList.remove('is-open');
}

openBtn.addEventListener('click', openMenu);
closeBtn.addEventListener('click', closeMenu);

const menuLinks = menu.querySelectorAll('a');

menuLinks.forEach(link => {
  link.addEventListener('click', closeMenu);
});
