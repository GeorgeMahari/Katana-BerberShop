# Raport QA — KATANA Barber Club

Rulează pe http://localhost:8080/ (Chromium headless, Playwright). Capturile și scripturile sunt în `qa/shots/` și `qa/scripts/`.

## Iterația 1 — QA independent (subagent care nu a scris codul), 2026-12-08

**Blocante:** niciuna · **Importante:** 8 · **Minore:** 12
**Lighthouse mobil:** Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100 (FCP 1.2 s, LCP 1.4 s, TBT 50 ms, CLS 0, 296 KiB)
**Consolă/rețea:** 0 erori, 0 avertismente, 0 request-uri eșuate (RO/RU/EN, reduced motion, după scroll complet și schimbare de limbă)
**Overflow orizontal:** 0 cazuri la 1507×900, 1920×1080, 1280×720, 390×844, 360×740
**Scroll înapoi:** stările scenelor sunt identice la coborâre și urcare (diferențe doar din particulele aleatoare)
**Tastatură:** skip-link primul, ordine logică, focus vizibil, meniu mobil cu capcană de focus și Escape, limbă din tastatură — OK (excepție: I8)
**Reduced motion:** particule oprite, scene în starea finală, pagină parcurgibilă — OK

### Importante
| # | Viewport | Scenă | Problemă | Captură | Stare |
|---|---|---|---|---|---|
| I1 | 390×844, 360×740 | 02→03 | ~300 px de ecran negru gol după despicare | `qa/shots/gapscan/390x844/empty-y2340.png` | reparat (iter. 2) |
| I2 | toate, RU | toate | fontul chirilic de text (Golos) nu se încarcă; textul cade pe Segoe UI | `qa/shots/ru/1507x900/s1-p0.png` | reparat |
| I3 | desktop, RU | 02, p ≥ .6 | manifestul mare acoperă paragraful de filozofie | `qa/shots/crops/s2-ru-1507-p06-overlap.png` | reparat |
| I4 | 1280×720 (RO/EN/RU), 1507/1920 RU | 03 | rândul „Durată / Preț” tăiat de `overflow:hidden` | `qa/shots/crops/s3-1280-p06-card4.png` | reparat |
| I5 | desktop | 02, p = 0 | nav transparent peste crem — ilizibil | `qa/shots/ro/1507x900/s2-p0.png` | reparat |
| I6 | mobil; 1280×720 | 01, p ≥ .6 | zoom-ul camerei împinge カタナ sub nav | `qa/shots/ro/360x740/s1-p1.png` | reparat |
| I7 | mobil | 05 | antetul scenei lipit de marginea stângă | `qa/shots/ro/390x844/s5-1.png` | reparat |
| I8 | 1507×900, 390×844 | 06, 03 | focus pe butoane încă acoperite (noren / jumătăți 02) | `qa/shots/kbd/focus-390x844-tab09.png` | reparat |

### Minore
| # | Scenă | Problemă | Stare |
|---|---|---|---|
| M1 | 02 | căciula lui Ă plutește înainte de apariția cuvântului | reparat |
| M2 | 02 | căciula lui Ă tăiată de mască după apariție | reparat |
| M3 | 02 mobil | separatorii roșii tăiați | reparat (ascunși pe mobil) |
| M4 | 02 mobil | sabia nu încape pe lățime | reparat |
| M5 | 03, 06 | diacriticele (Ț, Ё) ating rândul vecin în titlurile pe 2 rânduri | reparat (interlinie) |
| M6 | 04, p = 1 | etichete roșu închis pe roșu | reparat |
| M7 | 04, p ≈ .4–.6 | stări intermediare ciudate (chel, bandă de păr peste ochi) | lăsat: e momentul tranziției, durează puțin |
| M8 | 04, 1280×720 EN | părul atinge partea de jos a titlului lung | lăsat: suprapunere ușoară, titlul e deasupra |
| M9 | 01, p = 0 | „Derulează” invizibil pe kimono crem | reparat (mutat stânga-jos) |
| M10 | 01 desktop | eticheta laterală crem peste literele crem la zoom | lăsat: eticheta e decorativă (aria-hidden) |
| M11 | 03 desktop | etichetele/liniile de cadru trec peste carduri | lăsat: cadru editorial intenționat |
| M12 | 05 | portretul depășește ușor rama de pensulă | lăsat: intenționat (rama „pictată” nu e perfectă) |

Observații (nu bug-uri): linkurile Instagram ale maeștrilor și butonul de programare duc la placeholder-e până la completarea `js/content.js`.

## Iterația 2 — verificarea corecturilor, 2026-12-08
- Capturi refăcute la 390×844 (01 p=1, 02 p=.85/1, 05) și 1280×720 RU (01 p=1, 02 p=0, 03 p=.6, 04 p=1): I1, I3, I4, I5, I6, I7, M1–M6, M9 rezolvate vizual.
- I2: `golos-cyr.woff2` e cerut în RU; toate fețele „K Sans” au status `loaded`.
- I8: cu focus pe butonul din dojo → CTA opacitate 1, noren opacitate 0. Focus în track-ul 03 → scroll-ul aduce cardul în centru.
- Consolă: 0 erori; overflow orizontal: 0.
- Lighthouse mobil: **Performance 99 · Accessibility 100 · Best Practices 100 · SEO 100**.

**Concluzie: nicio problemă blocantă sau importantă deschisă.** Minorele M7, M8, M10, M11, M12 rămân, cu motivarea din tabel.
