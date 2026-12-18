{
  const b = document.querySelector('.menu'), n = document.getElementById('nav');
  if (b && n) {
    b.addEventListener('click', () => {
      const open = n.classList.toggle('open');
      b.setAttribute('aria-expanded', open);
    });
    n.addEventListener('click', e => { if (e.target.closest('a')) { n.classList.remove('open'); b.setAttribute('aria-expanded', false); } });
  }
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
}
