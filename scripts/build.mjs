#!/usr/bin/env node
// Builds the static site into ./dist. No npm dependencies, Node 20+.
//
//   node scripts/build.mjs
//
// Reads:  config.mjs, content/site.mjs, content/courses/<slug>/course.mjs
// Writes: dist/index.html, dist/<slug>/index.html, dist/404.html, sitemap, assets

import { readdirSync, existsSync, mkdirSync, rmSync, cpSync, writeFileSync, readFileSync, renameSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { findVariants, imageSize } from './lib/images.mjs';
import { writeSnippets } from './systeme-snippets.mjs';
import { layout, homePage, coursePage, notFoundPage, legalPage, withdrawalPage, withdrawalResultPage, sellerLine } from './templates.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FINAL_DIST = join(ROOT, 'dist');
// Build into a private temp folder and swap it in at the end, so two builds running at the same time
// (e.g. the dev server and a manual build) can't corrupt each other or serve a half-built site.
const DIST = join(ROOT, `.dist-tmp-${process.pid}`);
const COURSES_DIR = join(ROOT, 'content', 'courses');
const STATIC_DIR = join(ROOT, 'src', 'static');
const PLACEHOLDER = /^[A-Z][A-Z0-9_]{3,}$/;

const errors = [];
const warnings = [];

// Fresh import on every run (the dev server runs the build as a child process).
const load = async (file) => (await import(pathToFileURL(file).href + `?t=${Date.now()}`)).default;

const config = await load(join(ROOT, 'config.mjs'));
const site = await load(join(ROOT, 'content', 'site.mjs'));

// ---------------------------------------------------------------------------
// Placeholders still left in config.mjs
// ---------------------------------------------------------------------------
(function findPlaceholders(obj, path) {
  for (const [k, v] of Object.entries(obj)) {
    const p = path ? `${path}.${k}` : k;
    if (v && typeof v === 'object') findPlaceholders(v, p);
    else if (typeof v === 'string' && PLACEHOLDER.test(v)) warnings.push(`config.mjs  ${p} = ${v}`);
  }
})(config, '');

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function formatPrice(value) {
  if (value === null || value === undefined || value === '') return '';
  if (typeof value === 'string' && PLACEHOLDER.test(value)) return `${value} €`;
  const n = Number(value);
  if (Number.isNaN(n)) {
    errors.push(`Price "${value}" is not a number. Use e.g. 49 or 39.90 in config.mjs.`);
    return '';
  }
  const digits = Number.isInteger(n) ? 0 : 2;
  return `${n.toLocaleString('sk-SK', { minimumFractionDigits: digits, maximumFractionDigits: digits })} €`;
}

function videoConfig(v = {}, slug = '') {
  // Self-hosted teaser: an MP4 in content/courses/<slug>/media/ (no third-party player at all).
  if (v.provider === 'file') {
    if (!v.file || PLACEHOLDER.test(v.file)) return { ready: false };
    const src = join(COURSES_DIR, slug, 'media', v.file);
    if (!existsSync(src)) errors.push(`config.mjs courses['${slug}'].video: file not found: ${src}`);
    return { ready: true, file: true, vertical: Boolean(v.vertical), src: `/${slug}/media/${v.file}` };
  }
  const id = String(v.videoId || '');
  if (!id || PLACEHOLDER.test(id)) return { ready: false };
  if (v.provider === 'vimeo') {
    return {
      ready: true,
      vertical: Boolean(v.vertical),
      watchUrl: `https://vimeo.com/${id}`,
      embedUrl: `https://player.vimeo.com/video/${encodeURIComponent(id)}?autoplay=1&dnt=1`,
    };
  }
  if (v.provider !== 'youtube') errors.push(`Unknown video provider "${v.provider}". Use "youtube", "vimeo" or "file".`);
  return {
    ready: true,
    vertical: Boolean(v.vertical),
    watchUrl: v.vertical
      ? `https://www.youtube.com/shorts/${encodeURIComponent(id)}`
      : `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`,
  };
}

/** Replaces {{price}}, {{length}}, {{email}} in every string of an object. */
function fillTokens(value, tokens) {
  if (typeof value === 'string') return value.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in tokens ? tokens[k] : m));
  if (Array.isArray(value)) return value.map((v) => fillTokens(v, tokens));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fillTokens(v, tokens)]));
  }
  return value;
}

function image(dir, url, name, where) {
  const variants = findVariants(dir, name);
  if (!variants.length) {
    errors.push(`${where}: image "${name}" not found. Expected ${join(dir, `${name}-<width>.webp`)}`);
    return { url, variants: [{ file: `${name}.webp`, width: 1, height: 1 }] };
  }
  return { url, variants };
}

