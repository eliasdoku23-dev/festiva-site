/* ===== 1. Menu burger (toutes les pages) ===== */
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');

if (burger && nav) {
  const icon = burger.querySelector('i');

  function setMenu(open) {
    nav.classList.toggle('open', open);
    icon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  }

  burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
}

/* ===== 2. En-tête qui se fonce + bouton « retour en haut » ===== */
const header = document.querySelector('.header');

const toTop = document.createElement('button');
toTop.className = 'to-top';
toTop.setAttribute('aria-label', 'Retour en haut');
toTop.innerHTML = '<i class="fa-solid fa-chevron-up"></i>';
document.body.appendChild(toTop);

toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

function onScroll() {
  header.classList.toggle('scrolled', window.scrollY > 40);
  toTop.classList.toggle('show', window.scrollY > 500);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ===== 3. Apparition des blocs au défilement ===== */
const targets = document.querySelectorAll(
  '.about__intro, .card, .gallery__item, .why__item, .info-list li, .form'
);

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);          // une seule fois par élément
      }
    });
  }, { threshold: 0.15 });

  targets.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

/* ===== 4. Année du copyright automatique ===== */
const copyright = document.querySelector('.footer__bottom p');
if (copyright) {
  copyright.textContent = `© ${new Date().getFullYear()} Festiva. Tous droits réservés.`;
}