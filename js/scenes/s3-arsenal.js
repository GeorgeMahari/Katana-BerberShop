// Scena 03 — 武器 „Arsenalul”: scroll vertical → track orizontal de carduri.
// Fiecare unealtă (2–3 straturi SVG) se asamblează când cardul ajunge în centru.
import { win, clamp, easeOutCubic, backOut } from '../easing.js';

// ancore de asamblare (procente din viewBox 1024), din assets/svg/s3/anchors.json
const ANCHORS = {"t1":{"blade":[45.7,56.5],"handle":[45.7,56.5],"detail":[45.7,56.5]},"t2":{"blade":[61,51.1],"handle":[37.4,60.7],"detail":[61,51.1]},"t3":{"blade":[45.2,60.5],"handle":[45.2,60.5],"detail":[45.2,60.5]},"t4":{"blade":[42.1,60.7],"handle":[67.4,86.3],"detail":[73.8,68.9]},"t5":{"blade":[50,53.5],"handle":[50,53.5],"detail":[50,53.5]},"t6":{"blade":[46,54.9],"handle":[46,54.9],"detail":[46,54.9]}};
// cum intră fiecare strat: [fereastră a, b în progresul local], scală de start, rotație, ease
const LAYER_ANIM = {
  handle: { a: 0.00, b: 0.55, sx: 0.4, sy: 0.4, rot: -14, ease: easeOutCubic },
  blade:  { a: 0.18, b: 0.75, sx: 0.15, sy: 0.6, rot: 18, ease: backOut(1.3) },
  detail: { a: 0.45, b: 0.95, sx: 0.1, sy: 0.1, rot: 0, ease: backOut(1.6) },
};
const ORDER = ['handle', 'blade', 'detail'];
const mobileMQ = matchMedia('(max-width: 767px)');

