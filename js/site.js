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

// Old #journal and #posts links now go to the Notes section.
if (location.hash === '#journal' || location.hash === '#posts') {
  history.replaceState(null, '', location.pathname + location.search + '#notes');
  var notesSec = document.getElementById('notes');
  if (notesSec) notesSec.scrollIntoView();
}
