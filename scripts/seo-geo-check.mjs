import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const passes = [];

const EXPECTED_INDEXNOW_KEY = crypto
  .createHash('sha256')
  .update('qrispon-indexnow-v1:qrispon-nl')
  .digest('hex')
  .slice(0, 32);

function readText(relPath) {
  const full = path.join(root, relPath);
  if (!fs.existsSync(full)) {
    errors.push(`Ontbrekend bestand: ${relPath}`);
    return '';
  }
  const content = fs.readFileSync(full, 'utf8');
  if (!content.trim()) {
    errors.push(`Leeg bestand: ${relPath}`);
    return '';
  }
  return content;
}

function checkContains(relPath, content, needle, label) {
  if (!content) return;
  if (content.includes(needle)) {
    passes.push(`${relPath}: ${label}`);
  } else {
    errors.push(`${relPath}: ontbreekt "${label}" (${needle})`);
  }
}

function checkNotContains(relPath, content, needle, label, caseInsensitive = true) {
  if (!content) return;
  const hay = caseInsensitive ? content.toLowerCase() : content;
  const target = caseInsensitive ? needle.toLowerCase() : needle;
  if (hay.includes(target)) {
    errors.push(`${relPath}: verboden inhoud aangetroffen — ${label} (${needle})`);
  } else {
    passes.push(`${relPath}: geen ${label}`);
  }
}

function checkFileNonEmpty(relPath) {
  const full = path.join(root, relPath);
  if (!fs.existsSync(full)) {
    errors.push(`Ontbrekend bestand: ${relPath}`);
    return;
  }
  const stat = fs.statSync(full);
  if (stat.size <= 0) {
    errors.push(`Leeg bestand: ${relPath}`);
  } else {
    passes.push(`${relPath}: aanwezig (${stat.size} bytes)`);
  }
}

