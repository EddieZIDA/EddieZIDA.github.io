/* ============================================================
   Portfolio Eddie Zida : langue, menu mobile, animations, filtres, formulaire
   ============================================================ */
const root = document.documentElement;

/* Stockage local protégé (navigation privée, cookies bloqués...) */
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* ignoré */ } }
};

/* ---------- Langue FR / EN ---------- */
const langBtn = document.getElementById('lang-btn');

function setLang(lang) {
  root.dataset.lang = lang;
  root.lang = lang;
  store.set('lang', lang);
  langBtn.innerHTML = lang === 'fr' ? '<b>FR</b> / EN' : 'FR / <b>EN</b>';

  // Le bouton CV télécharge la version dans la langue affichée
  document.querySelectorAll('[data-cv]').forEach((a) => {
    a.href = `cv-eddie-zida-${lang}.pdf`;
  });

  // Placeholders des champs
  document.querySelectorAll('[data-ph-fr]').forEach((el) => {
    el.placeholder = lang === 'fr' ? el.dataset.phFr : el.dataset.phEn;
  });

  // Options du select (masquer celles de l'autre langue, compatible Safari)
  document.querySelectorAll('select option').forEach((opt) => {
    const other = lang === 'fr' ? 'en' : 'fr';
    opt.hidden = opt.disabled = opt.classList.contains(other);
  });
  document.querySelectorAll('select').forEach((sel) => {
    if (sel.selectedOptions[0] && sel.selectedOptions[0].hidden) {
      sel.value = [...sel.options].find((o) => !o.hidden).value;
    }
  });
}

const savedLang = store.get('lang');
const browserLang = (navigator.language || 'fr').toLowerCase().startsWith('fr') ? 'fr' : 'en';
setLang(savedLang || browserLang);
langBtn.addEventListener('click', () => setLang(root.dataset.lang === 'fr' ? 'en' : 'fr'));

/* ---------- Menu mobile ---------- */
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
  burger.innerHTML = open ? '<i class="fas fa-xmark"></i>' : '<i class="fas fa-bars"></i>';
});
nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
  nav.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
  burger.innerHTML = '<i class="fas fa-bars"></i>';
}));

/* ---------- Animations d'apparition ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal, .reveal-stagger').forEach((el) => revealObserver.observe(el));

/* ---------- Lien actif dans le menu selon la section visible ---------- */
const navLinks = [...nav.querySelectorAll('a')];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach((s) => sectionObserver.observe(s));

/* ---------- Filtres des projets ---------- */
const filterButtons = document.querySelectorAll('#filters button');
const projects = document.querySelectorAll('.project');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');
    const f = btn.dataset.filter;
    projects.forEach((p) => p.classList.toggle('hidden', f !== 'all' && p.dataset.cat !== f));
  });
});

/* ---------- Formulaire de contact (Formspree) ---------- */
const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');
const t = (fr, en) => (root.dataset.lang === 'fr' ? fr : en);

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = new FormData(form);
  // Objet lisible dans la boîte mail (champ spécial Formspree)
  data.set('_subject', '[Portfolio] ' + data.get('subject') + ' · ' + data.get('name'));

  const submitBtn = form.querySelector('[type="submit"]');
  submitBtn.disabled = true;
  statusEl.className = 'form-status';
  statusEl.textContent = t('Envoi...', 'Sending...');
  try {
    const res = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error();
    form.reset();
    statusEl.textContent = t('Message envoyé, merci !', 'Message sent, thank you!');
  } catch (err) {
    statusEl.className = 'form-status error';
    statusEl.textContent = t("Échec de l'envoi. Écrivez-moi à zidaeddie@gmail.com", 'Sending failed. Email me at zidaeddie@gmail.com');
  } finally {
    submitBtn.disabled = false;
  }
});

/* ---------- Bandeau de logos : duplication pour une boucle sans coupure ---------- */
document.querySelectorAll('.marquee-track').forEach((track) => {
  [...track.children].forEach((item) => {
    const clone = item.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
  });
});

/* ---------- Tags de compétences : ordre d'apparition en cascade ---------- */
document.querySelectorAll('.skill-cards .card').forEach((card) => {
  card.querySelectorAll('.pill').forEach((pill, i) => pill.style.setProperty('--i', i));
});

