# KATANA — ghid de stil pentru ilustrațiile SVG

Toate ilustrațiile site-ului sunt desenate de mână, ca SVG, în acest stil. Respectă-l exact: straturile se suprapun cu `position:absolute; inset:0`, deci **aliniamentul vine doar din coordonate**.

## Reguli tehnice (obligatorii)
- Fiecare fișier începe cu `<svg xmlns="http://www.w3.org/2000/svg" viewBox="...">` (fără width/height, fără metadate, fără comentarii, fără `<style>`, fără `id`-uri care se pot ciocni între fișiere — dacă ai nevoie de `id` (clipPath), prefixează-l cu numele fișierului, ex. `s1-haori-clip`).
- Toate piesele unei scene au **același viewBox** și sunt desenate **direct în poziția finală**.
- Coordonate rotunjite la max. 1 zecimală. Fiecare fișier < 40 KB.
- Doar `path`, `circle`, `ellipse`, `rect`, `polygon`, `line`, `g`, `clipPath`, `use` intern. Fără `filter`, fără gradienți, fără `image`, fără text (`<text>`) — kanji-urile se desenează ca forme sau se lasă în seama HTML-ului (vezi fiecare scenă).
- Fundal transparent (nu pune un dreptunghi de fundal decât dacă e cerut).

## Paletă (DOAR acestea + nuanțe ±10 % luminozitate)
| nume | hex | nuanțe permise |
|---|---|---|
| shu (vermilion) | `#D7261E` | umbră `#B41F18`, lumină `#E4463E` |
| washi (crem) | `#F3EBDD` | umbră `#DCD2C1`, lumină `#FBF6EE` |
| sumi (cerneală) | `#15110E` | lumină `#2A2420`, `#3A332D` |
| hagane (oțel) | `#A9B2B7` | umbră `#8C969C`, lumină `#C9D0D3` |
| kin (auriu stins) | `#B8913A` | umbră `#97762C`, lumină `#CFAE5E` |
| piele (derivată din washi/kin) | `#E9C9A6` | umbră `#D2AD87` |

## Stil vizual
- Vector plat, editorial, „afiș japonez modern”: forme geometrice curate, curbe ample, siluete puternice. Nu clip-art, nu anime, nu chibi, nu realism.
- **Contur sumi `#15110E` de grosime constantă 10 unități** (`stroke-width="10"`, `stroke-linejoin="round"`, `stroke-linecap="round"`) pe formele principale; detaliile interioare pot fi fără contur sau cu linie de 6.
- Fără gradienți. Umbra = cel mult un al doilea ton plat (din coloana „nuanțe”).
- Fețe stilizate și sobre: ochi ca linii scurte/migdale sumi, sprâncene groase drepte, nas dintr-o singură linie, gură o linie. Calm, sigur, demn. Nu copia trăsăturile niciunui personaj existent (film, anime, joc).
- Motive permise: mon-ul KATANA (`assets/svg/mon/mon.svg`, viewBox 0 0 200 200 — îl poți include ca grup transformat, copiind path-urile), valuri seigaiha, romburi (împletitura tsuka-ito), linii de pensulă.

## Verificare
Randează-ți munca și uită-te la ea înainte să predai:
```
node tools/render-svg.mjs qa/tmp/<nume>.png 800 "#D7261E" fisier1.svg fisier2.svg ...
```
(primul argument după culoare e stratul de jos). Apoi deschide PNG-ul cu Read și corectează ce nu arată bine. Verifică suprapunerea tuturor straturilor ȘI fiecare strat separat.
