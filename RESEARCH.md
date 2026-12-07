# RESEARCH — KATANA Barbershop

Research făcut pe 2026-12-08 pentru site-ul static KATANA: scroll-telling 2.5D, ilustrație vectorială plată în straturi, petale procedurale și tăieturi de sabie între secțiuni.
Regulă generală: din referințe luăm **idei** (ritm, compoziție, tipografie, tranziții). **Nu copiem** cod, texte, imagini, ilustrații sau palete identice.

---

## 1. Referințe

| # | Nume | URL | Ce observăm ca IDEE | Ce NU preluăm |
|---|---|---|---|---|
| 1 | **My Little Storybook**: Lusion, Awwwards Site of the Day, 24.11.2021 | https://www.awwwards.com/sites/my-little-storybook · live: https://exp-my-little-storybook.lusion.co/ | O poveste ilustrată inspirată de anime, cu paletă redusă la 2 culori (albastru și alb). Narațiunea e împărțită în „capitole” scurte, iar ritmul e dat de scroll. Paleta restrânsă ține tot site-ul unitar, ca la noi negru, washi și roșu de sigiliu. | WebGL/Three.js, sunetul și asset-urile 3D: noi rămânem la SVG plat cu WebGL doar pentru petale. Juriul a dat note mici la accesibilitate (6.4) și semantică (6.2), deci nu le luăm ca model la capitolele astea. |
| 2 | **Treasures of Japan**: Max Mara × Mirror, element „Opening” pe Awwwards | https://www.awwwards.com/inspiration/opening-max-mara-treasures-of-japan · live: https://treasuresofjapan.weekendmaxmara.com/en | Deschidere ceremonioasă, cu un intro care „dezvăluie” scena treptat. Bun reper pentru momentul în care sabia iese din teacă în hero. | Imaginile foto și 3D ale brandului și stack-ul WebGL + Theatre.js. Nu imităm brandingul Max Mara. |
| 3 | **PERFECT DAYS**: site oficial al filmului, mount inc., element „Hirayama's collection” | https://www.awwwards.com/inspiration/hirayama-s-collection-perfect-days-official-site · live: https://www.perfectdays-movie.jp/collection/ | Ritm japonez liniștit: mult spațiu gol, „carte” care se răsfoiește la scroll și text care apare odată cu derularea. Un contrapunct calm la scenele de acțiune, potrivit pentru secțiunea despre ritualul bărbieritului. | Fotografiile din film, textele și tipografia lor japoneză. |
| 4 | **Hagis Barbershop**: Awwwards Site of the Day, 18.08.2021 (7.68) | https://www.awwwards.com/sites/hagisbarbershop · live: http://hagisbarbershop.de/ | Frizerie premiată, condusă de tipografie: layout-uri fullscreen, paletă aproape monocromă (#000 și #404040), tranziții sobre. Arată că o frizerie poate arăta premium fără decor încărcat. | Fotografiile interiorului, copy-ul („timeless interior design…”) și structura exactă a paginilor. |
| 5 | **CRISP Barbershop**: Casa Media, Awwwards Honorable Mention, 11.08.2026 | https://www.awwwards.com/sites/crisp-barbershop · live: https://www.crispmtl.com/ | Frizerie recentă cu ton fashion, alb-negru cald (#000 și #F3EFED) și animație de intro pe home. Bun reper pentru secțiunea de servicii și prețuri și pentru CTA-ul de programare. | Webflow și GSAP (noi folosim JS vanilla, fără dependențe), fotografiile și interacțiunile de mouse. |
| 6 | **Firewatch**: site-ul jocului (Campo Santo, ilustrații Olly Moss) | https://www.firewatchgame.com/ | Referința clasică pentru **parallax din straturi plate**: un peisaj vectorial cu 6–8 plane de adâncime care se mișcă la viteze diferite. E exact principiul „2.5D din straturi suprapuse perfect”, cu paletă în degradeuri de apus. | Ilustrația lui Olly Moss, paleta exactă și orice asset. Noi lucrăm cu planuri nipone (munte, pin, tori, ceață) desenate de la zero. |
| 7 | **Ikko Tanaka, „Nihon Buyo”** (1981): afiș în colecția MoMA | https://www.moma.org/collection/works/7848 (și la V&A: https://collections.vam.ac.uk/item/O1161237/nihon-buyo-poster-tanaka-ikko/) | Reper pentru **afișul japonez modern**: forme geometrice plate, culori pline, grilă rigidă și tipografie mică pe mult spațiu gol. E grafica după care desenăm samuraiul: chip construit din forme simple, fără contur. | Compoziția afișului (chipul geometric al gheișei) și orice reproducere. Lucrarea e sub drepturi de autor. |
| 8 | **Katsushika Hokusai, „Marele val de lângă Kanagawa”** (ukiyo-e, c. 1830–32), The Met | https://www.metmuseum.org/art/collection/search/45434 | Ukiyo-e: contur ca element de design, planuri suprapuse (val în prim-plan, Fuji mic în fundal) și o paletă limitată (albastru de Prusia, bej). Ne ajută la **cadrul de adâncime** al scenei cu valul și sabia și la „camera” care face zoom între planuri. | Reproducerea operei, chiar dacă e în domeniul public: compunem propriile valuri. Pagina Met a răspuns 429, deci statutul Open Access nu l-am reverificat acum. |
| 9 | **Mon (emblemă japoneză)**: Wikipedia | https://en.wikipedia.org/wiki/Mon_(emblem) | Mon-urile sunt simboluri circulare de familie, cu simetrie radială și construcție geometrică simplă (cerc, floare, frunze, săbii încrucișate). Model bun pentru **logo-ul KATANA**, sigiliul roșu și separatoarele de secțiune. | Mon-uri existente (ale clanurilor, crizantema imperială etc.). Desenăm un mon original, de ex. două lame încrucișate într-un cerc. |
| 10 | **„Typography in Japanese posters”**: articol pe Awwwards | https://www.awwwards.com/inspiration/typography-in-japanese-posters | Tipografie japoneză pe afișe: amestec de text vertical și orizontal, caractere gigantice tăiate de marginea paginii și contrast de scară. Idee pentru titlurile de secțiune (un kanji uriaș în fundal, titlul latin mic deasupra). | Exemplele de afișe din articol. |
| 11 | **Don Barber & Groom**: Awwwards Honorable Mention, 15.03.2021 | https://www.awwwards.com/sites/don-barber-groom | Poziționarea „affordable luxury”: cum se structurează serviciile, echipa și programarea pe un site de frizerie. | Tot conținutul și stilul vizual. Ne interesează doar structura informației. |

