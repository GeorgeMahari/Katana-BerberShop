// Inițializare: limbă, conținut, nav, încărcare leneșă, reveal, scene.
import { CONFIG, DATA, content, DEFAULT_LANG, LANGS } from './content.js';
import { initScroll, register, refresh, motion } from './scroll.js';
import { clamp, easeOutCubic, win } from './easing.js';
import { initHero } from './scenes/s1-hero.js';
import { initIai } from './scenes/s2-iai.js';
import { initArsenal } from './scenes/s3-arsenal.js';
import { initTransform } from './scenes/s4-transform.js';
import { initMasters } from './scenes/s5-masters.js';
import { initDojo } from './scenes/s6-dojo.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const get = (obj, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);

/* ------------------------------------------------------------------ limbă */
const store = {
  get() { try { return localStorage.getItem('katana-lang'); } catch { return null; } },
  set(v) { try { localStorage.setItem('katana-lang', v); } catch { /* mod privat: ignorăm */ } },
};
function pickLang() {
  const url = new URLSearchParams(location.search).get('lang');
  if (LANGS.includes(url)) return url;
  const saved = store.get();
  if (LANGS.includes(saved)) return saved;
  return DEFAULT_LANG;
}
let lang = pickLang();
export const t = path => get(content[lang], path) ?? get(content[DEFAULT_LANG], path) ?? '';
const listeners = [];
export const onLang = fn => listeners.push(fn);

/* ---------------------------------------------------------- linkuri utile */
const digits = s => (s || '').replace(/[^\d+]/g, '');
const isPlaceholder = s => !s || /X{2,}|_{2,}/.test(s);
export function bookingHref() {
  if (CONFIG.bookingUrl) return CONFIG.bookingUrl;
  if (CONFIG.whatsapp) return `https://wa.me/${CONFIG.whatsapp.replace(/\D/g, '')}`;
  if (!isPlaceholder(CONFIG.phone)) return `tel:${digits(CONFIG.phone)}`;
  return '#contact';
}

