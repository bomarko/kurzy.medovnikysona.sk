// Writes the HTML snippets Marko pastes into systeme.io "Raw HTML" elements, so the order page
// (platby.medovnikysona.sk) and the thank-you page look like this site. Called by the build, so
// the price, seller data and links stay in sync with config.mjs. Output: systeme-snippets/*.html
//
// The snippets only add things around the systeme.io order form (header, styles, course summary,
// footer). Fields, checkboxes and the pay button are set in the systeme.io editor itself.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { esc, attr, sellerLine } from './templates.mjs';

export function writeSnippets({ root, config, site, courses }) {
  const base = config.site.baseUrl;
  const out = join(root, 'systeme-snippets');
  mkdirSync(out, { recursive: true });

  // Same self-hosted fonts as the site, loaded from kurzy.medovnikysona.sk (.htaccess allows it).
  const fonts = readFileSync(join(root, 'src', 'fonts.css'), 'utf8')
    .replace(/^\/\*.*\*\/\n/, '')
    .replaceAll('url(/fonts/', `url(${base}/fonts/`);

  const styles = `<style>
/* Medovníky Soňa: look of kurzy.medovnikysona.sk on the systeme.io pages.
   Kept defensive: our own elements use the "ms-" prefix, the rest only sets fonts and colors. */
${fonts}
body, input, select, textarea { font-family: 'Raleway', 'Helvetica Neue', Arial, sans-serif !important; }
body { color: #565656; }
h1, h2, h3, h4 { font-family: 'Montserrat', 'Helvetica Neue', Arial, sans-serif !important; color: #28262b; letter-spacing: .06em; }
button[type="submit"], form button {
  font-family: 'Montserrat', 'Helvetica Neue', Arial, sans-serif !important;
  font-weight: 600 !important; letter-spacing: .12em !important; text-transform: uppercase;
  background-color: #242424 !important; border-color: #242424 !important; color: #fff !important; border-radius: 0 !important;
}
button[type="submit"]:hover, form button:hover { background-color: #000 !important; }
input:focus, select:focus { outline: 2px solid #242424; outline-offset: 1px; }

.ms-wrap { box-sizing: border-box; max-width: 1140px; margin: 0 auto; padding: 0 20px; }
.ms-wrap *, .ms-wrap *::before, .ms-wrap *::after { box-sizing: border-box; }
.ms-header { background: #fff; border-bottom: 1px solid #e2ddd5; }
.ms-header .ms-wrap { display: flex; align-items: center; justify-content: space-between; min-height: 72px; gap: 16px; }
.ms-header img { display: block; width: 64px; height: auto; }
.ms-back { font: 500 12px/1 'Montserrat', Arial, sans-serif; letter-spacing: .16em; text-transform: uppercase; color: #28262b !important; text-decoration: none; padding: 10px 0; }
.ms-back:hover { text-decoration: underline; }

.ms-summary { font-family: 'Raleway', Arial, sans-serif; color: #565656; background: #f8f6f2; border: 1px solid #e2ddd5; padding: 0 0 22px; }
.ms-summary img { display: block; width: 100%; height: auto; aspect-ratio: 4 / 3; object-fit: cover; }
.ms-summary__body { padding: 20px 22px 0; }
.ms-overline { margin: 0 0 6px; font: italic 400 15px/1.3 'Lora', Georgia, serif; letter-spacing: .1em; color: #6b6b6b; }
.ms-summary h2 { margin: 0 0 14px; font: 600 18px/1.35 'Montserrat', Arial, sans-serif !important; letter-spacing: .08em; text-transform: uppercase; color: #28262b; }
.ms-summary ul { list-style: none; margin: 0 0 18px; padding: 0; }
.ms-summary li { position: relative; padding: 0 0 8px 24px; font-size: 15px; line-height: 1.5; }
.ms-summary li::before { content: ""; position: absolute; left: 2px; top: 6px; width: 10px; height: 5px; border-left: 2px solid #28262b; border-bottom: 2px solid #28262b; transform: rotate(-45deg); }
.ms-price { margin: 0; padding-top: 14px; border-top: 1px solid #e2ddd5; font: 700 26px/1.2 'Montserrat', Arial, sans-serif; color: #28262b; }
.ms-price small { display: block; margin-top: 4px; font: 400 13px/1.4 'Raleway', Arial, sans-serif; color: #6b6b6b; }

.ms-thanks { font-family: 'Raleway', Arial, sans-serif; color: #565656; text-align: center; max-width: 640px; margin: 0 auto; padding: 56px 20px; font-size: 17px; line-height: 1.7; }
.ms-thanks h1 { margin: 0 0 18px; font: 400 26px/1.3 'Montserrat', Arial, sans-serif !important; letter-spacing: .12em; text-transform: uppercase; color: #28262b; }
.ms-thanks ol { display: inline-block; text-align: left; margin: 0 0 18px; padding-left: 1.3em; }
.ms-thanks a { color: #28262b; }
.ms-btn { display: inline-block; margin-top: 10px; padding: 15px 28px; background: #242424; color: #fff !important; font: 600 13px/1 'Montserrat', Arial, sans-serif; letter-spacing: .16em; text-transform: uppercase; text-decoration: none; }

.ms-footer { background: #242424; color: rgba(255,255,255,.78); font: 400 14px/1.6 'Raleway', Arial, sans-serif; margin-top: 40px; }
.ms-footer .ms-wrap { padding-block: 28px; text-align: center; }
.ms-footer p { margin: 0 0 8px; }
.ms-footer a { color: rgba(255,255,255,.92) !important; text-decoration: none; }
.ms-footer a:hover { text-decoration: underline; }
.ms-footer__links a { display: inline-block; margin: 0 10px 6px; }
.ms-footer__small { font-size: 12px; color: rgba(255,255,255,.6); }
</style>`;

  const header = (backHref, backText) => `<header class="ms-header">
  <div class="ms-wrap">
    <a href="${attr(base)}/" aria-label="${attr(site.siteName)}: online kurzy"><img src="${attr(base)}/img/logo-dark.png" width="240" height="211" alt="${attr(site.siteName)}"></a>
    <a class="ms-back" href="${attr(backHref)}">${esc(backText)}</a>
  </div>
</header>`;

  const s = config.site;
  const footer = `<footer class="ms-footer">
  <div class="ms-wrap">
    <p>Predávajúca: ${esc(sellerLine(config.seller))}</p>
    <p class="ms-footer__links">
      <a href="${attr(base + s.termsUrl)}">Obchodné podmienky</a>
      <a href="${attr(base + s.privacyUrl)}">Ochrana osobných údajov</a>
      <a href="${attr(base + s.withdrawalFormUrl)}">Formulár na odstúpenie od zmluvy</a>
      <a href="${attr(base + s.withdrawalOnlineUrl)}">Odstúpiť od zmluvy tu</a>
    </p>
    <p class="ms-footer__small">Kontakt: <a href="mailto:${attr(s.email)}">${esc(s.email)}</a></p>
  </div>
</footer>`;

  const vat = config.seller?.icDph ? 'vrátane DPH' : 'predávajúca nie je platiteľkou DPH';
  const intro = (what) => `<!--
  ${what}
  Generated by the build from config.mjs (scripts/systeme-snippets.mjs). Don't edit by hand:
  change config.mjs or the course content, run "npm run build" and paste again.
  Raw HTML is not shown in the systeme.io editor preview, only on the published page.
-->`;

  for (const c of courses) {
    const cardImg = c.img.card.variants[c.img.card.variants.length - 1];
    const points = [
      ...c.info.items.map((i) => (i.label === "Jazyk" ? `${i.label}: ${i.value}` : i.value)),
      'Sprístupní sa ihneď po zaplatení',
    ];
    const orderPage = `${intro(`ORDER PAGE for "${c.title}" (${c.checkoutUrl})`)}

<!-- ===== 1. HEADER: first Raw HTML element at the very top of the page (also carries the styles) ===== -->
${styles}
${header(base + c.path, 'Späť na kurz')}

<!-- ===== 2. COURSE SUMMARY: Raw HTML element in the column next to the order form ===== -->
<div class="ms-summary">
  <img src="${attr(base + c.img.card.url + cardImg.file)}" width="${cardImg.width}" height="${cardImg.height}" alt="${attr(c.images.cardAlt || c.title)}">
  <div class="ms-summary__body">
    <p class="ms-overline">Online kurz</p>
    <h2>${esc(c.title)}</h2>
    <ul>
      ${points.map((p) => `<li>${esc(p)}</li>`).join('\n      ')}
    </ul>
    <p class="ms-price">${esc(c.price)}<small>konečná cena, ${esc(vat)}</small></p>
  </div>
</div>

<!-- ===== 3. FOOTER: last Raw HTML element at the bottom of the page ===== -->
${footer}
`;
    writeFileSync(join(out, `order-page-${c.slug}.html`), orderPage);
  }

  const thankYou = `${intro('THANK-YOU PAGE (path /dakujeme), shared by all courses')}

<!-- ===== 1. HEADER: first Raw HTML element at the top (also carries the styles) ===== -->
${styles}
${header(base + '/', 'Všetky kurzy')}

<!-- ===== 2. CONTENT: Raw HTML element in the middle ===== -->
<section class="ms-thanks">
  <h1>Ďakujeme za objednávku!</h1>
  <p>Platba prebehla úspešne. Na e-mail, ktorý ste zadali, sme vám práve poslali:</p>
  <ol>
    <li>e-mail s odkazom na nastavenie hesla (prihlasovacím menom je váš e-mail),</li>
    <li>potvrdenie o platbe a faktúru v PDF.</li>
  </ol>
  <p>Ak e-maily nevidíte, pozrite sa do priečinka Spam alebo Promo akcie. Ak tam nie sú, napíšte nám na <a href="mailto:${attr(s.email)}">${esc(s.email)}</a> a prístup vám pošleme ručne.</p>
  <p>Prajem vám veľa radosti pri zdobení!<br>Soňa</p>
</section>

<!-- ===== 3. FOOTER: last Raw HTML element at the bottom ===== -->
${footer}
`;
  writeFileSync(join(out, 'thank-you.html'), thankYou);
  return out;
}
