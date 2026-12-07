// Scena 05 — 師範 „Maeștrii”: cardurile „se trag din teacă” la intrarea în viewport.
// Recenziile apar DOAR dacă DATA.reviews are elemente reale.

export function initMasters(sec, ctx) {
  const grid = sec.querySelector('.s5-grid');
  const revWrap = sec.querySelector('.s5-reviews');
  const revList = sec.querySelector('.reviews-list');
  let io;

  function build() {
    const { DATA, t } = ctx;
    const nodes = DATA.masters.map((m, i) => {
      const li = document.createElement('li');
      li.className = 'master';
      li.style.setProperty('--i', i);
      // <!-- ÎNLOCUIEȘTE CU FOTO REALĂ --> : schimbă „portrait” în content.js (DATA.masters)
      li.innerHTML = `
        <figure>
          <div class="portrait"><!-- ÎNLOCUIEȘTE CU FOTO REALĂ --><img data-src="${m.portrait}" alt="" width="800" height="1000" loading="lazy"></div>
          <img class="frame-img" data-src="assets/svg/s5/frame.svg" alt="" width="800" height="1000" aria-hidden="true">
        </figure>
        <h3></h3><p class="role"></p><p class="years"></p>
        <a target="_blank" rel="noopener"></a>`;
      li.querySelector('.portrait img').alt = `${t('masters.photoAlt')} ${m.name}`;
      li.querySelector('h3').textContent = m.name;
      li.querySelector('.role').textContent = t(`masters.roles.${m.role}`);
      li.querySelector('.years').textContent = `${m.years} ${t('masters.years')}`;
      const a = li.querySelector('a');
      a.href = m.instagram; a.textContent = `${t('masters.instagram')} ↗`;
      a.setAttribute('aria-label', `${t('masters.instagram')}: ${m.name}`);
      return li;
    });
    grid.replaceChildren(...nodes);
    if (sec.getBoundingClientRect().top < innerHeight * 2.5) grid.querySelectorAll('img[data-src]').forEach(i => { i.src = i.dataset.src; i.removeAttribute('data-src'); });

    revWrap.hidden = !DATA.reviews.length;
    revList.replaceChildren(...DATA.reviews.map(r => {
      const li = document.createElement('li');
      const q = document.createElement('blockquote');
      const p = document.createElement('p'); p.textContent = `„${r.text}”`;
      const c = document.createElement('cite'); c.textContent = `— ${r.author}${r.source ? ` · ${r.source}` : ''}`;
      q.append(p, c); li.append(q); return li;
    }));

    io?.disconnect();
    io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }, { rootMargin: '0px 0px -12% 0px' });
    nodes.forEach(n => io.observe(n));
  }
  build();
  ctx.onLang(build);
  // lazy pentru imagini adăugate după boot
  new IntersectionObserver(([e], o) => {
    if (e.isIntersecting) { sec.querySelectorAll('img[data-src]').forEach(i => { i.src = i.dataset.src; i.removeAttribute('data-src'); }); }
  }, { rootMargin: '150% 0px' }).observe(sec);
}
