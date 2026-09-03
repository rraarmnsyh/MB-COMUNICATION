const navToggle = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');
  const mobileNavClose = document.getElementById('mobileNavClose');
  navToggle.addEventListener('click', ()=> mobileNav.classList.add('open'));
  mobileNavClose.addEventListener('click', ()=> mobileNav.classList.remove('open'));
  mobileNav.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=> mobileNav.classList.remove('open')));
