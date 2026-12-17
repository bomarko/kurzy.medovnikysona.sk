// HTML templates. Plain template literals, no framework.
// Every value coming from content files goes through esc() or attr().

export const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
export const attr = esc;

const join = (arr, fn) => arr.map(fn).join('\n');

/** Escaped text with **bold** and [link](url). Used for the legal texts. */
export function rich(s) {
  return esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');
}

/** "Soňa Višňovská - SOVI ART, Malý Čepčín 89, 038 45 Malý Čepčín, IČO 54267226, DIČ 1046418582" */
export function sellerLine(seller = {}) {
  return [seller.tradeName, seller.address, seller.ico && `IČO ${seller.ico}`, seller.dic && `DIČ ${seller.dic}`].filter(Boolean).join(', ');
}

// ---------------------------------------------------------------------------
// Responsive image
// ---------------------------------------------------------------------------
/**
 * img: { url: folder URL, variants: [{file,width,height}] }
 * opts: alt, sizes, eager, className
 */
export function picture(img, { alt, sizes = '100vw', eager = false, className = '' }) {
  const v = img.variants;
  const largest = v[v.length - 1];
  const src = v.find((x) => x.width >= 800) || largest;
  const srcset = v.map((x) => `${img.url}${x.file} ${x.width}w`).join(', ');
  return `<img src="${img.url}${src.file}" srcset="${srcset}" sizes="${attr(sizes)}" width="${largest.width}" height="${largest.height}" alt="${attr(alt)}"${className ? ` class="${className}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

function heading({ overline, title }, { level = 2, id = '', light = false } = {}) {
  return `<header class="section-head${light ? ' section-head--light' : ''}">
  ${overline ? `<p class="overline">${esc(overline)}</p>` : ''}
  <h${level}${id ? ` id="${id}"` : ''}>${esc(title)}</h${level}>
</header>`;
}

function priceHtml(course, className = 'price') {
  return `<p class="${className}">${
    course.priceBefore ? `<s aria-label="Pôvodná cena ${attr(course.priceBefore)}">${esc(course.priceBefore)}</s> ` : ''
  }<span>${esc(course.price)}</span></p>`;
}

function buyNote(course) {
  return course.buyNote ? `<p class="buy-note">${esc(course.buyNote)}</p>` : '';
}

function buyButton(course, { light = false, label = 'Kúpiť kurz', className = '' } = {}) {
  return `<a class="btn${light ? ' btn--light' : ''}${className ? ` ${className}` : ''}" href="${attr(course.checkoutUrl)}" rel="noopener" data-buy>${esc(label)}</a>`;
}

// ---------------------------------------------------------------------------
// Layout
// ---------------------------------------------------------------------------
export function layout({ site, config, assets, page, body, bodyClass = '', jsonLd = [] }) {
  const s = config.site;
  const url = s.baseUrl + page.path;
  return `<!doctype html>
<html lang="sk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${attr(page.description)}">
<link rel="canonical" href="${attr(url)}">
<meta name="theme-color" content="#242424">

<meta property="og:type" content="${page.ogType || 'website'}">
<meta property="og:locale" content="sk_SK">
<meta property="og:site_name" content="${attr(site.siteName)}">
<meta property="og:title" content="${attr(page.ogTitle || page.title)}">
<meta property="og:description" content="${attr(page.description)}">
<meta property="og:url" content="${attr(url)}">
<meta property="og:image" content="${attr(s.baseUrl + page.ogImage.path)}">
<meta property="og:image:width" content="${page.ogImage.width}">
<meta property="og:image:height" content="${page.ogImage.height}">
<meta property="og:image:alt" content="${attr(page.ogImage.alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${attr(page.ogTitle || page.title)}">
<meta name="twitter:description" content="${attr(page.description)}">
<meta name="twitter:image" content="${attr(s.baseUrl + page.ogImage.path)}">

<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">

<link rel="preload" href="/fonts/montserrat-normal-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/raleway-normal-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${assets.css}">
<script>document.documentElement.classList.add('js')</script>
<script src="${assets.js}" defer></script>
${join(jsonLd, (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`)}
</head>
<body class="${bodyClass}">
<a class="skip-link" href="#obsah">Preskočiť na obsah</a>
${header({ site, config, path: page.path })}
<main id="obsah">
${body}
</main>
${footer({ site, config })}
</body>
</html>
`;
}

// Same menu as medovnikysona.sk. Everything except "Online kurzy" points to the main site.
// "Kurzy" is a disclosure button (works with mouse, keyboard and touch, see src/main.js).
function header({ site, config, path = '/' }) {
  const main = config.site.mainSiteUrl;
  const here = path === '/' ? ' aria-current="page"' : '';
  return `<header class="site-header">
  <div class="container site-header__inner">
    <a class="logo" href="${attr(main)}" aria-label="${attr(site.siteName)}: hlavná stránka medovnikysona.sk">
      <img src="/img/logo-dark.png" width="240" height="211" alt="${attr(site.siteName)}">
    </a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="hlavne-menu">
      <span class="nav-toggle__bars" aria-hidden="true"></span><span class="nav-toggle__text">Menu</span>
    </button>
    <nav class="nav" id="hlavne-menu" aria-label="Hlavná navigácia">
      <ul class="nav__list">
        <li><a href="${attr(main)}/novinky/">Novinky</a></li>
        <li><a href="${attr(main)}/galeria/">Galéria</a></li>
        <li><a href="${attr(main)}/cennik/">Cenník</a></li>
        <li class="nav__drop is-current">
          <button class="nav__parent" type="button" aria-expanded="false" aria-controls="menu-kurzy">Kurzy</button>
          <ul class="nav__sub" id="menu-kurzy">
            <li><a href="${attr(main)}/kurzy/">Osobné kurzy</a></li>
            <li><a class="is-current" href="${attr(config.site.baseUrl)}/"${here}>Online kurzy</a></li>
          </ul>
        </li>
        <li><a href="${attr(main)}/kontakt/">Kontakt</a></li>
      </ul>
    </nav>
  </div>
