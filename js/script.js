// 1. Menu sur téléphone
const menu = document.getElementById('menu');
const nav = document.getElementById('nav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? 'Fermer' : 'Menu';
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.matches('a')) setMenu(false); });

// 2. Filtre des projets : compare le bouton (data-f) au projet (data-type)
const filters = document.querySelectorAll('.filters button');
const projects = document.querySelectorAll('.proj article');

filters.forEach((button) => {
  button.addEventListener('click', () => {
    const type = button.dataset.f;
    filters.forEach((b) => b.setAttribute('aria-pressed', b === button));
    projects.forEach((p) => { p.hidden = type !== 'tous' && p.dataset.type !== type; });
  });
});

// 3. Bouton « Copier l'adresse »
const copy = document.getElementById('copy');
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('florakpekpe@gmail.com');
    copy.textContent = 'Adresse copiée';
  } catch {
    copy.textContent = "Copie impossible, sélectionnez l'adresse";
  }
  setTimeout(() => { copy.textContent = "Copier l'adresse"; }, 2500);
});

// 4. Bouton de contact flottant : caché en haut de page et dans la partie Contact
const float = document.getElementById('float');
const zones = [document.querySelector('header'), document.getElementById('contact')];
const visible = new Set();
const watcher = new IntersectionObserver((entries) => {
  entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
  float.classList.toggle('show', visible.size === 0);
});
zones.forEach((zone) => watcher.observe(zone));