/* ---------- Bouton retour en haut ---------- */
const toTop = document.getElementById('to-top');
const toggleToTop = () => toTop.classList.toggle('visible', window.scrollY > 600);
window.addEventListener('scroll', toggleToTop, { passive: true });
toggleToTop();
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ---------- Visionneuse des dashboards Power BI ---------- */
const GALLERIES = {
  commercial: {
    title: ['Dashboard Commercial', 'Sales Dashboard'],
    pages: [
      ['dashboards/commercial-1.jpg', 'Accueil', 'Home'],
      ['dashboards/commercial-2.jpg', 'Ventes', 'Sales'],
      ['dashboards/commercial-3.jpg', 'Quantités', 'Quantities'],
    ],
  },
  rh: {
    title: ['Dashboard RH Analytics', 'HR Analytics Dashboard'],
    pages: [
      ['dashboards/rh-1.jpg', 'Accueil', 'Home'],
      ['dashboards/rh-2.jpg', 'Visuels RH', 'HR visuals'],
      ['dashboards/rh-3.jpg', 'Indicateurs clés (KPI)', 'Key indicators (KPI)'],
    ],
  },
};

const lb = document.createElement('div');
lb.className = 'lightbox';
lb.setAttribute('role', 'dialog');
lb.setAttribute('aria-modal', 'true');
lb.innerHTML = `
  <button class="lb-btn lb-close" type="button" aria-label="Fermer / Close"><i class="fas fa-xmark" aria-hidden="true"></i></button>
  <button class="lb-btn lb-prev" type="button" aria-label="Page précédente / Previous page"><i class="fas fa-chevron-left" aria-hidden="true"></i></button>
  <img alt="">
  <div class="lb-caption"></div>
  <button class="lb-btn lb-next" type="button" aria-label="Page suivante / Next page"><i class="fas fa-chevron-right" aria-hidden="true"></i></button>`;
document.body.appendChild(lb);

const lbImg = lb.querySelector('img');
const lbCaption = lb.querySelector('.lb-caption');
let lbGallery = null;
let lbIndex = 0;
let lbOpener = null;

function lbShow() {
  const g = GALLERIES[lbGallery];
  const fr = root.dataset.lang === 'fr';
  const [src, pageFr, pageEn] = g.pages[lbIndex];
  lbImg.src = src;
  lbImg.alt = `${fr ? g.title[0] : g.title[1]} : ${fr ? pageFr : pageEn}`;
  lbCaption.innerHTML = `<b>${fr ? g.title[0] : g.title[1]}</b> · ${fr ? pageFr : pageEn} (${lbIndex + 1} / ${g.pages.length})`;
}
function lbOpen(key, opener) {
  lbGallery = key; lbIndex = 0; lbOpener = opener;
  lbShow();
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
  lb.querySelector('.lb-next').focus();
}
function lbClose() {
  lb.classList.remove('open');
  document.body.style.overflow = document.querySelector('.pmodal.open') ? 'hidden' : '';
  if (lbOpener) lbOpener.focus();
}
function lbMove(step) {
  const n = GALLERIES[lbGallery].pages.length;
  lbIndex = (lbIndex + step + n) % n;
  lbShow();
}

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-gallery]');
  if (!el || el.closest('#grid')) return;
  lbOpen(el.dataset.gallery, el);
});
lb.querySelector('.lb-close').addEventListener('click', lbClose);
lb.querySelector('.lb-prev').addEventListener('click', () => lbMove(-1));
lb.querySelector('.lb-next').addEventListener('click', () => lbMove(1));
lb.addEventListener('click', (e) => { if (e.target === lb) lbClose(); });
document.addEventListener('keydown', (e) => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') lbClose();
  if (e.key === 'ArrowRight') lbMove(1);
  if (e.key === 'ArrowLeft') lbMove(-1);
});

/* ---------- Projets : tuiles compactes + fenêtre de détail ---------- */
const tiles = [...document.querySelectorAll('#grid .project')];

