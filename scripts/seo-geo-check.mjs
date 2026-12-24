import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const passes = [];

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
checkContains('index.html', indexHtml, 'hreflang="nl-NL"', 'hreflang nl-NL');
checkContains('index.html', indexHtml, 'hreflang="x-default"', 'hreflang x-default');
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
checkContains('index.html', indexHtml, '/privacyverklaring', '<noscript> link naar /privacyverklaring');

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

// 3. sitemap.xml
const sitemap = readText('public/sitemap.xml');
checkContains('public/sitemap.xml', sitemap, 'https://www.qrispon.nl/', 'NL locatie');
checkContains('public/sitemap.xml', sitemap, 'https://www.qrispon.nl/algemene-voorwaarden', 'NL algemene-voorwaarden');
checkContains('public/sitemap.xml', sitemap, 'https://www.qrispon.nl/privacyverklaring', 'NL privacyverklaring');
checkContains('public/sitemap.xml', sitemap, 'hreflang="nl-NL"', 'hreflang nl-NL');
checkContains('public/sitemap.xml', sitemap, 'hreflang="x-default"', 'hreflang x-default');
checkContains('public/sitemap.xml', sitemap, 'xhtml:link', 'xhtml:link hreflang');
checkNotContains('public/sitemap.xml', sitemap, 'hreflang="en"', 'tegenstrijdige hreflang="en"', true);

// 3b. _redirects
const redirects = readText('public/_redirects');
checkContains('public/_redirects', redirects, '/* /index.html 200', 'SPA fallback voor /algemene-voorwaarden en /privacyverklaring');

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
checkNotContains('public/_headers', headers, 'googletagmanager', 'googletagmanager', true);
checkNotContains('public/_headers', headers, 'google-analytics', 'google-analytics', true);

const htaccess = readText('public/.htaccess');
checkNotContains('public/.htaccess', htaccess, 'googletagmanager', 'googletagmanager', true);
checkNotContains('public/.htaccess', htaccess, 'google-analytics', 'google-analytics', true);

// 6. Icons & OG social card
checkFileNonEmpty('public/favicon.svg');
checkFileNonEmpty('public/pwa-192x192.png');
checkFileNonEmpty('public/pwa-512x512.png');
checkFileNonEmpty('public/apple-touch-icon.png');
checkFileNonEmpty('public/og-image.png');

// 7. Dist PWA artifacts (if dist/ exists)
const distDir = path.join(root, 'dist');
if (fs.existsSync(distDir)) {
  checkFileNonEmpty('dist/index.html');
  checkFileNonEmpty('dist/manifest.webmanifest');
  checkFileNonEmpty('dist/sw.js');
  checkFileNonEmpty('dist/og-image.png');
  const distIndex = readText('dist/index.html');
  const distLlms = readText('dist/llms.txt');
  const distLlmsFull = readText('dist/llms-full.txt');
  checkContains('dist/index.html', distIndex, '42253807', 'KvK-nummer 42253807');
  checkContains('dist/index.html', distIndex, 'NL005618957B22', 'BTW-id NL005618957B22');
  checkContains('dist/index.html', distIndex, '"vatID": "NL005618957B22"', 'JSON-LD vatID');
  checkContains('dist/index.html', distIndex, '"taxID": "NL005618957B22"', 'JSON-LD taxID');
  checkContains('dist/llms.txt', distLlms, '42253807', 'KvK-nummer 42253807');
  checkContains('dist/llms.txt', distLlms, 'NL005618957B22', 'BTW-id NL005618957B22');
  checkContains('dist/llms-full.txt', distLlmsFull, '42253807', 'KvK-nummer 42253807');
  checkContains('dist/llms-full.txt', distLlmsFull, 'NL005618957B22', 'BTW-id NL005618957B22');
}

console.log(`SEO/GEO check: ${passes.length} geslaagd, ${errors.length} fouten.`);
if (errors.length > 0) {
  for (const err of errors) {
    console.error(`  [FOUT] ${err}`);
  }
  process.exit(1);
}
console.log('Alle SEO-, GEO-, PWA- en security-headercontroles zijn geslaagd.');