export function initArsenal(sec, ctx, register) {
  const track = sec.querySelector('.s3-track');
  const prev = document.getElementById('s2');
  let cards = [];
  let hold = 0, dist = 0;

  function build() {
    const { DATA, CONFIG, t } = ctx;
    const nodes = DATA.services.map((s, i) => {
      const li = document.createElement('li');
      li.className = 'card';
      const tx = t(`services.${s.id}`);
      const anchors = ANCHORS[s.tool];
      li.innerHTML = `
        <div class="hanko" aria-hidden="true"><small>${t('arsenal.price')}</small>${s.price} ${CONFIG.currency}</div>
        <div class="card-art" aria-hidden="true">
          <img class="layer" data-src="assets/svg/s3/kake.svg" alt="" width="1024" height="1024">
          ${ORDER.map(k => `<img class="layer tl" data-k="${k}" data-src="assets/svg/s3/${s.tool}-${k}.svg" alt="" width="1024" height="1024" style="--ox:${anchors[k][0]}%;--oy:${anchors[k][1]}%">`).join('')}
          <span class="glint-band"></span>
        </div>
        <p class="card-num">${String(i + 1).padStart(2, '0')} / ${String(DATA.services.length).padStart(2, '0')}</p>
        <h3></h3>
        <p class="desc"></p>
        <p class="meta"><span>${t('arsenal.duration')} <b>${s.duration} ${t('arsenal.minutes')}</b></span><span>${t('arsenal.price')} <b>${s.price} ${CONFIG.currency}</b></span></p>`;
      li.querySelector('h3').textContent = tx.name;
      li.querySelector('.desc').textContent = tx.desc;
      return li;
    });
    const end = document.createElement('li');
    end.className = 'card-end';
    end.innerHTML = `<p></p><a class="btn btn-big book-link"></a>`;
    end.querySelector('p').textContent = t('arsenal.endTitle');
    const a = end.querySelector('a');
    a.textContent = t('nav.book'); a.href = ctx.bookingHref();
    if (/^https?:/.test(a.href) && !a.href.startsWith(location.origin)) { a.target = '_blank'; a.rel = 'noopener'; }
    track.replaceChildren(...nodes, end);
    // imaginile apar doar când scena se apropie (main.js încarcă data-src) — dacă e deja aproape, încarcă acum
    if (sec.getBoundingClientRect().top < innerHeight * 2.5) track.querySelectorAll('img[data-src]').forEach(i => { i.src = i.dataset.src; i.removeAttribute('data-src'); });
    cards = nodes.map(el => ({ el, layers: [...el.querySelectorAll('.tl')].map(img => ({ img, cfg: LAYER_ANIM[img.dataset.k] })) }));
    measure();
  }

  function measure() {
    const vh = innerHeight;
    const reduced = document.documentElement.classList.contains('reduced');
    if (reduced) {
      sec.style.height = ''; sec.style.marginTop = ''; sec.style.paddingTop = ''; hold = 0; dist = 0;
      track.style.transform = '';
      return;
    }
    if (mobileMQ.matches) {
      // fără track: scena e trasă sub despicarea din 02, iar antetul urcă în cadru în timpul despicării
      const t2 = prev.offsetHeight - vh;
      const h = Math.round(t2 * 0.3);
      sec.style.height = ''; hold = 0; dist = 0; track.style.transform = '';
      sec.style.marginTop = `${-(h + vh)}px`;
      sec.style.paddingTop = `${Math.round(h * 0.35)}px`;
      return;
    }
    sec.style.paddingTop = '';
    // scena 03 stă sub jumătățile despicate ale scenei 02: o tragem în sus cu 30 % din traseul lui 02 + un ecran
    const travel2 = prev.offsetHeight - vh;
    hold = Math.round(travel2 * 0.3);
    sec.style.marginTop = `${-(hold + vh)}px`;
    dist = Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
    sec.style.height = `${hold + dist * 1.15 + vh}px`;
  }

  build();
  ctx.onLang(build);
  track.addEventListener('focusin', e => {
    if (!dist || mobileMQ.matches) return;
    const li = e.target.closest('.card, .card-end');
    if (!li) return;
    // poziționează scroll-ul vertical astfel încât elementul focusat să fie în centrul track-ului
    const vw = document.documentElement.clientWidth;
    const x = Math.min(dist, Math.max(0, li.offsetLeft + li.offsetWidth / 2 - vw / 2));
    const top = sec.getBoundingClientRect().top + scrollY + hold + (x / dist) * dist * 1.15;
    scrollTo({ top, behavior: 'auto' });
  });
  mobileMQ.addEventListener?.('change', measure);

  function assemble(card, lp) {
    for (const { img, cfg } of card.layers) {
      const k = win(lp, cfg.a, cfg.b);
      const e = cfg.ease(k);
      img.style.opacity = String(clamp(k / 0.12));
      const sx = cfg.sx + (1 - cfg.sx) * e, sy = cfg.sy + (1 - cfg.sy) * e;
      img.style.transform = k >= 1 ? '' : `rotate(${(cfg.rot * (1 - e)).toFixed(2)}deg) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
    }
  }

  register(sec, {
    measure,
    rawProgress(r, vh) {
      if (mobileMQ.matches || !dist) return clamp((vh - r.top) / (r.height + vh));
      return (-r.top - hold) / (dist * 1.15);
    },
    update(p, dt, { reduced, vh }) {
      const vw = document.documentElement.clientWidth;
      if (reduced) { cards.forEach(c => { assemble(c, 1); c.el.classList.remove('is-current'); }); return; }
      if (mobileMQ.matches || !dist) {
        // stivă verticală: fiecare card se asamblează când intră în viewport
        for (const c of cards) {
          const r = c.el.getBoundingClientRect();
          const lp = clamp((vh - r.top) / (vh * 0.6));
          assemble(c, lp);
          c.el.classList.toggle('is-current', r.top < vh * 0.55 && r.bottom > vh * 0.3);
        }
        return;
      }
      const x = Math.min(dist, Math.max(0, p) * dist);
      track.style.transform = `translate3d(${(-x).toFixed(1)}px,0,0)`;
      let best = null, bestD = Infinity;
      for (const c of cards) {
        const left = c.el.offsetLeft - x, w = c.el.offsetWidth;
        const cx = left + w / 2;
        // 0 când cardul intră din dreapta, 1 când ajunge în centru; rămâne asamblat după
        const lp = clamp(1 - (cx - vw / 2) / (vw * 0.55));
        assemble(c, lp);
        const d = Math.abs(cx - vw / 2);
        if (d < bestD) { bestD = d; best = c; }
      }
      for (const c of cards) c.el.classList.toggle('is-current', c === best && bestD < vw * 0.3);
    },
  });
}