tiles.forEach((tile) => {
  // Lien « Voir le projet » en bas de chaque tuile
  const more = document.createElement('span');
  more.className = 'tile-more';
  more.innerHTML = '<span class="fr">Voir le projet</span><span class="en">View project</span> <i class="fas fa-arrow-right" aria-hidden="true"></i>';
  tile.querySelector('.project-body').appendChild(more);

  // La tuile entière s'ouvre au clic ou au clavier
  tile.setAttribute('tabindex', '0');
  tile.setAttribute('role', 'button');
  tile.setAttribute('aria-haspopup', 'dialog');
  tile.querySelectorAll('a, button').forEach((el) => el.setAttribute('tabindex', '-1'));
  tile.addEventListener('click', () => pmOpen(tile));
  tile.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pmOpen(tile); }
  });
});

const pm = document.createElement('div');
pm.className = 'pmodal';
pm.setAttribute('role', 'dialog');
pm.setAttribute('aria-modal', 'true');
pm.innerHTML = `
  <div class="pmodal-panel">
    <button class="pmodal-close" type="button" aria-label="Fermer / Close"><i class="fas fa-xmark" aria-hidden="true"></i></button>
    <div class="pmodal-scroll"><div class="project-full"></div></div>
    <div class="pmodal-nav">
      <button type="button" class="pm-prev"><i class="fas fa-arrow-left" aria-hidden="true"></i> <span class="nm"></span><span class="sh"><span class="fr">Précédent</span><span class="en">Previous</span></span></button>
      <span class="pmodal-count"></span>
      <button type="button" class="pm-next"><span class="nm"></span><span class="sh"><span class="fr">Suivant</span><span class="en">Next</span></span> <i class="fas fa-arrow-right" aria-hidden="true"></i></button>
    </div>
  </div>`;
document.body.appendChild(pm);

const pmContent = pm.querySelector('.project-full');
const pmScroll = pm.querySelector('.pmodal-scroll');
let pmCurrent = null;
let pmOpener = null;

const visibleTiles = () => tiles.filter((t) => !t.classList.contains('hidden'));
const tileName = (t) => t.querySelector('h3').innerHTML;

function pmRender() {
  pmContent.innerHTML = pmCurrent.innerHTML;
  pmContent.querySelectorAll('[tabindex="-1"]').forEach((el) => el.removeAttribute('tabindex'));
  pm.setAttribute('aria-label', pmCurrent.querySelector('h3').textContent.trim());
  const list = visibleTiles();
  const i = list.indexOf(pmCurrent);
  const n = list.length;
  pm.querySelector('.pm-prev .nm').innerHTML = tileName(list[(i - 1 + n) % n]);
  pm.querySelector('.pm-next .nm').innerHTML = tileName(list[(i + 1) % n]);
  pm.querySelector('.pmodal-count').textContent = `${i + 1} / ${n}`;
  pm.querySelector('.pmodal-nav').style.display = n > 1 ? '' : 'none';
  pmScroll.scrollTop = 0;
}
function pmOpen(tile) {
  pmCurrent = tile;
  pmOpener = tile;
  pmRender();
  pm.classList.add('open');
  document.body.style.overflow = 'hidden';
  pm.querySelector('.pmodal-close').focus();
}
function pmClose() {
  pm.classList.remove('open');
  document.body.style.overflow = '';
  if (pmOpener) pmOpener.focus();
}
function pmMove(step) {
  const list = visibleTiles();
  const n = list.length;
  pmCurrent = list[(list.indexOf(pmCurrent) + step + n) % n];
  pmOpener = pmCurrent;
  pmRender();
}

pm.querySelector('.pmodal-close').addEventListener('click', pmClose);
pm.querySelector('.pm-prev').addEventListener('click', () => pmMove(-1));
pm.querySelector('.pm-next').addEventListener('click', () => pmMove(1));
pm.addEventListener('click', (e) => { if (e.target === pm) pmClose(); });
// Écoute en phase de capture : si la visionneuse des pages est ouverte, c'est elle qui gère le clavier
document.addEventListener('keydown', (e) => {
  if (!pm.classList.contains('open') || lb.classList.contains('open')) return;
  if (e.key === 'Escape') pmClose();
  if (e.key === 'ArrowRight') pmMove(1);
  if (e.key === 'ArrowLeft') pmMove(-1);
}, true);

/* ---------- Année du footer ---------- */
document.getElementById('year').textContent = new Date().getFullYear();
