/* ==========================================================================
   KATANA — TOT conținutul editabil al site-ului.
   Proprietarul schimbă DOAR acest fișier: textele, prețurile, telefonul,
   adresa, programul, linkul de programare.
   Caută „TODO-PROPRIETAR” ca să găsești tot ce trebuie completat.
   ========================================================================== */

/* --- Date de business --------------------------------------------------- */
export const CONFIG = {
  businessName: "KATANA Barber Club",
  phone: "+373 XX XXX XXX",                       // TODO-PROPRIETAR: telefonul real, ex. "+373 69 123 456"
  whatsapp: "",                                   // TODO-PROPRIETAR: număr WhatsApp doar cifre, ex. "37369123456" (gol = ascuns)
  instagram: "https://www.instagram.com/",        // TODO-PROPRIETAR: linkul real de Instagram
  address: "Str. Exemplu 1, Chișinău",            // TODO-PROPRIETAR: adresa reală
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Str.+Exemplu+1+Chi%C8%99in%C4%83u", // TODO-PROPRIETAR: linkul Google Maps al salonului
  mapsEmbedUrl: "",                               // TODO-PROPRIETAR: opțional, linkul „Embed a map” din Google Maps (src-ul iframe-ului)
  bookingUrl: "",                                 // TODO-PROPRIETAR: linkul de programare online (gol = butoanele sună / deschid WhatsApp)
  siteUrl: "https://example.com/",                // TODO-PROPRIETAR: adresa finală a site-ului (pentru SEO și share)
  foundedYear: "20XX",                            // TODO-PROPRIETAR: anul înființării
  priceRange: "___ MDL",                          // TODO-PROPRIETAR: interval de preț, ex. "150–400 MDL"
  currency: "MDL",
  // Program pe zile. "closed: true" = închis în ziua respectivă.
  hours: {
    mon: { open: "10:00", close: "20:00" },       // TODO-PROPRIETAR
    tue: { open: "10:00", close: "20:00" },       // TODO-PROPRIETAR
    wed: { open: "10:00", close: "20:00" },       // TODO-PROPRIETAR
    thu: { open: "10:00", close: "20:00" },       // TODO-PROPRIETAR
    fri: { open: "10:00", close: "20:00" },       // TODO-PROPRIETAR
    sat: { open: "10:00", close: "18:00" },       // TODO-PROPRIETAR
    sun: { closed: true },                        // TODO-PROPRIETAR
  },
};

/* --- Servicii, maeștri, recenzii (comune tuturor limbilor) --------------- */
export const DATA = {
  // Ordinea de aici = ordinea cardurilor. Textele (nume, descriere) sunt mai jos, pe limbi.
  services: [
    { id: "classic", tool: "t1", price: "___", duration: 45 },  // TODO-PROPRIETAR: preț și durată
    { id: "fade",    tool: "t2", price: "___", duration: 60 },  // TODO-PROPRIETAR: preț și durată
    { id: "beard",   tool: "t3", price: "___", duration: 30 },  // TODO-PROPRIETAR: preț și durată
    { id: "shave",   tool: "t4", price: "___", duration: 45 },  // TODO-PROPRIETAR: preț și durată
    { id: "shogun",  tool: "t5", price: "___", duration: 90 },  // TODO-PROPRIETAR: preț și durată
    { id: "junior",  tool: "t6", price: "___", duration: 30 },  // TODO-PROPRIETAR: preț și durată
  ],
  // Portretele sunt ilustrații placeholder: înlocuiește-le cu fotografii reale (vezi README).
  masters: [
    { name: "Maestrul 1", role: "fade",    years: "__", instagram: "#", portrait: "assets/svg/s5/portrait-1.svg" }, // TODO-PROPRIETAR
    { name: "Maestrul 2", role: "beard",   years: "__", instagram: "#", portrait: "assets/svg/s5/portrait-2.svg" }, // TODO-PROPRIETAR
    { name: "Maestrul 3", role: "classic", years: "__", instagram: "#", portrait: "assets/svg/s5/portrait-3.svg" }, // TODO-PROPRIETAR
    { name: "Maestrul 4", role: "shave",   years: "__", instagram: "#", portrait: "assets/svg/s5/portrait-4.svg" }, // TODO-PROPRIETAR
  ],
  // Recenzii REALE, doar cu acordul clienților (sau citate de pe Google cu sursa).
  // Cât timp lista e goală, secțiunea de recenzii nu apare pe site.
  // Exemplu de element: { author: "Andrei P.", text: "…", source: "Google", rating: 5 },
  reviews: [],
};