> Observație: n-am găsit un Site of the Day care să bifeze toate trei criteriile (japonez + ilustrație plată + scroll-telling). Combinația e un spațiu liber, așa că avem șanse de diferențiere.

---

## 2. Tehnic

| Subiect | Link | Pe scurt |
|---|---|---|
| `position: sticky` | https://developer.mozilla.org/en-US/docs/Web/CSS/position#sticky_positioning · spec: https://drafts.csswg.org/css-position-3/#stickypos-insets | Baza scenelor „pinned”: o secțiune foarte înaltă (de ex. `300svh`) cu un copil `sticky; top:0; height:100svh`. Progresul = cât s-a derulat din părinte. Nu merge dacă un strămoș are `overflow: hidden/auto`; folosește `overflow: clip`. |
| `IntersectionObserver` | https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API · spec: https://w3c.github.io/IntersectionObserver/ | Pornește și oprește animațiile sau bucla WebGL doar când scena e vizibilă. Nu dă progres continuu, pentru asta citim `getBoundingClientRect()` într-un `requestAnimationFrame`. |
| `prefers-reduced-motion` | https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion | Cu `reduce`: fără petale, fără zoom de cameră, iar scenele apar direct în starea finală. În JS se citește cu `matchMedia('(prefers-reduced-motion: reduce)')`, cu listener pe `change`. |
| `clip-path` | https://developer.mozilla.org/en-US/docs/Web/CSS/clip-path | Pentru **tăieturile de sabie**: `polygon()` diagonal animat între secțiuni, care desparte o secțiune în două jumătăți decalate. Se interpolează doar între poligoane cu același număr de puncte. |
| Web Animations API | https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API | `el.animate(keyframes, {duration, fill})` și apoi **`anim.currentTime = progres * durată`** cu animația pe pauză. Așa obții un scrub legat de scroll fără bibliotecă. Alternativă CSS nativă: `animation-timeline: view()`/`scroll()` (https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline), dar suportul e incomplet (Firefox), deci doar ca progressive enhancement. |
| WebGL2 instanced drawing | https://developer.mozilla.org/en-US/docs/Web/API/WebGL2RenderingContext/drawArraysInstanced · https://developer.mozilla.org/en-US/docs/Web/API/WebGL2RenderingContext/vertexAttribDivisor | `drawArraysInstanced(mode, first, count, instanceCount)` desenează o singură petală de N ori într-un singur draw call. Atributele per petală (poziție, rotație, fază) vin cu `vertexAttribDivisor(loc, 1)`. Baseline „widely available” din 09.2021. Fallback: Canvas 2D sau fără petale. |
| Unități `svh` / `lvh` / `dvh` | https://developer.mozilla.org/en-US/docs/Web/CSS/length#relative_length_units_based_on_viewport | `100svh` = viewportul cel mai mic (cu bara de adrese vizibilă pe mobil). Stabil, deci nu sare la scroll, și potrivit pentru scenele sticky. Fallback: `height:100vh; height:100svh;`. |
| SVG `textLength` / `lengthAdjust` | https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/textLength · https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/lengthAdjust | Pe `<text>`, `<tspan>` și `<textPath>`. Forțează textul să umple exact o lățime: `spacing` (implicit) schimbă doar spațierea, `spacingAndGlyphs` întinde și glifele. Util pentru „KATANA” pe toată lățimea, independent de font. |
| `font-display` | https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face/font-display | `swap` pentru textul de conținut. Pentru fontul de display din hero: `swap` + `<link rel="preload" as="font" type="font/woff2" crossorigin>`, sau `optional` dacă vrem CLS zero. Fallback cu metrici ajustate prin `size-adjust`/`ascent-override`. |

