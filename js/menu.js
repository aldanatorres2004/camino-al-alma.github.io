const menuBtn = document.querySelector('.menu-btn');
const nav= document.querySelector('nav');

menuBtn.addEventListener('click', () => {
  nav.classList.toggle('menuVisible');
});
//  Cierra el menú al hacer clic en cualquier link
document.querySelectorAll('.menu a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('menuVisible');
  });
});