</header>`;
}

function footer({ site, config }) {
  const s = config.site;
  const seller = sellerLine(config.seller);
  const f = site.footer;
  const year = new Date().getFullYear();
  return `<footer class="site-footer">
  <div class="container site-footer__inner">
    <div class="site-footer__brand">
      <img src="/img/logo-dark.png" width="240" height="211" alt="${attr(site.siteName)}" loading="lazy">
      <p>${esc(f.tagline)}</p>
    </div>
    <div class="site-footer__col">
      <p class="site-footer__label">Kontakt</p>
      <ul>
        <li><a href="mailto:${attr(s.email)}">${esc(s.email)}</a></li>
        <li><a href="${attr(s.mainSiteUrl)}">${esc(s.mainSiteUrl.replace(/^https?:\/\//, ''))}</a></li>
      </ul>
    </div>
    <div class="site-footer__col">
      <p class="site-footer__label">Sledujte ma</p>
      <ul>
        <li><a href="${attr(s.instagramUrl)}" rel="noopener">Instagram</a></li>
        <li><a href="${attr(s.facebookUrl)}" rel="noopener">Facebook</a></li>
      </ul>
    </div>
    <div class="site-footer__col">
      <p class="site-footer__label">Dokumenty</p>
      <ul>
        <li><a href="${attr(s.termsUrl)}" rel="noopener">${esc(f.termsText)}</a></li>
        <li><a href="${attr(s.privacyUrl)}" rel="noopener">${esc(f.privacyText)}</a></li>
        <li><a href="${attr(s.withdrawalFormUrl)}">${esc(f.withdrawalFormText)}</a></li>
        <li><a href="${attr(s.withdrawalOnlineUrl)}">${esc(f.withdrawalOnlineText)}</a></li>
      </ul>
    </div>
  </div>
  <div class="container site-footer__bottom">
    <p>© ${year} <a href="${attr(s.mainSiteUrl)}">${esc(f.mainSiteText)}</a>, Soňa Višňovská</p>
    ${seller ? `<p class="site-footer__legal">${esc(seller)}</p>` : ''}
    ${f.copyrightNotice ? `<p class="site-footer__legal">${esc(f.copyrightNotice)}</p>` : ''}
  </div>
</footer>`;
}

// ---------------------------------------------------------------------------
// Homepage
// ---------------------------------------------------------------------------
export function homePage({ site, config, courses, images }) {
  const h = site.hero;
  const a = site.about;
  return `
<section class="hero hero--home">
  ${picture(images.hero, { alt: h.imageAlt, eager: true, className: 'hero__img' })}
  <div class="hero__content container">
    <p class="overline overline--light">${esc(h.overline)}</p>
    <h1>${esc(h.title).replace(/\n/g, "<br>")}</h1>
    <p class="hero__text">${esc(h.text)}</p>
    <a class="btn btn--light" href="#kurzy">${esc(h.button)}</a>
  </div>
</section>

<section class="benefits" aria-label="Prečo online kurz">
  <ul class="container benefits__list">
    ${join(site.benefits, (b) => `<li><strong>${esc(b.title)}</strong><span>${esc(b.text)}</span></li>`)}
  </ul>
</section>

<section class="section" id="kurzy" aria-labelledby="kurzy-title">
  <div class="container">
    ${heading(site.courses, { id: 'kurzy-title' })}
    <ul class="course-grid">
      ${join(courses, (c) => courseCard(c))}
    </ul>
  </div>
</section>

<section class="section section--cream" id="o-mne" aria-labelledby="o-mne-title">
  <div class="container about">
    <div class="about__img">
      ${picture(images.about, { alt: a.imageAlt, sizes: '(min-width: 900px) 420px, 100vw' })}
    </div>
    <div class="about__text">
      ${heading(a, { id: 'o-mne-title' })}
      ${join(a.paragraphs, (p) => `<p>${esc(p)}</p>`)}
      <blockquote class="quote"><p>${esc(a.quote)}</p><footer>Soňa</footer></blockquote>
      <p><a class="link-arrow" href="${attr(config.site.mainSiteUrl)}">${esc(a.linkText)}</a></p>
    </div>
  </div>
</section>`;
}

function courseCard(c) {
  return `<li class="card">
  <a class="card__img" href="${c.path}" tabindex="-1" aria-hidden="true">
    ${picture(c.img.card, { alt: '', sizes: '(min-width: 700px) 360px, 100vw' })}
  </a>
  <div class="card__body">
    <h3 class="card__title"><a href="${c.path}">${esc(c.title)}</a></h3>
    <p class="card__text">${esc(c.cardText)}</p>
    ${cardMeta(c)}
    <a class="btn btn--outline" href="${c.path}" aria-label="Viac o kurze ${attr(c.title)}">Viac o kurze</a>
  </div>
</li>`;
}

// The card shows the course length (from the "Dĺžka" info item), not the price.
function cardMeta(c) {
  const len = c.info?.items?.find((i) => i.label === 'Dĺžka')?.value || c.length;
  return len ? `<p class="card__meta">${esc(len)}</p>` : '';
}

// ---------------------------------------------------------------------------
// Course detail page
// ---------------------------------------------------------------------------
export function coursePage({ config, course: c }) {
  return `
<section class="hero hero--course">
  ${picture(c.img.hero, { alt: c.images.heroAlt, eager: true, className: 'hero__img' })}
  <div class="hero__content container">
    <p class="overline overline--light">Online kurz</p>
    <h1>${esc(c.title)}</h1>
    <p class="hero__text">${esc(c.promise)}</p>
    <div class="hero__buy" id="hero-buy">
      ${priceHtml(c, 'price price--hero')}
      ${buyButton(c, { light: true })}
    </div>
    ${buyNote(c)}
    <a class="hero__more" href="#ukazka">Pozrieť ukážku</a>
  </div>
</section>

<section class="facts" aria-label="${attr(c.info.title)}">
  <dl class="container facts__list">
    ${join(c.info.items, (i) => `<div><dt>${esc(i.label)}</dt><dd>${esc(i.value)}</dd></div>`)}
  </dl>
</section>

<section class="section" id="ukazka" aria-labelledby="ukazka-title">
  <div class="container container--narrow">
    ${heading(c.video, { id: 'ukazka-title' })}
    ${videoEmbed(c)}
    ${c.img.preview?.length ? `<ul class="photo-strip">
      ${join(c.img.preview, (g) => {
        const big = g.variants[g.variants.length - 1];
        return `<li><a href="${g.url}${big.file}" data-lightbox>${picture(g, { alt: g.alt, sizes: '(min-width: 860px) 380px, 50vw' })}</a></li>`;
      })}
    </ul>` : ''}
    <blockquote class="quote quote--center"><p>${esc(c.video.quote)}</p><footer>Soňa</footer></blockquote>
  </div>
</section>

<section class="section section--cream" aria-labelledby="naucite-title">
  <div class="container">
    ${heading(c.learn, { id: 'naucite-title' })}
    <ol class="learn">
      ${join(c.learn.items, (it) => `<li><h3>${esc(it.title)}</h3><p>${esc(it.text)}</p></li>`)}
    </ol>
  </div>
</section>

${c.lessons ? lessonsSection(c.lessons) : ''}
<section class="section" aria-labelledby="vytvorite-title">
  <div class="container">
    ${heading(c.make, { id: 'vytvorite-title' })}
    <p class="lead">${esc(c.make.text)}</p>
    <ul class="gallery">
      ${join(c.img.gallery, (g) => `<li>${picture(g, { alt: g.alt, sizes: '(min-width: 900px) 33vw, 50vw' })}</li>`)}
    </ul>
  </div>
</section>

<section class="section section--cream" aria-labelledby="pre-koho-title">
  <div class="container container--narrow">
    ${heading(c.audience, { id: 'pre-koho-title' })}
    <p class="lead">${esc(c.audience.text)}</p>
    <ul class="checklist">
      ${join(c.audience.points, (p) => `<li>${esc(p)}</li>`)}
    </ul>
    ${c.audience.link ? `<p class="audience__link"><a class="link-arrow" href="${attr(c.audience.link.href)}">${esc(c.audience.link.text)}</a></p>` : ''}
  </div>
</section>

<section class="section" aria-labelledby="potrebujete-title">
  <div class="container">
    ${heading(c.needs, { id: 'potrebujete-title' })}
    <div class="needs">
      ${join(c.needs.groups, (g) => `<div class="needs__group"><h3>${esc(g.title)}</h3><ul>${g.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`)}
    </div>
    ${c.needs.note ? `<p class="needs__note">${esc(c.needs.note)}</p>` : ''}
  </div>
</section>

<section class="section section--cream" aria-labelledby="faq-title">
  <div class="container container--narrow">
    ${heading(c.faq, { id: 'faq-title' })}
    <div class="faq">
      ${join(c.faq.items, (f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`)}
    </div>
    <p class="faq__contact">${esc(c.faq.contactText)} <a href="mailto:${attr(config.site.email)}">${esc(config.site.email)}</a>.</p>
  </div>
</section>

<section class="section section--dark final-cta" id="final-buy" aria-labelledby="final-title">
  <div class="container container--narrow">
    ${heading(c.finalCta, { id: 'final-title', light: true })}
    <p class="lead">${esc(c.finalCta.text)}</p>
    <p class="final-cta__name">${esc(c.title)}</p>
    ${priceHtml(c, 'price price--final')}
    ${buyButton(c, { light: true })}
    ${buyNote(c)}
  </div>
</section>

<div class="buybar" data-buybar aria-label="Kúpiť kurz">
  <div class="buybar__info">
    <span class="buybar__title">${esc(c.shortTitle || c.title)}</span>
    ${priceHtml(c, 'price price--bar')}
  </div>
  ${buyButton(c)}
</div>`;
}

// Optional lesson list grouped by module, each lesson expandable (same look as the FAQ).
function lessonsSection(l) {
  let n = 0;
  return `<section class="section" aria-labelledby="lekcie-title">
  <div class="container container--narrow">
    ${heading(l, { id: 'lekcie-title' })}
    ${l.text ? `<p class="lead">${esc(l.text)}</p>` : ''}
    ${join(l.modules, (m) => `<div class="lessons__module">
      ${m.title ? `<h3 class="lessons__title">${esc(m.title)}</h3>` : ''}
      <div class="faq lessons">
        ${join(m.items, (it) => {
          n += 1;
          return `<details><summary><span class="lessons__num">${n}.</span> ${esc(it.title)} <span class="lessons__len">${esc(it.length)}</span></summary><p>${esc(it.text)}</p></details>`;
        })}
      </div>
    </div>`)}
  </div>
</section>`;
}

function videoEmbed(c) {
  const v = c.videoConfig;
  const poster = picture(c.img.poster, { alt: '', sizes: '(min-width: 860px) 800px, 100vw', className: 'video__poster' });
  if (!v.ready) {
    return `<div class="video video--soon">${poster}<p class="video__soon">Ukážka videa bude čoskoro</p></div>`;
  }
  const playIcon = `<span class="video__icon" aria-hidden="true"><svg viewBox="0 0 68 48" width="68" height="48"><path d="M0 24a24 24 0 0 1 24-24h20a24 24 0 0 1 0 48H24A24 24 0 0 1 0 24z" fill="#242424" fill-opacity=".85"/><path d="M28 15l17 9-17 9z" fill="#fff"/></svg></span>`;
  if (v.file) {
    return `<div class="video${v.vertical ? ' video--vertical' : ''}">
  <a class="video__play" href="${attr(v.src)}" data-video="${attr(v.src)}" aria-label="Prehrať ukážku z kurzu ${attr(c.title)}">
    ${poster}
    ${playIcon}
  </a>
</div>`;
  }
  return `<div class="video${v.vertical ? ' video--vertical' : ''}">
  <a class="video__play" href="${attr(v.watchUrl)}" data-embed="${attr(v.embedUrl)}" aria-label="Prehrať ukážku z kurzu ${attr(c.title)}">
    ${poster}
    <span class="video__icon" aria-hidden="true"><svg viewBox="0 0 68 48" width="68" height="48"><path d="M0 24a24 24 0 0 1 24-24h20a24 24 0 0 1 0 48H24A24 24 0 0 1 0 24z" fill="#242424" fill-opacity=".85"/><path d="M28 15l17 9-17 9z" fill="#fff"/></svg></span>
  </a>
</div>`;
}

// ---------------------------------------------------------------------------
// 404
// ---------------------------------------------------------------------------
export function notFoundPage() {
  return `
<section class="section notfound">
  <div class="container container--narrow">
    <header class="section-head">
      <p class="overline">Chyba 404</p>
      <h1>Stránka sa nenašla</h1>
    </header>
    <p class="lead">Táto stránka neexistuje alebo bola presunutá. Skúste sa vrátiť na zoznam kurzov.</p>
    <p><a class="btn" href="/">Späť na kurzy</a></p>
  </div>
</section>`;
}

// ---------------------------------------------------------------------------
// Legal pages (content/legal/*.mjs)
// ---------------------------------------------------------------------------
export function legalPage(doc) {
  const para = (p) => `<p>${Array.isArray(p) ? p.map(rich).join('<br>') : rich(p)}</p>`;
  const paras = (ps) => (ps || []).map(para).join('\n');
  const list = (items) => (items?.length ? `<ul>${items.map((i) => `<li>${rich(i)}</li>`).join('')}</ul>` : '');
  const fields = (fs) =>
    fs?.length ? `<dl class="legal__fields">${fs.map((f) => `<div><dt>${esc(f)}:</dt><dd></dd></div>`).join('')}</dl>` : '';
  return `
<section class="section legal">
  <div class="container container--narrow">
    <header class="section-head">
      <p class="overline">${esc(doc.overline || `Platné od ${doc.updated}`)}</p>
      <h1>${esc(doc.title)}</h1>
    </header>
    ${doc.draft ? '<p class="legal__draft">Návrh dokumentu. Znenie sa ešte môže zmeniť.</p>' : ''}
    ${doc.printable ? '<p class="legal__print"><button class="btn btn--outline" type="button" onclick="window.print()">Vytlačiť formulár</button></p>' : ''}
    ${join(doc.sections, (s) => `<section class="legal__section">
      ${s.heading ? `<h2>${esc(s.heading)}</h2>` : ''}
      ${paras(s.paragraphs)}
      ${list(s.items)}
      ${fields(s.fields)}
      ${paras(s.after)}
    </section>`)}
  </div>
</section>`;
}

// ---------------------------------------------------------------------------
// Online withdrawal ("Odstúpiť od zmluvy tu"). The form posts to odoslat.php
// (generated from src/php/odstupenie.php), which redirects to odoslane/ or chyba/.
// ---------------------------------------------------------------------------
export function withdrawalPage({ config, courses }) {
  const s = config.site;
  return `
<section class="section legal withdraw">
  <div class="container container--narrow">
    <header class="section-head">
      <p class="overline">Online formulár</p>
      <h1>Odstúpiť od zmluvy</h1>
    </header>
    <p class="lead">Tu môžete odstúpiť od zmluvy o online kurze. Odstúpenie hneď pošleme predávajúcej a vám príde na e-mail potvrdenie s jeho obsahom, dátumom a časom odoslania.</p>
    <p class="withdraw__note">Ak ste pri objednávke výslovne súhlasili so sprístupnením kurzu ihneď po zaplatení a kurz vám bol sprístupnený, právo na odstúpenie od zmluvy ste týmto súhlasom stratili (bod 8.2 <a href="${attr(s.termsUrl)}">obchodných podmienok</a>). Ak máte s kurzom technický problém, napíšte nám na <a href="mailto:${attr(s.email)}">${esc(s.email)}</a>, radi ho vyriešime.</p>

    <form class="withdraw__form" method="post" action="${attr(s.withdrawalOnlineUrl)}odoslat.php">
      <p class="withdraw__field">
        <label for="w-name">Meno a priezvisko</label>
        <input id="w-name" name="meno" type="text" autocomplete="name" required maxlength="120">
      </p>
      <p class="withdraw__field">
        <label for="w-email">E-mail použitý pri objednávke</label>
        <input id="w-email" name="email" type="email" autocomplete="email" required maxlength="200">
        <span class="withdraw__hint">Na tento e-mail vám pošleme potvrdenie.</span>
      </p>
      <p class="withdraw__field">
        <label for="w-course">Kurz</label>
        <select id="w-course" name="kurz" required>
          ${courses.length > 1 ? '<option value="">Vyberte kurz</option>' : ''}
          ${join(courses, (c) => `<option>${esc(c.title)}</option>`)}
        </select>
      </p>
      <p class="withdraw__field">
        <label for="w-order">Číslo alebo dátum objednávky <span>(nepovinné)</span></label>
        <input id="w-order" name="objednavka" type="text" maxlength="120">
      </p>
      <p class="withdraw__hp" aria-hidden="true">
        <label for="w-web">Nevypĺňajte</label>
        <input id="w-web" name="web" type="text" tabindex="-1" autocomplete="off">
      </p>
      <p class="withdraw__statement">Odoslaním oznamujem, že odstupujem od zmluvy o poskytnutí uvedeného online kurzu.</p>
      <button class="btn" type="submit">Potvrdiť odstúpenie od zmluvy</button>
    </form>

    <p class="withdraw__alt">Odstúpenie môžete poslať aj e-mailom na <a href="mailto:${attr(s.email)}">${esc(s.email)}</a>, napríklad pomocou <a href="${attr(s.withdrawalFormUrl)}">vzorového formulára</a>. Spracúvanie údajov z formulára popisuje dokument <a href="${attr(s.privacyUrl)}">Ochrana osobných údajov</a>.</p>
  </div>
</section>`;
}

export function withdrawalResultPage({ config, ok }) {
  const s = config.site;
  const body = ok
    ? `<p class="lead">Ďakujeme. Vaše odstúpenie od zmluvy sme prijali a poslali predávajúcej.</p>
    <p>Na e-mail, ktorý ste zadali, sme vám poslali potvrdenie s obsahom odstúpenia a s dátumom a časom jeho odoslania. Ak ho nevidíte, pozrite sa aj do priečinka so spamom.</p>
    <p>Ak vám vzniklo právo na vrátenie peňazí, vrátime vám ich do 14 dní rovnakým spôsobom, akým ste platili. Otázky posielajte na <a href="mailto:${attr(s.email)}">${esc(s.email)}</a>.</p>`
    : `<p class="lead">Odstúpenie sa nám nepodarilo odoslať.</p>
    <p>Skontrolujte, prosím, či ste vyplnili meno a platný e-mail, a <a href="${attr(s.withdrawalOnlineUrl)}">skúste to znova</a>. Ak to stále nepôjde, pošlite nám odstúpenie e-mailom na <a href="mailto:${attr(s.email)}">${esc(s.email)}</a>. Lehota je zachovaná, ak ho odošlete najneskôr v jej posledný deň.</p>`;
  return `
<section class="section legal">
  <div class="container container--narrow">
    <header class="section-head">
      <p class="overline">Odstúpenie od zmluvy</p>
      <h1>${ok ? 'Odstúpenie sme prijali' : 'Niečo sa pokazilo'}</h1>
    </header>
    ${body}
    <p><a class="btn btn--outline" href="/">Späť na kurzy</a></p>
  </div>
</section>`;
}