---

## 3. Fonturi și licențe

Toate cele cinci sunt **SIL Open Font License 1.1**: uz comercial permis, includere și self-hosting pe site permise, vânzare separată a fontului interzisă. Licența: https://openfontlicense.org/open-font-license-official-text/

Verificare făcută: câmpul `license: "OFL"` și `subsets` din `METADATA.pb` din repo-ul oficial `google/fonts`. Specimenul Google Fonts se încarcă din JS și nu a putut fi citit automat. Acoperirea a fost confirmată și **local**, pe TTF-urile din `_src/fonts/`, cu fontTools (cmap).

| Font | Google Fonts / repo | Subseturi GF | Verificare locală (`_src/fonts`) | Rol propus |
|---|---|---|---|---|
| **Anton** | https://fonts.google.com/specimen/Anton · https://github.com/google/fonts/tree/main/ofl/anton · upstream https://github.com/googlefonts/AntonFont | latin, latin-ext, vietnamese | ș ț ă â î ✔, **chirilic ✘**, japonez ✘; 171 KB TTF | Display condensat latin (titluri) |
| **Archivo** (variabil `wght` 100–900, `wdth` 62–125) | https://fonts.google.com/specimen/Archivo · https://github.com/google/fonts/tree/main/ofl/archivo · upstream https://github.com/Omnibus-Type/Archivo | latin, latin-ext, vietnamese | ș ț ✔, **chirilic ✘**, japonez ✘; 659 KB TTF (variabil) | Text de corp și UI |
| **Dela Gothic One** | https://fonts.google.com/specimen/Dela+Gothic+One · https://github.com/google/fonts/tree/main/ofl/delagothicone · upstream https://github.com/syakuzen/DelaGothic | cyrillic, greek, **japanese**, latin, latin-ext, vietnamese | ș ț ✔, chirilic ✔ (96), kana ✔ (183), kanji ✔ (~7.650); **2,5 MB TTF** | Singurul font cu **japonez**: kanji decorative (刀, 侍 etc.) |
| **Oswald** (variabil `wght`) | https://fonts.google.com/specimen/Oswald · https://github.com/google/fonts/tree/main/ofl/oswald · upstream https://github.com/googlefonts/OswaldFont | cyrillic, cyrillic-ext, latin, latin-ext, vietnamese | ș ț ✔, chirilic ✔ (222); 172 KB TTF | Alternativă condensată cu chirilic, etichete |
| **Golos Text** (variabil `wght`) | https://fonts.google.com/specimen/Golos+Text · https://github.com/google/fonts/tree/main/ofl/golostext · upstream https://github.com/googlefonts/golos-text | cyrillic, cyrillic-ext, latin, latin-ext | ș ț (virgulă dedesubt, forma corectă) ✔, chirilic ✔ (170). Îi lipsește cel puțin o formă cu sedilă (Ş/ş/ţ), irelevant dacă textul folosește ș/ț corecte; 180 KB TTF | Text de corp dacă e nevoie de chirilic |