/* --- Texte pe limbi ------------------------------------------------------ */
export const DEFAULT_LANG = "ro";
export const LANGS = ["ro", "ru", "en"];

export const content = {
  /* ============================ ROMÂNĂ ============================ */
  ro: {
    meta: {
      title: "KATANA Barber Club — frizerie în Chișinău",
      description: "KATANA Barber Club: tuns clasic, fade, barbă și ras tradițional cu prosop cald. Precizie, disciplină, stil. Programează-te online.",
    },
    skip: "Sari la conținut",
    nav: { services: "Servicii", masters: "Maeștri", contact: "Contact", book: "Programează-te", menu: "Meniu", close: "Închide", lang: "Limba" },
    hero: {
      h1: "KATANA Barber Club — frizerie",
      brandLabel: "KATANA BARBER",
      est: "EST.",
      alt: "Ilustrație: maestrul-frizer KATANA, un samurai în haori negru, cu bandă pe frunte, șorț de frizer și un foarfece-katana pe spate, ținând un brici.",
      scroll: "Derulează",
    },
    iai: {
      label: "Iai",
      title: "Tragerea sabiei",
      manifesto: ["PRECIZIE", "DISCIPLINĂ", "STIL"],
      philosophy: "Tratăm fiecare tunsoare ca pe o lovitură de sabie: un singur gest, gândit dinainte, executat fără grabă. Ascultăm, măsurăm, apoi tăiem. Pleci cu o formă care arată bine și peste două săptămâni, nu doar în oglinda salonului.",
    },
    arsenal: {
      label: "Arsenalul",
      title: "Serviciile",
      intro: "Șase unelte. Fiecare cu rostul ei.",
      minutes: "min",
      price: "Preț",
      duration: "Durată",
      endTitle: "Alege-ți arma.",
    },
    services: {
      classic: { name: "Tuns clasic", desc: "Foarfece și pieptene. O formă curată, croită pe capul tău." },
      fade:    { name: "Fade / Skin fade", desc: "Trecere fină de la piele la lungime, fără nicio linie vizibilă." },
      beard:   { name: "Barbă & contur", desc: "Formă, lungime și contur trasat cu briciul." },
      shave:   { name: "Ras tradițional cu prosop cald", desc: "Prosop fierbinte, spumă caldă, brici drept. Ritualul complet." },
      shogun:  { name: "Ritualul Shōgun", desc: "Tuns și barbă într-o singură ședință, cu prosop cald la final." },
      junior:  { name: "Ronin junior", desc: "Tuns pentru copii până la 12 ani. Cu răbdare, fără grabă." },
    },
    transform: {
      label: "Henshin",
      title: "Transformarea",
      before: "ÎNAINTE",
      after: "DUPĂ",
      lines: ["Fiecare tăietură e intenționată.", "Nimic nu se taie din reflex.", "Pleci cu forma pe care ai venit s-o cauți."],
    },
    masters: {
      label: "Shihan",
      title: "Maeștrii",
      intro: "Oamenii din spatele foarfecelor. Fiecare cu mâna lui, toți cu aceeași disciplină.",
      roles: { fade: "Maestru fade", beard: "Specialist barbă", classic: "Maestru tuns clasic", shave: "Maestru ras tradițional" },
      years: "ani de experiență",
      instagram: "Instagram",
      photoAlt: "Portret ilustrat (temporar) pentru",
      reviewsTitle: "Ce spun clienții",
    },
    dojo: {
      label: "Dojo",
      title: "Intră în dojo",
      lead: "Alege ora, vino la timp. Restul e treaba noastră.",
      book: "Programează-te",
      call: "Sună",
      hoursTitle: "Program",
      addressTitle: "Adresa",
      contactTitle: "Contact",
      whatsapp: "WhatsApp",
      instagram: "Instagram",
      maps: "Deschide în Google Maps",
      showMap: "Arată harta",
      mapNote: "Harta se încarcă de la Google doar după ce apeși.",
      closed: "Închis",
      days: { mon: "Luni", tue: "Marți", wed: "Miercuri", thu: "Joi", fri: "Vineri", sat: "Sâmbătă", sun: "Duminică" },
    },
    footer: { art: "Toate ilustrațiile © KATANA", top: "Sus" },
  },

  /* ============================ РУССКИЙ ============================ */
  ru: {
    meta: {
      title: "KATANA Barber Club — барбершоп в Кишинёве",
      description: "KATANA Barber Club: классическая стрижка, фейд, борода и традиционное бритьё с горячим полотенцем. Точность, дисциплина, стиль. Запишитесь онлайн.",
    },
    skip: "Перейти к содержимому",
    nav: { services: "Услуги", masters: "Мастера", contact: "Контакты", book: "Записаться", menu: "Меню", close: "Закрыть", lang: "Язык" },
    hero: {
      h1: "KATANA Barber Club — барбершоп",
      brandLabel: "KATANA BARBER",
      est: "EST.",
      alt: "Иллюстрация: мастер-барбер KATANA, самурай в чёрном хаори, с повязкой на лбу, фартуком барбера и ножницами-катаной за спиной, с бритвой в руке.",
      scroll: "Листайте",
    },
    iai: {
      label: "Иай",
      title: "Обнажение меча",
      manifesto: ["ТОЧНОСТЬ", "ДИСЦИПЛИНА", "СТИЛЬ"],
      philosophy: "Каждую стрижку мы делаем как удар мечом: один жест, продуманный заранее и выполненный без спешки. Слушаем, измеряем, потом режем. Форма держится и через две недели, а не только в зеркале салона.",
    },
    arsenal: {
      label: "Арсенал",
      title: "Услуги",
      intro: "Шесть инструментов. У каждого своё назначение.",
      minutes: "мин",
      price: "Цена",
      duration: "Время",
      endTitle: "Выберите оружие.",
    },
    services: {
      classic: { name: "Классическая стрижка", desc: "Ножницы и расчёска. Чистая форма, сделанная под вас." },
      fade:    { name: "Фейд / Скин фейд", desc: "Плавный переход от кожи к длине без видимых линий." },
      beard:   { name: "Борода и контур", desc: "Форма, длина и контур, выведенный бритвой." },
      shave:   { name: "Традиционное бритьё с горячим полотенцем", desc: "Горячее полотенце, тёплая пена, опасная бритва. Полный ритуал." },
      shogun:  { name: "Ритуал Сёгуна", desc: "Стрижка и борода за один визит, с горячим полотенцем в конце." },
      junior:  { name: "Ронин-junior", desc: "Детская стрижка до 12 лет. Спокойно и без спешки." },
    },
    transform: {
      label: "Хэнсин",
      title: "Преображение",
      before: "ДО",
      after: "ПОСЛЕ",
      lines: ["Каждый срез намерен.", "Ничего не режется по привычке.", "Вы уходите с той формой, за которой пришли."],
    },
    masters: {
      label: "Сихан",
      title: "Мастера",
      intro: "Люди за ножницами. У каждого своя рука, у всех одна дисциплина.",
      roles: { fade: "Мастер фейда", beard: "Специалист по бороде", classic: "Мастер классической стрижки", shave: "Мастер традиционного бритья" },
      years: "лет опыта",
      instagram: "Instagram",
      photoAlt: "Временный иллюстрированный портрет:",
      reviewsTitle: "Что говорят клиенты",
    },
    dojo: {
      label: "Додзё",
      title: "Войдите в додзё",
      lead: "Выберите время и приходите вовремя. Остальное — наша работа.",
      book: "Записаться",
      call: "Позвонить",
      hoursTitle: "Часы работы",
      addressTitle: "Адрес",
      contactTitle: "Контакты",
      whatsapp: "WhatsApp",
      instagram: "Instagram",
      maps: "Открыть в Google Maps",
      showMap: "Показать карту",
      mapNote: "Карта загружается из Google только после нажатия.",
      closed: "Выходной",
      days: { mon: "Понедельник", tue: "Вторник", wed: "Среда", thu: "Четверг", fri: "Пятница", sat: "Суббота", sun: "Воскресенье" },
    },
    footer: { art: "Все иллюстрации © KATANA", top: "Наверх" },
  },

  /* ============================ ENGLISH ============================ */
  en: {
    meta: {
      title: "KATANA Barber Club — barbershop in Chișinău",
      description: "KATANA Barber Club: classic cuts, fades, beard work and traditional hot-towel shaves. Precision, discipline, style. Book online.",
    },
    skip: "Skip to content",
    nav: { services: "Services", masters: "Masters", contact: "Contact", book: "Book now", menu: "Menu", close: "Close", lang: "Language" },
    hero: {
      h1: "KATANA Barber Club — barbershop",
      brandLabel: "KATANA BARBER",
      est: "EST.",
      alt: "Illustration: the KATANA master barber, a samurai in a black haori with a headband, barber's apron and a katana-scissor on his back, holding a straight razor.",
      scroll: "Scroll",
    },
    iai: {
      label: "Iai",
      title: "Drawing the sword",
      manifesto: ["PRECISION", "DISCIPLINE", "STYLE"],
      philosophy: "We treat every haircut like a sword stroke: one movement, planned ahead, executed without rush. We listen, we measure, then we cut. You leave with a shape that still looks right two weeks later, not just in the salon mirror.",
    },
    arsenal: {
      label: "Arsenal",
      title: "Services",
      intro: "Six tools. Each with its purpose.",
      minutes: "min",
      price: "Price",
      duration: "Time",
      endTitle: "Choose your weapon.",
    },
    services: {
      classic: { name: "Classic cut", desc: "Scissors and comb. A clean shape, cut for your head." },
      fade:    { name: "Fade / Skin fade", desc: "A seamless blend from skin to length, no visible lines." },
      beard:   { name: "Beard & line-up", desc: "Shape, length and an edge drawn with the razor." },
      shave:   { name: "Traditional hot-towel shave", desc: "Hot towel, warm lather, straight razor. The full ritual." },
      shogun:  { name: "The Shōgun Ritual", desc: "Haircut and beard in one sitting, finished with a hot towel." },
      junior:  { name: "Ronin junior", desc: "Kids' cut up to age 12. Patient, never rushed." },
    },
    transform: {
      label: "Henshin",
      title: "The transformation",
      before: "BEFORE",
      after: "AFTER",
      lines: ["Every cut is intentional.", "Nothing is cut out of habit.", "You leave with the shape you came for."],
    },
    masters: {
      label: "Shihan",
      title: "The masters",
      intro: "The people behind the scissors. Each with his own hand, all with the same discipline.",
      roles: { fade: "Fade master", beard: "Beard specialist", classic: "Classic cut master", shave: "Traditional shave master" },
      years: "years of experience",
      instagram: "Instagram",
      photoAlt: "Temporary illustrated portrait for",
      reviewsTitle: "What clients say",
    },
    dojo: {
      label: "Dojo",
      title: "Enter the dojo",
      lead: "Pick a time, arrive on time. The rest is on us.",
      book: "Book now",
      call: "Call",
      hoursTitle: "Hours",
      addressTitle: "Address",
      contactTitle: "Contact",
      whatsapp: "WhatsApp",
      instagram: "Instagram",
      maps: "Open in Google Maps",
      showMap: "Show map",
      mapNote: "The map loads from Google only after you click.",
      closed: "Closed",
      days: { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday" },
    },
    footer: { art: "All illustrations © KATANA", top: "Top" },
  },
};
