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

// 1. index.html
const indexHtml = readText('index.html');
checkContains('index.html', indexHtml, '<html lang="nl">', 'lang="nl"');
checkContains('index.html', indexHtml, '<title>', '<title>');
checkContains('index.html', indexHtml, 'name="description"', 'meta description');
checkContains('index.html', indexHtml, 'rel="canonical" href="https://www.qrispon.nl/"', 'canonical URL');
checkContains('index.html', indexHtml, 'hreflang="nl-NL"', 'hreflang nl-NL');
checkContains('index.html', indexHtml, 'hreflang="en"', 'hreflang en');
checkContains('index.html', indexHtml, 'hreflang="x-default"', 'hreflang x-default');
checkContains('index.html', indexHtml, 'property="og:title"', 'Open Graph title');
checkContains('index.html', indexHtml, 'name="twitter:card"', 'Twitter card');
checkContains('index.html', indexHtml, 'application/ld+json', 'JSON-LD blok');
checkContains('index.html', indexHtml, '"Organization"', 'JSON-LD Organization');
checkContains('index.html', indexHtml, '"WebSite"', 'JSON-LD WebSite');
checkContains('index.html', indexHtml, '"SoftwareApplication"', 'JSON-LD SoftwareApplication');
checkContains('index.html', indexHtml, '"FAQPage"', 'JSON-LD FAQPage');
checkContains('index.html', indexHtml, 'href="https://www.qrispon.nl/llms.txt"', 'LLMs context link');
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
checkContains('public/sitemap.xml', sitemap, 'https://www.qrispon.com/', 'EN alternate');
checkContains('public/sitemap.xml', sitemap, 'xhtml:link', 'xhtml:link hreflang');

// 3b. _redirects
const redirects = readText('public/_redirects');
checkContains('public/_redirects', redirects, '/* /index.html 200', 'SPA fallback voor /algemene-voorwaarden');

// 4. llms.txt & llms-full.txt
checkFileNonEmpty('public/llms.txt');
checkFileNonEmpty('public/llms-full.txt');
const llmsTxt = readText('public/llms.txt');
checkContains('public/llms.txt', llmsTxt, '42253807', 'KvK-nummer 42253807 in llms.txt');

// 5. _headers
const headers = readText('public/_headers');
checkContains('public/_headers', headers, 'Content-Security-Policy:', 'CSP header');
checkContains('public/_headers', headers, "frame-ancestors 'none'", "frame-ancestors 'none'");
checkContains('public/_headers', headers, 'X-Content-Type-Options: nosniff', 'X-Content-Type-Options');
checkContains('public/_headers', headers, 'Referrer-Policy:', 'Referrer-Policy');

// 6. Icons
checkFileNonEmpty('public/favicon.svg');
checkFileNonEmpty('public/pwa-192x192.png');
checkFileNonEmpty('public/pwa-512x512.png');
checkFileNonEmpty('public/apple-touch-icon.png');

// 7. Dist PWA artifacts (if dist/ exists)
const distDir = path.join(root, 'dist');
if (fs.existsSync(distDir)) {
  checkFileNonEmpty('dist/index.html');
  checkFileNonEmpty('dist/manifest.webmanifest');
  checkFileNonEmpty('dist/sw.js');
}

console.log(`SEO/GEO check: ${passes.length} geslaagd, ${errors.length} fouten.`);
if (errors.length > 0) {
  for (const err of errors) {
    console.error(`  [FOUT] ${err}`);
  }
  process.exit(1);
}
console.log('Alle SEO-, GEO-, PWA- en security-headercontroles zijn geslaagd.');