function ogImage(file, path, alt, where) {
  if (!existsSync(file)) {
    errors.push(`${where}: share image not found: ${file}`);
    return { path, width: 1200, height: 630, alt };
  }
  const { width, height } = imageSize(file);
  if (width < 1200 || height < 600) warnings.push(`${where}: share image ${file} is ${width}x${height}, use 1200x630.`);
  return { path, width, height, alt };
}

const hash = (file) => createHash('sha1').update(readFileSync(file)).digest('hex').slice(0, 8);

// ---------------------------------------------------------------------------
// Courses
// ---------------------------------------------------------------------------
const courses = [];
for (const slug of readdirSync(COURSES_DIR).sort()) {
  if (slug.startsWith('_') || slug.startsWith('.')) continue; // _sablona-kurzu etc.
  const dir = join(COURSES_DIR, slug);
  const file = join(dir, 'course.mjs');
  if (!existsSync(file)) continue;
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    errors.push(`Course folder "${slug}": use only lowercase letters, digits and hyphens (it becomes the URL).`);
    continue;
  }
  const data = await load(file);
  if (data.draft) {
    console.log(`  skipped draft course: ${slug}`);
    continue;
  }
  const cfg = config.courses?.[slug];
  if (!cfg) {
    errors.push(`Course "${slug}" has no settings block in config.mjs (courses['${slug}']).`);
    continue;
  }
  for (const key of ['title', 'cardText', 'promise', 'images']) {
    if (!data[key]) errors.push(`content/courses/${slug}/course.mjs: missing "${key}".`);
  }

  const price = formatPrice(cfg.priceEur);
  const course = fillTokens(data, { price, length: cfg.length, email: config.site.email });
  const imgDir = join(dir, 'images');
  const imgUrl = `/${slug}/img/`;
  const where = `content/courses/${slug}`;

  courses.push({
    ...course,
    slug,
    path: `/${slug}/`,
    price,
    priceBefore: cfg.priceBeforeEur ? formatPrice(cfg.priceBeforeEur) : '',
    priceNumber: Number(cfg.priceEur),
    checkoutUrl: cfg.checkoutUrl,
    length: cfg.length,
    videoConfig: videoConfig(cfg.video, slug),
    img: {
      hero: image(imgDir, imgUrl, course.images.hero, where),
      card: image(imgDir, imgUrl, course.images.card, where),
      poster: image(imgDir, imgUrl, course.video?.poster || course.images.card, where),
      gallery: (course.make?.gallery || []).map((g) => ({ ...image(imgDir, imgUrl, g.image, where), alt: g.alt })),
      preview: (course.video?.photos || []).map((g) => ({ ...image(imgDir, imgUrl, g.image, where), alt: g.alt })),
    },
    og: ogImage(join(imgDir, course.images.og), `${imgUrl}${course.images.og}`, course.title, where),
    srcImgDir: imgDir,
  });
}
courses.sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || a.title.localeCompare(b.title, 'sk'));
// Cross links between courses (audience.link.course = slug). A link to a missing or draft course is left out.
for (const c of courses) {
  const link = c.audience?.link;
  if (!link) continue;
  const target = courses.find((t) => t.slug === link.course);
  c.audience = { ...c.audience, link: target ? { ...link, href: target.path } : null };
}
for (const slug of Object.keys(config.courses || {})) {
  if (!existsSync(join(COURSES_DIR, slug, 'course.mjs'))) {
    warnings.push(`config.mjs has settings for "${slug}" but content/courses/${slug}/course.mjs does not exist.`);
  }
}

// ---------------------------------------------------------------------------
// Fail early on content errors
// ---------------------------------------------------------------------------
if (errors.length) {
  console.error('\nBuild failed:\n' + errors.map((e) => `  ✗ ${e}`).join('\n') + '\n');
  process.exit(1);
}

// ---------------------------------------------------------------------------
// Write output
// ---------------------------------------------------------------------------
rmSync(DIST, { recursive: true, force: true });
mkdirSync(join(DIST, 'assets'), { recursive: true });
cpSync(STATIC_DIR, DIST, { recursive: true });

const css = readFileSync(join(ROOT, 'src', 'fonts.css'), 'utf8') + '\n' + readFileSync(join(ROOT, 'src', 'styles.css'), 'utf8');
writeFileSync(join(DIST, 'assets', 'styles.css'), css);
cpSync(join(ROOT, 'src', 'main.js'), join(DIST, 'assets', 'main.js'));
const assets = {
  css: `/assets/styles.css?v=${hash(join(DIST, 'assets', 'styles.css'))}`,
  js: `/assets/main.js?v=${hash(join(DIST, 'assets', 'main.js'))}`,
};