function applyText() {
  const L = content[lang];
  document.documentElement.lang = lang;
  document.title = L.meta.title;
  $('meta[name="description"]').setAttribute('content', L.meta.description);
  $$('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
  $$('[data-t-attr]').forEach(el => {
    const [attr, path] = el.dataset.tAttr.split(':');
    el.setAttribute(attr, t(path));
  });
  $$('[data-list]').forEach(el => {
    const items = t(el.dataset.list) || [];
    el.replaceChildren(...items.map(txt => {
      const li = document.createElement('li');
      const sp = document.createElement('span');
      sp.textContent = txt; li.append(sp); return li;
    }));
  });
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  $$('.est-label').forEach(el => { el.textContent = `${L.hero.est} ${CONFIG.foundedYear}`; });
  renderContact();
  listeners.forEach(fn => fn(lang));
}

function setLang(l) {
  if (!LANGS.includes(l) || l === lang) return;
  lang = l; store.set(l); applyText();
  requestAnimationFrame(refresh);
}

/* ---------------------------------------------------- contact + footer */
function renderContact() {
  const L = content[lang].dojo;
  const days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
  const today = days[(new Date().getDay() + 6) % 7];
  const dl = $('.hours');
  dl.replaceChildren(...days.flatMap(d => {
    const h = CONFIG.hours[d] || { closed: true };
    const dt = document.createElement('dt'); dt.textContent = L.days[d];
    const dd = document.createElement('dd'); dd.textContent = h.closed ? L.closed : `${h.open} – ${h.close}`;
    if (d === today) { dt.className = dd.className = 'today'; }
    return [dt, dd];
  }));
  $('.addr').textContent = CONFIG.address;
  const maps = $('.maps-link'); maps.href = CONFIG.mapsUrl;
  const items = [];
  const mk = (href, text, ext) => {
    const li = document.createElement('li'); const a = document.createElement('a');
    a.href = href; a.textContent = text;
    if (ext) { a.target = '_blank'; a.rel = 'noopener'; }
    li.append(a); return li;
  };
  items.push(mk(isPlaceholder(CONFIG.phone) ? '#contact' : `tel:${digits(CONFIG.phone)}`, CONFIG.phone));
  if (CONFIG.whatsapp) items.push(mk(`https://wa.me/${CONFIG.whatsapp.replace(/\D/g, '')}`, L.whatsapp, true));
  if (CONFIG.instagram) items.push(mk(CONFIG.instagram, L.instagram, true));
  $('.contact-list').replaceChildren(...items);

  const soc = [];
  if (CONFIG.instagram) soc.push(mk(CONFIG.instagram, 'Instagram', true));
  if (CONFIG.whatsapp) soc.push(mk(`https://wa.me/${CONFIG.whatsapp.replace(/\D/g, '')}`, 'WhatsApp', true));
  $('.f-social').replaceChildren(...soc);
  $('.copy-year').textContent = `© ${new Date().getFullYear()}`;
  $('.biz-name').textContent = CONFIG.businessName;

  const mapBtn = $('.map-btn'), note = $('.map-note');
  mapBtn.hidden = note.hidden = !CONFIG.mapsEmbedUrl || !!$('.map-slot iframe');

  const href = bookingHref();
  $$('.book-link').forEach(a => {
    a.href = href;
    if (/^https?:/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; } else { a.removeAttribute('target'); }
  });
}

function initMap() {
  $('.map-btn').addEventListener('click', () => {
    if (!CONFIG.mapsEmbedUrl) return;
    const f = document.createElement('iframe');
    f.src = CONFIG.mapsEmbedUrl; f.loading = 'lazy'; f.title = 'Google Maps';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    $('.map-slot').replaceChildren(f);
  });
}

/* --------------------------------------------------------- JSON-LD SEO */
function jsonLd() {
  const dayMap = { mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday', sun: 'Sunday' };
  const data = {
    '@context': 'https://schema.org',
    '@type': 'HairSalon',
    name: CONFIG.businessName,
    url: CONFIG.siteUrl,
    image: new URL('assets/og/og-katana.png', CONFIG.siteUrl).href,
    logo: new URL('favicon.svg', CONFIG.siteUrl).href,
    telephone: CONFIG.phone,
    priceRange: CONFIG.priceRange,
    currenciesAccepted: CONFIG.currency,
    address: { '@type': 'PostalAddress', streetAddress: CONFIG.address, addressLocality: 'Chișinău', addressCountry: 'MD' },
    hasMap: CONFIG.mapsUrl,
    sameAs: [CONFIG.instagram].filter(Boolean),
    openingHoursSpecification: Object.entries(CONFIG.hours).filter(([, h]) => !h.closed)
      .map(([d, h]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: dayMap[d], opens: h.open, closes: h.close })),
  };
  const s = document.createElement('script');
  s.type = 'application/ld+json';
  s.textContent = JSON.stringify(data);
  document.head.append(s);
}

/* ------------------------------------------------------------------ nav */
function initNav() {
  const nav = $('.site-nav');
  const hero = $('#s1');
  // bara devine solidă când hero-ul nu mai e sub ea
  const check = () => nav.classList.toggle('is-solid', hero.getBoundingClientRect().bottom < nav.offsetHeight + 2);
  addEventListener('scroll', check, { passive: true }); check();

  const burger = $('.burger'), overlay = $('#menu-overlay');
  const setOpen = open => {
    burger.setAttribute('aria-expanded', String(open));
    overlay.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    $('.burger .visually-hidden').textContent = t(open ? 'nav.close' : 'nav.menu');
    if (open) overlay.querySelector('a')?.focus();
  };
  burger.addEventListener('click', () => setOpen(burger.getAttribute('aria-expanded') !== 'true'));
  overlay.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && !overlay.hidden) { setOpen(false); burger.focus(); }
    if (e.key === 'Tab' && !overlay.hidden) {           // capcană de focus în meniu
      const f = [burger, ...$$('a, button', overlay)];
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
  $$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
}

/* ------------------------------------------------- încărcare leneșă SVG */
function initLazy() {
  const load = root => $$('img[data-src]', root).forEach(img => { img.src = img.dataset.src; img.removeAttribute('data-src'); });
  const io = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) { load(e.target); io.unobserve(e.target); }
  }, { rootMargin: '150% 0px' });
  $$('.scene, .site-footer').forEach(s => io.observe(s));
  // dacă utilizatorul sare direct (ancoră), încarcă oricum tot după prima pictare
  addEventListener('load', () => setTimeout(() => load(document), 2500));
}

/* ------------------------------------------- tăieturi între scene (cut-in) */
function initCuts() {
  $$('.cut-in').forEach(sec => {
    const line = $('.cut-line line', sec);
    register(sec, {
      // progres de intrare: 0 când marginea de sus e la baza ecranului, 1 la 35 % din înălțime
      rawProgress: (r, vh) => (vh - r.top) / (vh * 0.65),
      update(p) {
        const draw = easeOutCubic(win(p, 0, 0.45));
        line.style.strokeDashoffset = String(1 - draw);
        const split = win(p, 0.45, 0.9);
        line.style.opacity = String(1 - split);
        line.style.strokeWidth = String(5 + Math.sin(split * Math.PI) * 6);
      },
    });
  });
}

/* ------------------------------------------------------- scala --u exactă */
function setVw() {
  const w = document.documentElement.clientWidth;
  document.documentElement.style.setProperty('--vw', `${w / 100}px`);
}

/* --------------------------------------------------------------- boot */
setVw();
addEventListener('resize', setVw);
applyText();
initNav();
initLazy();
initMap();
jsonLd();
const debug = new URLSearchParams(location.search).has('debug');
const ctx = { t, onLang, DATA, CONFIG, motion, bookingHref };
initHero($('#s1'), ctx, register);
initIai($('#s2'), ctx, register);
initArsenal($('#s3'), ctx, register);
initTransform($('#s4'), ctx, register);
initMasters($('#s5'), ctx);
initDojo($('#s6'), ctx, register);
initCuts();
initScroll({ debug });
document.fonts?.ready.then(refresh);
window.__katana = { refresh, setLang, clamp };
