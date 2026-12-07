# KATANA Barber Club — site

Site de prezentare static: un singur `index.html`, plus fișiere CSS, JavaScript și ilustrații. Nu are bază de date, server sau abonamente. Merge pe orice găzduire de site-uri statice (Netlify, GitHub Pages etc.).

---

## 1. Cum vezi site-ul pe calculatorul tău

Deschide un terminal în folderul site-ului și rulează **o singură comandă**:

```
python -m http.server 8080
```

Apoi deschide în browser: **http://localhost:8080**

> Nu deschide `index.html` cu dublu-click (adresă `file://...`): unele efecte nu merg așa. Dacă nu ai Python, merge și `npx serve` (cu Node.js instalat).

Opțional: adaugă `?debug` la adresă (http://localhost:8080/?debug) ca să vezi progresul animațiilor fiecărei scene în colțul din dreapta-jos. Cu `?lang=ru` sau `?lang=en` deschizi direct altă limbă.

---

## 2. Unde schimbi textele, prețurile, telefonul, adresa și linkul de programare

**Totul se schimbă dintr-un singur fișier: `js/content.js`.** Îl deschizi cu orice editor de text (Notepad, VS Code).

Fișierul are trei părți:

| Parte | Ce conține |
|---|---|
| `CONFIG` | numele salonului, telefon, WhatsApp, Instagram, adresă, link Google Maps, **link de programare**, adresa site-ului, programul pe zile |
| `DATA` | serviciile (preț, durată), maeștrii (nume, ani de experiență, Instagram, poză), recenziile |
| `content` | toate textele, în trei limbi: `ro` (română), `ru` (rusă), `en` (engleză) |

### Găsește tot ce trebuie completat
Tot ce e provizoriu e marcat cu **`TODO-PROPRIETAR`**. În VS Code: `Ctrl+Shift+F` → caută `TODO-PROPRIETAR`. Placeholder-ele arată evident: `+373 XX XXX XXX`, `Str. Exemplu 1, Chișinău`, `___ MDL`, `Maestrul 1`, `20XX`.

### Reguli simple de editare
- Schimbă doar textul **dintre ghilimele**. Păstrează ghilimelele, virgulele și acoladele.
- Prețul se scrie fără monedă: `price: "250"` (moneda `MDL` se adaugă automat).
- Programul: `mon: { open: "10:00", close: "20:00" }`; zi liberă: `sun: { closed: true }`.
- Butoanele **Programează-te** duc la `bookingUrl`. Dacă îl lași gol, duc la WhatsApp (dacă ai completat `whatsapp`), altfel sună la telefon.
- Dacă schimbi un text în română, schimbă-l și în `ru` și `en`, la aceeași cheie.
- După salvare, reîncarcă pagina în browser (`Ctrl+F5`).

### Adresa site-ului (după ce îl publici)
Înlocuiește `https://example.com/` cu adresa reală în: `js/content.js` (`siteUrl`), `index.html` (rândurile `og:url`, `og:image`, `twitter:image`, `canonical`), `robots.txt` și `sitemap.xml`.

---

## 3. Cum înlocuiești portretele maeștrilor cu fotografii reale

Acum, în locul pozelor sunt siluete ilustrate (marcate în cod cu `ÎNLOCUIEȘTE CU FOTO REALĂ`).

1. Pregătește fotografiile: **format portret 4:5**, recomandat **800 × 1000 px**, în **`.webp`** sau `.jpg`, sub ~150 KB fiecare. Fundal simplu, lumină uniformă, chipul în treimea de sus.
2. Pune-le în folderul `assets/photos/` (creează-l), de ex. `assets/photos/andrei.webp`.
3. În `js/content.js`, la `DATA.masters`, schimbă `portrait: "assets/svg/s5/portrait-1.svg"` în `portrait: "assets/photos/andrei.webp"`. Schimbă și `name`, `years`, `instagram`.
4. Rama de pensulă rămâne automat peste fotografie.

Poți avea oricât de mulți maeștri: adaugă sau șterge elemente din lista `masters` (fiecare între `{ ... },`). `role` poate fi `fade`, `beard`, `classic` sau `shave` (titlurile lor sunt în `content` → `masters.roles`; poți adăuga altele acolo).

---

## 4. Cum adaugi recenzii reale

Secțiunea de recenzii **nu apare** cât timp lista e goală. Pune doar recenzii **reale**, cu acordul clientului sau copiate de pe Google (cu sursa menționată). În `js/content.js`, la `DATA.reviews`:

```js
reviews: [
  { author: "Andrei P.", text: "Cel mai curat fade pe care l-am avut.", source: "Google", rating: 5 },
  { author: "Mihai R.", text: "Punctuali și atenți la detalii.", source: "Google", rating: 5 },
],
```

---

## 5. Cum publici site-ul gratuit

### Varianta A — Netlify (cea mai simplă, drag-and-drop)
1. Intră pe https://app.netlify.com/drop și fă-ți cont (gratuit).
2. Trage **tot folderul site-ului** în pagină. (Poți lăsa deoparte `node_modules`, `tools`, `_src`, `qa` — nu sunt necesare site-ului; nu strică dacă rămân.)
3. Netlify îți dă o adresă de forma `nume-aleator.netlify.app`. Din *Site configuration → Domain management* poți pune domeniul tău.
4. La fiecare modificare: *Deploys* → trage din nou folderul.

Fișierul `_headers` din folder setează automat cache-ul pentru Netlify.

### Varianta B — GitHub Pages
1. Fă-ți cont pe https://github.com și creează un repository nou (public), de ex. `katana-site`.
2. *Add file → Upload files* → încarcă tot conținutul folderului (fără `node_modules`, `tools/.venv`, `_src`, `qa`). *Commit changes*.
3. *Settings → Pages* → la *Source* alege *Deploy from a branch*, branch `main`, folder `/ (root)` → *Save*.
4. După 1–2 minute site-ul e la `https://<utilizator>.github.io/katana-site/`.

---

## 6. Fișiere pe care NU trebuie să le atingi

| Fișier / folder | De ce |
|---|---|
| `index.html` | structura paginii (excepție: adresa site-ului din meta-tag-uri, vezi secțiunea 2) |
| `css/` | stilurile și animațiile |
| `js/` **în afară de `js/content.js`** | motorul de animație și scenele |
| `assets/svg/` | ilustrațiile; straturile sunt aliniate la pixel — o mutare strică animația |
| `assets/fonts/` | fonturile și licențele lor (licențele trebuie să rămână lângă fonturi) |
| `favicon.svg`, `assets/og/` | iconița și imaginea pentru distribuire pe rețele |

Foldere doar pentru dezvoltare (nu fac parte din site): `tools/`, `_src/`, `qa/`, `node_modules/`, `package.json`.

---

## Pentru dezvoltator
- Fără build, fără dependențe de runtime. ES modules, CSS custom properties, WebGL2 (fallback Canvas 2D).
- `npm install` instalează doar uneltele de QA (Playwright, Lighthouse).
- Capturi: `node tools/shoot.mjs qa/tmp/out 1507x900 s1:0,0.5,1 s3:0.4` · Lighthouse: `node tools/lighthouse.mjs`
- Fonturi: `bash tools/subset-fonts.sh` (cere `tools/.venv` cu fontTools + brotli).
- Imaginea OG / apple-touch-icon: `node tools/render-og.mjs` (cu serverul pornit).
- Verificarea straturilor SVG: http://localhost:8080/assets/svg/_preview.html
- Decizii: `DECISIONS.md` · Jurnal: `PROGRESS.md` · Licențe: `CREDITS.md` · QA: `qa/REPORT.md`