const pages = [];
function writePage(path, html) {
  const out = path.endsWith('.html') ? join(DIST, path) : join(DIST, path, 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  pages.push({ path, out, html });
}

const staticImg = join(STATIC_DIR, 'img');
const organization = {
  '@type': 'Organization',
  name: site.siteName,
  url: config.site.mainSiteUrl,
  logo: `${config.site.baseUrl}/icon-512.png`,
};

// Homepage
writePage(
  '/',
  layout({
    site,
    config,
    assets,
    page: {
      path: '/',
      title: site.seo.title,
      description: site.seo.description,
      ogImage: ogImage(join(staticImg, site.seo.ogImage), `/img/${site.seo.ogImage}`, site.hero.title.replace(/\s+/g, " "), 'content/site.mjs'),
    },
    bodyClass: 'page-home',
    body: homePage({
      site,
      config,
      courses,
      images: {
        hero: image(staticImg, '/img/', site.hero.image, 'content/site.mjs'),
        about: image(staticImg, '/img/', site.about.image, 'content/site.mjs'),
      },
    }),
    jsonLd: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: site.siteName, url: config.site.baseUrl + '/', inLanguage: 'sk', publisher: organization }],
  }),
);

// Course pages
for (const c of courses) {
  cpSync(c.srcImgDir, join(DIST, c.slug, 'img'), { recursive: true });
  const mediaDir = join(COURSES_DIR, c.slug, 'media');
  if (existsSync(mediaDir)) cpSync(mediaDir, join(DIST, c.slug, 'media'), { recursive: true });
  const courseLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: c.title,
    description: c.seo?.description || c.promise,
    url: `${config.site.baseUrl}${c.path}`,
    inLanguage: 'sk',
    image: `${config.site.baseUrl}${c.og.path}`,
    provider: organization,
    hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online', instructor: { '@type': 'Person', name: 'Soňa Višňovská' } },
  };
  if (!Number.isNaN(c.priceNumber)) {
    courseLd.offers = { '@type': 'Offer', category: 'Paid', price: c.priceNumber, priceCurrency: 'EUR', url: `${config.site.baseUrl}${c.path}`, availability: 'https://schema.org/InStock' };
  }
  const faqLd = c.faq?.items?.length
    ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: c.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
    : null;

  writePage(
    c.path,
    layout({
      site,
      config,
      assets,
      page: {
        path: c.path,
        title: c.seo?.title || `${c.title} | ${site.siteName}`,
        ogTitle: c.title,
        description: c.seo?.description || c.promise,
        ogImage: c.og,
      },
      bodyClass: 'page-course',
      body: coursePage({ config, course: c }),
      jsonLd: [courseLd, faqLd].filter(Boolean),
    }),
  );
}

