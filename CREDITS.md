# Credite și licențe

## Ilustrații
Toate ilustrațiile (personaje, unelte, katana, mon-ul KATANA, noren, ușa dojo, ensō, ramele, favicon-ul, imaginea Open Graph) sunt desenate original pentru acest proiect, ca SVG, în `assets/svg/`. Nu există imagini, ilustrații, video sau texte preluate de pe internet. © KATANA.

Particulele (petale, fire de păr, scântei) sunt generate procedural în `js/particles.js`.

## Fonturi (self-hosted, subset WOFF2, în `assets/fonts/`)
Toate sunt sub **SIL Open Font License 1.1**, care permite uz comercial, self-hosting, subsetare și conversie. Textul licenței e în `assets/fonts/licenses/`.

| Font | Folosire | Sursă | Licență |
|---|---|---|---|
| Anton | titluri (latin) | https://fonts.google.com/specimen/Anton · https://github.com/googlefonts/AntonFont | OFL 1.1 (`OFL-anton.txt`) |
| Archivo (variable wdth/wght) | text, nav, etichete (latin) | https://fonts.google.com/specimen/Archivo · https://github.com/Omnibus-Type/Archivo | OFL 1.1 (`OFL-archivo.txt`) |
| Dela Gothic One | kanji/katakana (subset strict) | https://fonts.google.com/specimen/Dela+Gothic+One · https://github.com/syakuzen/DelaGothic | OFL 1.1 (`OFL-dela.txt`) |
| Oswald (instanță statică 700) | titluri în rusă (chirilic) | https://fonts.google.com/specimen/Oswald · https://github.com/googlefonts/OswaldFont | OFL 1.1 (`OFL-oswald.txt`) |
| Golos Text | text în rusă (chirilic) | https://fonts.google.com/specimen/Golos+Text · https://github.com/googlefonts/golos-text | OFL 1.1 (`OFL-golos.txt`) |

Fișierele sursă TTF au fost luate din depozitul oficial `github.com/google/fonts` (folderul `ofl/`). Subsetarea se reface cu `tools/subset-fonts.sh`.

## Cod
Tot codul (HTML, CSS, JavaScript) e scris pentru acest proiect, fără librării de runtime.
Unelte de dezvoltare (nu ajung pe site): Playwright (Apache-2.0), fontTools (MIT), Brotli (MIT).
