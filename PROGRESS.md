# PROGRESS — KATANA

## Stare
- [x] Faza 0 — Research (`RESEARCH.md`), fonturi OFL descărcate și subsetate, `CREDITS.md`
- [x] Faza 1 — Fundație: tokens, grain, cadru, nav, motor de scroll (`?debug` arată p), `content.js` RO/RU/EN
- [x] Faza 2 — Ilustrații: toate scenele + `assets/svg/_preview.html`
- [x] Faza 3–5 — Scene 01–06 + tranziții, verificate vizual la 1507×900 și 390×844
- [x] Faza 6 — Șlefuire: mobil, reduced motion, RO/RU/EN, OG + apple-touch-icon, JSON-LD, robots/sitemap. Lighthouse mobil: Perf 93 · A11y 100 · BP 100 · SEO 100
- [x] Faza 7 — QA independent (subagent): 0 blocante, 8 importante, 12 minore → `qa/REPORT.md`
- [x] Faza 8 — Corecturi: toate importantele + 9 minore reparate, re-verificate (iterația 2). Lighthouse mobil 99/100/100/100
- [x] Faza 9 — Predare: README, PROGRESS, commit final

## Cum continui
Server: `python -m http.server 8080` din rădăcină → http://localhost:8080/?debug
Capturi: `node tools/shoot.mjs qa/tmp/out 1507x900 s2:0,0.5,1 s4:0.3`

## Probleme cunoscute
- În Lighthouse/headless WebGL rulează pe GPU software (SwiftShader); particulele trec automat pe Canvas 2D acolo.
- Minore lăsate intenționat (vezi `qa/REPORT.md`): stări intermediare în 04, suprapuneri ușoare de cadru/etichete decorative.
- Ce rămâne pentru proprietar: toate `TODO-PROPRIETAR` din `js/content.js`, adresa site-ului (README §2), fotografii reale pentru maeștri.