// Legal pages (content/legal/*.mjs), filled with the seller data from config.mjs
const LEGAL_DIR = join(ROOT, 'content', 'legal');
const seller = config.seller || {};
const legalTokens = {
  seller: seller.tradeName,
  address: seller.address,
  ico: seller.ico,
  dic: seller.dic,
  vat: seller.icDph ? `IČ DPH: ${seller.icDph}` : 'predávajúca nie je platiteľkou DPH',
  registerOffice: seller.registerOffice,
  registerNumber: seller.registerNumber,
  email: config.site.email,
  soiRegion: seller.soiRegion,
  soiAddress: seller.soiAddress,
  effective: seller.legalEffectiveDate,
  site: config.site.baseUrl.replace(/^https?:\/\//, ''),
  termsUrl: config.site.termsUrl,
  privacyUrl: config.site.privacyUrl,
  formUrl: config.site.withdrawalFormUrl,
  onlineUrl: config.site.withdrawalOnlineUrl,
};
const legalPaths = [];
if (existsSync(LEGAL_DIR)) {
  for (const f of readdirSync(LEGAL_DIR).filter((x) => x.endsWith('.mjs')).sort()) {
    const raw = await load(join(LEGAL_DIR, f));
    const doc = fillTokens(raw, legalTokens);
    const path = `/${doc.slug}/`;
    if (doc.draft) warnings.push(`content/legal/${f}: still a draft (draft: true). Review it, then set draft: false.`);
    else legalPaths.push(path);
    let html = layout({
      site,
      config,
      assets,
      page: {
        path,
        title: `${doc.title} | ${site.siteName}`,
        description: doc.description,
        ogImage: ogImage(join(staticImg, site.seo.ogImage), `/img/${site.seo.ogImage}`, site.hero.title.replace(/\s+/g, " "), 'content/site.mjs'),
      },
      bodyClass: 'page-legal',
      body: legalPage(doc),
    });
    if (doc.draft) html = html.replace('<meta name="viewport"', '<meta name="robots" content="noindex">\n<meta name="viewport"');
    writePage(path, html);
  }
}

// Online withdrawal: form page, result pages and the PHP handler
const sharedOg = () => ogImage(join(staticImg, site.seo.ogImage), `/img/${site.seo.ogImage}`, site.hero.title.replace(/\s+/g, " "), 'content/site.mjs');
const noindex = (html) => html.replace('<meta name="viewport"', '<meta name="robots" content="noindex">\n<meta name="viewport"');
const W = config.site.withdrawalOnlineUrl;
writePage(
  W,
  layout({
    site,
    config,
    assets,
    page: { path: W, title: `Odstúpiť od zmluvy | ${site.siteName}`, description: 'Online formulár na odstúpenie od zmluvy o online kurze.', ogImage: sharedOg() },
    bodyClass: 'page-legal',
    body: withdrawalPage({ config, courses }),
  }),
);
legalPaths.push(W);
for (const [sub, ok] of [['odoslane', true], ['chyba', false]]) {
  writePage(
    `${W}${sub}/`,
    noindex(
      layout({
        site,
        config,
        assets,
        page: { path: `${W}${sub}/`, title: `Odstúpenie od zmluvy | ${site.siteName}`, description: 'Odstúpenie od zmluvy o online kurze.', ogImage: sharedOg() },
        bodyClass: 'page-legal',
        body: withdrawalResultPage({ config, ok }),
      }),
    ),
  );
}
const phpConfig = JSON.stringify(
  {
    sellerEmail: config.site.email,
    fromName: site.siteName,
    seller: sellerLine(seller),
    site: legalTokens.site,
    courses: courses.map((c) => c.title),
  },
  null,
  2,
);
if (phpConfig.includes('\nJSON')) throw new Error('PHP config would break the heredoc.');
writeFileSync(
  join(DIST, W, 'odoslat.php'),
  readFileSync(join(ROOT, 'src', 'php', 'odstupenie.php'), 'utf8').replace('/*CONFIG_JSON*/', phpConfig),
);

// 404
writePage(
  '404.html',
  layout({
    site,
    config,
    assets,
    page: {
      path: '/404.html',
      title: `Stránka sa nenašla | ${site.siteName}`,
      description: site.seo.description,
      ogImage: ogImage(join(staticImg, site.seo.ogImage), `/img/${site.seo.ogImage}`, site.hero.title.replace(/\s+/g, " "), 'content/site.mjs'),
    },
    body: notFoundPage(),
  }).replace('<meta name="viewport"', '<meta name="robots" content="noindex">\n<meta name="viewport"'),
);

// Sitemap + robots
const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['/', ...courses.map((c) => c.path), ...legalPaths].map((p) => `  <url><loc>${config.site.baseUrl}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`,
);
writeFileSync(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${config.site.baseUrl}/sitemap.xml\n`);

// ---------------------------------------------------------------------------
// Copy rule: no en dash or em dash anywhere in the generated pages
// ---------------------------------------------------------------------------
const dashErrors = [];
for (const p of pages) {
  for (const m of p.html.matchAll(/[–—]/g)) {
    dashErrors.push(`${p.path}: "...${p.html.slice(Math.max(0, m.index - 40), m.index + 40).replace(/\s+/g, ' ')}..."`);
  }
}
if (dashErrors.length) {
  rmSync(DIST, { recursive: true, force: true });
  console.error('\nBuild failed: en/em dashes found (use a comma, colon or a new sentence):\n' + dashErrors.map((e) => `  ✗ ${e}`).join('\n') + '\n');
  process.exit(1);
}

// ---------------------------------------------------------------------------
// Swap the finished build into place
// ---------------------------------------------------------------------------
const OLD = join(ROOT, `.dist-old-${process.pid}`);
for (let attempt = 1; ; attempt++) {
  try {
    if (existsSync(FINAL_DIST)) renameSync(FINAL_DIST, OLD);
  } catch (e) {
    if (e.code !== 'ENOENT') throw e; // another build moved it away first: fine
  }
  try {
    renameSync(DIST, FINAL_DIST);
    break;
  } catch (e) {
    // another build put its dist/ in place in between: move it aside again and retry
    if (attempt >= 10 || !['ENOTEMPTY', 'EEXIST'].includes(e.code)) throw e;
    rmSync(OLD, { recursive: true, force: true });
  }
}
rmSync(OLD, { recursive: true, force: true });

// HTML snippets for the systeme.io order and thank-you pages (not part of the site)
const snippetDir = writeSnippets({ root: ROOT, config, site, courses });
for (const f of readdirSync(snippetDir)) {
  if (/[–—]/.test(readFileSync(join(snippetDir, f), 'utf8'))) warnings.push(`systeme-snippets/${f}: contains an en/em dash.`);
}

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------
console.log(`Built ${pages.length} pages, ${courses.length} course(s) into dist/`);
for (const p of pages) console.log(`  ${p.path}`);
if (warnings.length) {
  console.warn(`\n⚠ ${warnings.length} placeholder(s)/warning(s) still to fix:`);
  for (const w of warnings) console.warn(`  • ${w}`);
  console.warn('');
}