**Probleme și atenționări de licență**
- **Nicio problemă de licență.** Fișierele `OFL-*.txt` locale declară OFL 1.1, iar liniile de copyright **nu** declară „Reserved Font Name”. Subsetarea sau conversia în WOFF2 (care, tehnic, produce o „Modified Version”) poate păstra numele familiei.
- Condiții de respectat: textul OFL trebuie distribuit lângă fonturi (de ex. `fonts/OFL-*.txt` publicate cu site-ul), iar fonturile nu se vând separat.
- **Practic, nu juridic:** Dela Gothic One are 2,5 MB și **trebuie subsetat** la glifele folosite efectiv (câteva kanji + latin), de exemplu cu `pyftsubset` (fontTools e deja în `tools/.venv`) → WOFF2 de câțiva KB. Anton și Archivo nu au chirilic: dacă apare vreodată o versiune în rusă sau ucraineană, titlurile trec pe Oswald și corpul pe Golos Text.
- Diacriticele românești: folosiți **ș ț** (U+0219/U+021B, cu virgulă), nu ş ţ cu sedilă. Toate cele cinci fonturi au formele cu virgulă.

---

## 4. Schema.org — `HairSalon`

- Tip: https://schema.org/HairSalon (`Thing > Organization/Place > LocalBusiness > HealthAndBeautyBusiness > HairSalon`)
- Ghid Google (LocalBusiness): https://developers.google.com/search/docs/appearance/structured-data/local-business. Validare: https://search.google.com/test/rich-results și https://validator.schema.org/

| Câmp | Moștenit din | Note |
|---|---|---|
| `name` | Thing | **Obligatoriu** pentru Google |
| `address` (`PostalAddress`: `streetAddress`, `addressLocality`, `postalCode`, `addressRegion`, `addressCountry: "RO"`) | Organization/Place | **Obligatoriu** pentru Google, cu cât mai multe sub-câmpuri |
| `telephone` | Organization/Place | Recomandat. Format cu prefix de țară, de ex. `+40 7xx xxx xxx` |
| `openingHoursSpecification` (`dayOfWeek`, `opens`, `closes`; opțional `validFrom`/`validThrough` pentru sărbători) | Place | Recomandat. Ore în format `HH:MM` |
| `priceRange` | LocalBusiness | Recomandat. **Sub 100 de caractere**, ca interval („50–150 RON”) sau ca simboluri („$$”) |
| `sameAs` | Thing | Linkuri către Instagram, Facebook, Google Maps și TikTok ale salonului |
| `image` | Thing | URL absolut, ideal mai multe rapoarte (16:9, 4:3, 1:1). Poate fi un PNG/JPG exportat din ilustrația hero (nu SVG) |
| `url` | Thing | URL-ul complet, canonic, al site-ului |
| Utile în plus | — | `geo` (`GeoCoordinates`, minim 5 zecimale), `logo`, `hasMap`, `areaServed`, `makesOffer`/`hasOfferCatalog` pentru lista de servicii |

