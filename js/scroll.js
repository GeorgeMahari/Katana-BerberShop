// Motorul de progres comun tuturor scenelor.
// - fiecare scenă = <section> înalt cu un strat interior sticky
// - p brut = cât din traseul sticky s-a parcurs; p netezit cu 20 % / frame
// - o singură buclă requestAnimationFrame; rulează doar scenele vizibile
import { clamp } from './easing.js';

const scenes = [];
let running = false;
let lastT = 0;
let lastScrollY = window.scrollY;
let scrollVel = 0;            // px / frame, netezit
let reduced = false;
let debugEl = null;

export const motion = {
  get reduced() { return reduced; },
  get velocity() { return scrollVel; },
};

/**
 * Înregistrează o scenă.
 * @param {HTMLElement} el secțiunea
 * @param {{update:(p:number, dt:number, ctx:object)=>void, measure?:()=>void, rawProgress?:(rect:DOMRect, vh:number)=>number}} scene
 */
export function register(el, scene) {
  const s = { el, scene, p: 0, target: 0, visible: false, settled: false, rendered: -1 };
  scenes.push(s);
  io.observe(el);
  return s;
}

const io = new IntersectionObserver(entries => {
  for (const e of entries) {
    const s = scenes.find(x => x.el === e.target);
    if (!s) continue;
    s.visible = e.isIntersecting;
    s.el.classList.toggle('is-active', e.isIntersecting);
  }
  wake();
}, { rootMargin: '25% 0px 25% 0px' });

function rawProgress(s, vh) {
  const r = s.el.getBoundingClientRect();
  if (s.scene.rawProgress) return clamp(s.scene.rawProgress(r, vh));
  const travel = r.height - vh;
  return travel <= 0 ? (r.top <= 0 ? 1 : 0) : clamp(-r.top / travel);
}

function frame(t) {
  const dt = Math.min(64, t - (lastT || t)) / 16.667; // în „frame-uri” de 60 fps
  lastT = t;
  const y = window.scrollY;
  scrollVel += ((y - lastScrollY) - scrollVel) * 0.2;
  lastScrollY = y;
  const vh = window.innerHeight;
  let busy = Math.abs(scrollVel) > 0.05;

  // 1) citiri (layout) pentru toate scenele vizibile
  for (const s of scenes) if (s.visible) s.target = reduced ? 1 : rawProgress(s, vh);
  // 2) scrieri
  for (const s of scenes) {
    if (!s.visible) continue;
    const k = 1 - Math.pow(0.8, dt);         // 20 % pe frame, independent de fps
    s.p += (s.target - s.p) * k;
    if (Math.abs(s.target - s.p) < 0.0004) s.p = s.target;
    else busy = true;
    const animating = s.scene.animating?.() ?? false;
    if (s.p !== s.rendered || animating) {
      s.scene.update(s.p, dt, { vel: scrollVel, reduced, vh });
      s.rendered = s.p;
    }
    if (animating) busy = true;
  }
  if (debugEl) debugEl.textContent = scenes.map((s, i) => `${String(i + 1).padStart(2, '0')} ${s.visible ? '●' : '○'} p=${s.p.toFixed(3)}`).join('\n');

  if (busy) requestAnimationFrame(frame);
  else running = false;
}

export function wake() {
  if (running) return;
  running = true;
  lastT = 0;
  requestAnimationFrame(frame);
}

/** Forțează o randare (ex. după resize sau schimbarea limbii). */
export function refresh() {
  for (const s of scenes) { s.scene.measure?.(); s.rendered = -1; }
  wake();
}

export function initScroll({ debug = false } = {}) {
  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  reduced = mq.matches;
  mq.addEventListener?.('change', e => { reduced = e.matches; document.documentElement.classList.toggle('reduced', reduced); refresh(); });
  document.documentElement.classList.toggle('reduced', reduced);
  addEventListener('scroll', wake, { passive: true });
  let rt;
  addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(refresh, 80); });
  if (debug) {
    debugEl = document.createElement('pre');
    debugEl.className = 'debug-p';
    debugEl.setAttribute('aria-hidden', 'true');
    document.body.append(debugEl);
  }
  wake();
}