function collectSourceFiles(dirPath) {
  const results = [];
  if (!fs.existsSync(dirPath)) return results;
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === '__tests__' || entry.name === 'node_modules') continue;
      results.push(...collectSourceFiles(full));
    } else if (/\.(ts|tsx|css)$/i.test(entry.name) && !/\.test\./i.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

function extractFaqQuestionsFromSource() {
  const faqSrc = readText('src/data/faq.ts');
  if (!faqSrc) return [];
  const matches = [...faqSrc.matchAll(/question:\s*'([^']+)'/g)];
  return matches.map((m) => m[1]);
}

// 1. index.html
const indexHtml = readText('index.html');
checkContains('index.html', indexHtml, '<html lang="nl">', 'lang="nl"');
checkContains('index.html', indexHtml, '<title>', '<title>');
checkContains('index.html', indexHtml, 'name="description"', 'meta description');
checkContains('index.html', indexHtml, 'rel="canonical" href="https://www.qrispon.nl/"', 'canonical URL');
checkContains('index.html', indexHtml, 'hreflang="nl-NL" href="https://www.qrispon.nl/"', 'hreflang nl-NL -> .nl');
checkContains('index.html', indexHtml, 'hreflang="x-default" href="https://www.qrispon.nl/"', 'hreflang x-default -> .nl');
checkNotContains('index.html', indexHtml, 'hreflang="x-default" href="https://www.qrispon.com"', 'verouderde x-default -> .com', true);
checkNotContains('index.html', indexHtml, 'hreflang="en"', 'tegenstrijdige hreflang="en"', true);
checkContains('index.html', indexHtml, 'property="og:title"', 'Open Graph title');
checkContains('index.html', indexHtml, 'Privacy-by-Design', 'bijgewerkte og:title (Privacy-by-Design)');
checkContains('index.html', indexHtml, 'https://www.qrispon.nl/og-image.png', 'og:image / twitter:image og-image.png');
checkContains('index.html', indexHtml, 'content="summary_large_image"', 'Twitter card summary_large_image');
checkContains('index.html', indexHtml, 'application/ld+json', 'JSON-LD blok');
checkContains('index.html', indexHtml, '"Organization"', 'JSON-LD Organization');
checkContains('index.html', indexHtml, '"WebSite"', 'JSON-LD WebSite');
checkContains('index.html', indexHtml, '"SoftwareApplication"', 'JSON-LD SoftwareApplication');
checkContains('index.html', indexHtml, '"FAQPage"', 'JSON-LD FAQPage');
checkContains('index.html', indexHtml, 'href="https://www.qrispon.nl/llms.txt"', 'LLMs context link');
checkContains('index.html', indexHtml, '42253807', 'KvK-nummer 42253807');
checkContains('index.html', indexHtml, 'NL005618957B22', 'BTW-id NL005618957B22');
checkContains('index.html', indexHtml, '<noscript>', '<noscript> GEO-kernblok');
checkContains('index.html', indexHtml, 'Wat doen wij: Privacy by Design bij Qrispon', '<noscript> Wat doen wij sectie');
checkContains('index.html', indexHtml, 'sollicitatiedossier.nl', '<noscript> & JSON-LD verwijzing sollicitatiedossier.nl');
checkContains('index.html', indexHtml, '/privacyverklaring', '<noscript> link naar /privacyverklaring');

// Privacy by Design: 0 externe font-CDN's, 0 ad-trackers, 0 cookies
for (const [forbidden, label] of [
  ['fonts.googleapis.com', 'externe Google Fonts CSS CDN'],
  ['fonts.gstatic.com', 'externe Google Fonts static CDN'],
  ['use.typekit.net', 'externe Typekit font CDN'],
  ['fonts.bunny.net', 'externe Bunny Fonts CDN'],
  ['googletagmanager', 'Google Tag Manager'],
  ['google-analytics', 'Google Analytics'],
  ['gtag(', 'gtag script'],
  ['fbevents', 'Meta Pixel'],
  ['hotjar', 'Hotjar tracker'],
  ['clarity.ms', 'Microsoft Clarity tracker'],
  ['document.cookie', 'cookie-toegang in index.html'],
]) {
  checkNotContains('index.html', indexHtml, forbidden, label, true);
}

for (const srcFile of collectSourceFiles(path.join(root, 'src'))) {
  const rel = path.relative(root, srcFile);
  const srcText = fs.readFileSync(srcFile, 'utf8');
  for (const [forbidden, label] of [
    ['fonts.googleapis.com', 'externe Google Fonts CSS CDN'],
    ['fonts.gstatic.com', 'externe Google Fonts static CDN'],
    ['use.typekit.net', 'externe Typekit font CDN'],
    ['googletagmanager', 'Google Tag Manager'],
    ['google-analytics', 'Google Analytics'],
  ]) {
    if (srcText.toLowerCase().includes(forbidden.toLowerCase())) {
      errors.push(`${rel}: verboden Privacy-by-Design referentie (${label})`);
    }
  }
  if (/document\.cookie\s*=/.test(srcText)) {
    errors.push(`${rel}: verboden cookie-schrijfactie (document.cookie =)`);
  }
}
passes.push('src/: 0 externe font-CDN\'s, 0 ad-trackers, 0 cookies');

// Sync check: alle 5 FAQ-vragen uit src/data/faq.ts in JSON-LD FAQPage
const faqQuestions = extractFaqQuestionsFromSource();
if (faqQuestions.length !== 5) {
  errors.push(`src/data/faq.ts: verwachtte 5 FAQ-vragen, gevonden: ${faqQuestions.length}`);
} else {
  passes.push('src/data/faq.ts: exact 5 FAQ-vragen gevonden');
}
const jsonLdMatch = indexHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
if (!jsonLdMatch) {
  errors.push('index.html: JSON-LD script niet parseerbaar');
} else {
  try {
    const parsed = JSON.parse(jsonLdMatch[1]);
    const graph = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [];
    const orgNode = graph.find((node) => node['@type'] === 'Organization');
    if (orgNode?.vatID === 'NL005618957B22' && orgNode?.taxID === 'NL005618957B22') {
      passes.push('index.html JSON-LD Organization: vatID en taxID NL005618957B22 aanwezig');
    } else {
      errors.push('index.html JSON-LD Organization: vatID en/of taxID NL005618957B22 ontbreekt');
    }
    const faqNode = graph.find((node) => node['@type'] === 'FAQPage');
    const faqEntities = Array.isArray(faqNode?.mainEntity) ? faqNode.mainEntity : [];
    if (faqEntities.length !== 5) {
      errors.push(`index.html JSON-LD FAQPage: verwachtte 5 vragen, gevonden: ${faqEntities.length}`);
    } else {
      passes.push('index.html JSON-LD FAQPage: exact 5 vragen aanwezig');
    }
    for (const q of faqQuestions) {
      const found = faqEntities.some((item) => item?.name === q);
      if (found) {
        passes.push(`index.html JSON-LD FAQPage: vraag "${q}" gesynchroniseerd`);
      } else {
        errors.push(`index.html JSON-LD FAQPage: ontbrekende vraag uit faq.ts -> "${q}"`);
      }
    }
  } catch (err) {
    errors.push(`index.html: ongeldige JSON-LD syntax (${err.message})`);
  }
}

if (indexHtml && indexHtml.includes('unsafe-eval')) {
  errors.push('index.html: unsafe-eval aangetroffen in CSP');
} else if (indexHtml) {
  passes.push('index.html: geen unsafe-eval in CSP');
}

// 2. robots.txt
const robots = readText('public/robots.txt');
for (const bot of [
  'Googlebot',
  'Google-Extended',
  'GoogleOther',
  'Bingbot',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'anthropic-ai',
  'GrokBot',
  'xAI-Bot',
  'Xbot',
  'PerplexityBot',
]) {
  checkContains('public/robots.txt', robots, bot, `bot ${bot}`);
}
checkContains(
  'public/robots.txt',
  robots,
  'Sitemap: https://www.qrispon.nl/sitemap.xml',
  'Sitemap verwijzing',
);

// 3. sitemap.xml (reciproke hreflang: nl-NL + x-default -> .nl)
const sitemap = readText('public/sitemap.xml');
checkContains('public/sitemap.xml', sitemap, 'https://www.qrispon.nl/', 'NL locatie');
checkContains('public/sitemap.xml', sitemap, 'https://www.qrispon.nl/algemene-voorwaarden', 'NL algemene-voorwaarden');
checkContains('public/sitemap.xml', sitemap, 'https://www.qrispon.nl/privacyverklaring', 'NL privacyverklaring');
checkContains('public/sitemap.xml', sitemap, 'hreflang="nl-NL" href="https://www.qrispon.nl/"', 'sitemap hreflang nl-NL -> .nl');
checkContains('public/sitemap.xml', sitemap, 'hreflang="x-default" href="https://www.qrispon.nl/"', 'sitemap hreflang x-default -> .nl');
checkContains('public/sitemap.xml', sitemap, 'hreflang="x-default" href="https://www.qrispon.nl/algemene-voorwaarden"', 'sitemap hreflang algemene-voorwaarden');
checkContains('public/sitemap.xml', sitemap, 'hreflang="x-default" href="https://www.qrispon.nl/privacyverklaring"', 'sitemap hreflang privacyverklaring');
checkContains('public/sitemap.xml', sitemap, 'xhtml:link', 'xhtml:link hreflang');
checkNotContains('public/sitemap.xml', sitemap, 'hreflang="x-default" href="https://www.qrispon.com', 'verouderde x-default -> .com', true);
checkNotContains('public/sitemap.xml', sitemap, 'hreflang="en"', 'tegenstrijdige hreflang="en"', true);

// 3b. _redirects & IndexNow key file
const redirects = readText('public/_redirects');
checkContains('public/_redirects', redirects, '/* /index.html 200', 'SPA fallback voor /algemene-voorwaarden en /privacyverklaring');

const indexNowRel = `public/${EXPECTED_INDEXNOW_KEY}.txt`;
const indexNowContent = readText(indexNowRel);
if (indexNowContent && indexNowContent.trim() === EXPECTED_INDEXNOW_KEY && /^[0-9a-f]{32}$/.test(indexNowContent.trim())) {
  passes.push(`${indexNowRel}: geldig 32-hex IndexNow-sleutelbestand`);
} else if (indexNowContent) {
  errors.push(`${indexNowRel}: inhoud wijkt af van verwachte IndexNow-sleutel (${EXPECTED_INDEXNOW_KEY})`);
}

// 4. llms.txt & llms-full.txt
checkFileNonEmpty('public/llms.txt');
checkFileNonEmpty('public/llms-full.txt');
const llmsTxt = readText('public/llms.txt');
const llmsFullTxt = readText('public/llms-full.txt');

for (const [fileLabel, content] of [
  ['public/llms.txt', llmsTxt],
  ['public/llms-full.txt', llmsFullTxt],
]) {
  checkContains(fileLabel, content, '42253807', 'KvK-nummer 42253807');
  checkContains(fileLabel, content, 'NL005618957B22', 'BTW-id NL005618957B22');
  checkContains(fileLabel, content, 'Privacy by Design', 'Privacy by Design propositie');
  checkContains(fileLabel, content, 'Wat doen wij', 'Wat doen wij sectie');
  checkContains(fileLabel, content, 'sollicitatiedossier.nl', 'Live product sollicitatiedossier.nl');
  checkContains(fileLabel, content, '/privacyverklaring', '/privacyverklaring link');
  checkNotContains(fileLabel, content, 'redirect', 'woord "redirect"', true);
  checkNotContains(fileLabel, content, 'dummy', 'woord "dummy"', true);
  checkNotContains(fileLabel, content, 'googletagmanager', 'googletagmanager', true);
}

// 5. _headers & .htaccess
const headers = readText('public/_headers');
checkContains('public/_headers', headers, 'Content-Security-Policy:', 'CSP header');
checkContains('public/_headers', headers, "frame-ancestors 'none'", "frame-ancestors 'none'");
checkContains('public/_headers', headers, 'X-Content-Type-Options: nosniff', 'X-Content-Type-Options');
checkContains('public/_headers', headers, 'Referrer-Policy:', 'Referrer-Policy');
checkContains('public/_headers', headers, '/algemene-voorwaarden/index.html', 'no-cache regel algemene-voorwaarden');
checkContains('public/_headers', headers, '/privacyverklaring/index.html', 'no-cache regel privacyverklaring');
checkNotContains('public/_headers', headers, 'googletagmanager', 'googletagmanager', true);
checkNotContains('public/_headers', headers, 'google-analytics', 'google-analytics', true);
checkNotContains('public/_headers', headers, 'fonts.googleapis.com', 'fonts.googleapis.com', true);

const htaccess = readText('public/.htaccess');
checkNotContains('public/.htaccess', htaccess, 'googletagmanager', 'googletagmanager', true);
checkNotContains('public/.htaccess', htaccess, 'google-analytics', 'google-analytics', true);

// 6. Icons & OG social card
checkFileNonEmpty('public/favicon.svg');
checkFileNonEmpty('public/pwa-192x192.png');
checkFileNonEmpty('public/pwa-512x512.png');
checkFileNonEmpty('public/apple-touch-icon.png');
checkFileNonEmpty('public/og-image.png');

// 7. Dist PWA & prerendered route artifacts (if dist/ exists)
const distDir = path.join(root, 'dist');
if (fs.existsSync(distDir)) {
  if (fs.existsSync(path.join(distDir, 'seo-geo-check.mjs'))) {
    errors.push('dist/seo-geo-check.mjs mag niet in dist/ aanwezig zijn.');
  } else {
    passes.push('dist/: geen seo-geo-check.mjs gelekt in build-uitvoer');
  }

  checkFileNonEmpty('dist/index.html');
  checkFileNonEmpty('dist/404.html');
  checkFileNonEmpty('dist/manifest.webmanifest');
  checkFileNonEmpty('dist/sw.js');
  checkFileNonEmpty('dist/og-image.png');
  checkFileNonEmpty(`dist/${EXPECTED_INDEXNOW_KEY}.txt`);

  const distIndex = readText('dist/index.html');
  const dist404 = readText('dist/404.html');
  const distLlms = readText('dist/llms.txt');
  const distLlmsFull = readText('dist/llms-full.txt');
  checkContains('dist/sw.js', readText('dist/sw.js'), `"index.html",revision:"${crypto.createHash('sha256').update(fs.readFileSync(path.join(root, 'dist/index.html'))).digest('hex').slice(0, 32)}"`, 'dist/sw.js gesynchroniseerde SHA-256-revisie voor dist/index.html');
  checkContains('dist/index.html', distIndex, '42253807', 'KvK-nummer 42253807');
  checkContains('dist/index.html', distIndex, 'NL005618957B22', 'BTW-id NL005618957B22');
  checkContains('dist/index.html', distIndex, '"vatID": "NL005618957B22"', 'JSON-LD vatID');
  checkContains('dist/index.html', distIndex, '"taxID": "NL005618957B22"', 'JSON-LD taxID');
  checkContains('dist/index.html', distIndex, 'sollicitatiedossier.nl', 'dist/index.html sollicitatiedossier.nl');
  checkContains('dist/index.html', distIndex, 'hreflang="x-default" href="https://www.qrispon.nl/"', 'dist/index.html x-default -> .nl');
  checkNotContains('dist/index.html', distIndex, 'hreflang="x-default" href="https://www.qrispon.com', 'dist/index.html verouderde x-default -> .com', true);
  checkContains('dist/404.html', dist404, 'noindex, follow', 'dist/404.html noindex, follow (geen soft-404)');
  checkContains('dist/404.html', dist404, 'sollicitatiedossier.nl', 'dist/404.html sollicitatiedossier.nl link');
  checkContains('dist/llms.txt', distLlms, '42253807', 'KvK-nummer 42253807');
  checkContains('dist/llms.txt', distLlms, 'NL005618957B22', 'BTW-id NL005618957B22');
  checkContains('dist/llms.txt', distLlms, 'sollicitatiedossier.nl', 'dist/llms.txt sollicitatiedossier.nl');
  checkContains('dist/llms-full.txt', distLlmsFull, '42253807', 'KvK-nummer 42253807');
  checkContains('dist/llms-full.txt', distLlmsFull, 'NL005618957B22', 'BTW-id NL005618957B22');
  checkContains('dist/llms-full.txt', distLlmsFull, 'sollicitatiedossier.nl', 'dist/llms-full.txt sollicitatiedossier.nl');

  for (const [relHtml, expectedPath, expectedTitleNeedle] of [
    ['dist/algemene-voorwaarden/index.html', '/algemene-voorwaarden', 'Algemene Voorwaarden'],
    ['dist/privacyverklaring/index.html', '/privacyverklaring', 'Privacyverklaring'],
  ]) {
    const routeHtml = readText(relHtml);
    checkContains(relHtml, routeHtml, `<title>${expectedTitleNeedle}`, `route-specifieke title (${expectedTitleNeedle})`);
    checkContains(
      relHtml,
      routeHtml,
      `<link rel="canonical" href="https://www.qrispon.nl${expectedPath}" />`,
      `self-referencing canonical (${expectedPath})`,
    );
    checkContains(
      relHtml,
      routeHtml,
      `property="og:url" content="https://www.qrispon.nl${expectedPath}"`,
      `og:url (${expectedPath})`,
    );
    checkContains(
      relHtml,
      routeHtml,
      `hreflang="nl-NL" href="https://www.qrispon.nl${expectedPath}"`,
      `hreflang nl-NL (${expectedPath})`,
    );
    checkContains(
      relHtml,
      routeHtml,
      `hreflang="x-default" href="https://www.qrispon.nl${expectedPath}"`,
      `hreflang x-default -> .nl (${expectedPath})`,
    );
  }
}

console.log(`SEO/GEO check: ${passes.length} geslaagd, ${errors.length} fouten.`);
if (errors.length > 0) {
  for (const err of errors) {
    console.error(`  [FOUT] ${err}`);
  }
  process.exit(1);
}
console.log('Alle SEO-, GEO-, PWA- en security-headercontroles zijn geslaagd.');