Implementare: un singur `<script type="application/ld+json">` în `<head>`. Datele trebuie să coincidă cu cele vizibile pe pagină.

---

## 5. Note

**Performanță / Lighthouse**
- **LCP la hero SVG:** după web.dev (https://web.dev/articles/lcp), un `<svg>` inline **nu e candidat LCP**. Candidați sunt `<img>` (inclusiv `<img src="x.svg">`), `<image>` din SVG, imaginile `background-image: url()` și blocurile de text. În Chromium, elementele cu `opacity: 0` sunt excluse. Consecințe:
  - Dacă hero-ul pornește din opacitate 0 (armura „se construiește”), LCP-ul devine titlul text sau alt element. Titlul H1 trebuie să fie vizibil **de la primul frame**, fără fade-in din 0 (eventual de la 0.01 sau cu transform).
  - Ilustrația hero rămâne **SVG inline** (zero request-uri, fără blocaj la LCP). Nu o încărcăm ca `<img>` lazy.
  - Pragul „bun” de LCP e ≤ 2,5 s la p75, „slab” e > 4 s.
- **Fonturi:** preload doar pentru fontul de display din hero (WOFF2, subsetat). Restul se încarcă cu `font-display: swap`. Self-hosting fără Google Fonts CDN înseamnă o conexiune în minus și nicio problemă GDPR cu IP-urile vizitatorilor.
- **Greutatea paginii (țintă orientativă):** sub ~500 KB transferat la prima încărcare (HTML + CSS + JS + SVG + fonturi WOFF2 subsetate) și sub 1 MB în total. Auditul Lighthouse `total-byte-weight` penalizează payload-urile mari, iar pe mobil 3G/4G fiecare 100 KB contează. SVG-urile se curăță cu SVGO, iar serverul le trimite cu gzip/brotli (Netlify și GitHub Pages fac asta automat).
- **Animație:** animăm doar `transform`, `opacity` și `clip-path`. Fără `top`/`left`/`width` animate. Ascultătorul de scroll trebuie să fie `passive` și să scrie stilurile într-un singur `requestAnimationFrame` pe frame. Bucla WebGL a petalelor se oprește (IntersectionObserver + `visibilitychange`) când nu e vizibilă.
- **CLS:** scenele sticky au înălțime fixă în `svh`, iar fonturile au fallback cu metrici ajustate.

**Accesibilitate**
- Ilustrațiile decorative primesc `aria-hidden="true"`, iar canvas-ul petalelor `role="presentation"`. Tot conținutul important e text real în DOM, nu desenat în SVG sau canvas.
- `prefers-reduced-motion` e tratat ca cerință de bază, nu ca extra (vezi secțiunea 2).

**Despre research (transparență)**
- Nicio pagină vizitată nu a conținut instrucțiuni adresate agentului sau încercări de prompt injection.
- `metmuseum.org` a răspuns cu **HTTP 429** (rate limit). N-am mai reîncercat, iar datele pentru Hokusai sunt din cunoștințe generale.
- Paginile de specimen Google Fonts se randează din JS, așa că licențele și subseturile au fost confirmate din `METADATA.pb` din `github.com/google/fonts` și din fișierele OFL locale.
- Datele despre premii (SOTD, Honorable Mention, studiouri, culori) sunt preluate din paginile Awwwards citite pe 2026-12-08. Firewatch e o referință cunoscută, dar pagina nu a fost redeschisă în această sesiune.
