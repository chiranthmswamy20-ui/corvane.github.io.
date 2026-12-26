document.documentElement.classList.add('js');
const button = document.querySelector('nav button');
const toc = document.getElementById('toc');
const setOpen = open => {
  toc.classList.toggle('open', open);
  button.setAttribute('aria-expanded', open);
};
button.addEventListener('click', () => setOpen(!toc.classList.contains('open')));
toc.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });

// Highlight the section being read
const links = [...toc.querySelectorAll('a')];
const observer = new IntersectionObserver(entries => {
  entries.filter(e => e.isIntersecting).forEach(e => links.forEach(a =>
    a.hash === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
}, { rootMargin: '-20% 0px -70% 0px' });
document.querySelectorAll('main section').forEach(s => observer.observe(s));
