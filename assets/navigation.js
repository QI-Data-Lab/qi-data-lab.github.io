const toggle = document.getElementById('mobile-toggle');
const links = document.getElementById('nav-links');
const navigation = toggle.closest('nav');

function setMenuOpen(open) {
  links.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}

toggle.addEventListener('click', () => setMenuOpen(!links.classList.contains('open')));
links.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || !links.classList.contains('open')) return;

  setMenuOpen(false);
  const destination = document.getElementById(link.hash.slice(1));
  destination.setAttribute('tabindex', '-1');
  destination.focus({ preventScroll: true });
});
navigation.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    setMenuOpen(false);
    toggle.focus();
  }
});
navigation.classList.add('nav-enhanced');
