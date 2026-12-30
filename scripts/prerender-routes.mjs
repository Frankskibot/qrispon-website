import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const args = process.argv.slice(2);

function getArgValue(prefix) {
  const match = args.find((arg) => arg.startsWith(prefix));
  return match ? match.slice(prefix.length) : null;
}

const outDir = path.resolve(root, getArgValue('--dir=') || 'dist');
const selfOrigin = (getArgValue('--origin=') || 'https://www.qrispon.nl').replace(/\/+$/, '');
const nlOrigin = 'https://www.qrispon.nl';

const indexPath = path.join(outDir, 'index.html');
if (!fs.existsSync(indexPath)) {
  console.error(`Kan ${indexPath} niet vinden. Voer eerst vite build uit.`);
  process.exit(1);
}

// Voorkom dat verificatiescripts per ongeluk in dist/ blijven staan
const straySeoCheck = path.join(outDir, 'seo-geo-check.mjs');
if (fs.existsSync(straySeoCheck)) {
  fs.unlinkSync(straySeoCheck);
}

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function escapeAttr(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
}

function replaceOrThrow(html, regex, replacement, label) {
  if (!regex.test(html)) {
    throw new Error(`Kon ${label} niet bijwerken in HTML.`);
  }
  return html.replace(regex, replacement);
}

function applyHeadMeta(baseHtml, routeMeta) {
  const routeSuffix = routeMeta.routePath;
  const canonicalUrl = `${selfOrigin}${routeSuffix}`;
  const nlUrl = `${nlOrigin}${routeSuffix}`;

  let html = baseHtml;
  html = replaceOrThrow(
    html,
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(routeMeta.title)}</title>`,
    '<title>',
  );
  html = replaceOrThrow(
    html,
    /<meta\s+name="description"[\s\S]*?content="[^"]*"\s*\/>/i,
    `<meta\n      name="description"\n      content="${escapeAttr(routeMeta.description)}"\n    />`,
    'meta description',
  );
  html = replaceOrThrow(
    html,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/i,
    `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`,
    'canonical',
  );
  html = replaceOrThrow(
    html,
    /<link\s+rel="alternate"\s+hreflang="nl-NL"\s+href="[^"]*"\s*\/>/i,
    `<link rel="alternate" hreflang="nl-NL" href="${escapeAttr(nlUrl)}" />`,
    'hreflang nl-NL',
  );
  html = replaceOrThrow(
    html,
    /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/>/i,
    `<link rel="alternate" hreflang="x-default" href="${escapeAttr(nlUrl)}" />`,
    'hreflang x-default',
  );
  html = replaceOrThrow(
    html,
    /<meta\s+property="og:title"[\s\S]*?content="[^"]*"\s*\/>/i,
    `<meta\n      property="og:title"\n      content="${escapeAttr(routeMeta.title)}"\n    />`,
    'og:title',
  );
  html = replaceOrThrow(
    html,
    /<meta\s+property="og:description"[\s\S]*?content="[^"]*"\s*\/>/i,
    `<meta\n      property="og:description"\n      content="${escapeAttr(routeMeta.description)}"\n    />`,
    'og:description',
  );
  html = replaceOrThrow(
    html,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`,
    'og:url',
  );
  html = replaceOrThrow(
    html,
    /<meta\s+name="twitter:title"[\s\S]*?content="[^"]*"\s*\/>/i,
    `<meta\n      name="twitter:title"\n      content="${escapeAttr(routeMeta.title)}"\n    />`,
    'twitter:title',
  );
  html = replaceOrThrow(
    html,
    /<meta\s+name="twitter:description"[\s\S]*?content="[^"]*"\s*\/>/i,
    `<meta\n      name="twitter:description"\n      content="${escapeAttr(routeMeta.description)}"\n    />`,
    'twitter:description',
  );

  if (routeMeta.noscriptHtml) {
    html = replaceOrThrow(
      html,
      /<noscript>[\s\S]*?<\/noscript>/i,
      `<noscript>\n${routeMeta.noscriptHtml}\n    </noscript>`,
      '<noscript>',
    );
  }

  return html;
}

const rootHtmlRaw = fs.readFileSync(indexPath, 'utf8');

// Zorg dat root index.html altijd zelfverwijzende canonical + reciproke hreflang (nl-NL + x-default -> .nl) heeft
const normalizedRootHtml = applyHeadMeta(rootHtmlRaw, {
  routePath: '/',
  title: 'Qrispon — Privacy-by-Design Product Studio & Tool-Hub',
  description:
    'Qrispon ontwikkelt lichte, EU-conforme webapps en zakelijke platforms op eigen domeinen. 100% cookieloos, Privacy by Design en direct inzetbaar voor bedrijven, partners en particulieren.',
  noscriptHtml: null,
});
fs.writeFileSync(indexPath, normalizedRootHtml, 'utf8');

const SUB_ROUTES = [
  {
    dirName: 'algemene-voorwaarden',
    routePath: '/algemene-voorwaarden',
    title: 'Algemene Voorwaarden — Qrispon',
    description:
      'Algemene voorwaarden van Qrispon (KvK 42253807, BTW-id NL005618957B22) voor zakelijke jaarcontracten, B2B2C-partners en particuliere tools op eigen domeinen.',
    noscriptHtml: `      <main>
        <section>
          <h1>Algemene Voorwaarden — Qrispon</h1>
          <p>
            Van toepassing op het gebruik van Qrispon (${selfOrigin}/, KvK 42253807, BTW-id NL005618957B22) en de
            daaraan gekoppelde eigen-domein applicaties, waaronder Opleverbewijs (opleverbewijs.nl) en
            Sollicitatiedossier.nl (sollicitatiedossier.nl).
          </p>
          <ul>
            <li><strong>Artikel 1 — Identiteit:</strong> Qrispon, KvK 42253807, BTW-id NL005618957B22, contact@qrispon.nl.</li>
            <li><strong>Artikel 2 — Oriënterend karakter &amp; eigen verificatieplicht:</strong> Geen gecertificeerd, juridisch of fiscaal advies.</li>
            <li><strong>Artikel 3 — Gratis basisdeel, eenmalige aankoop &amp; abonnement:</strong> Transparante prijzen, herroepingsrecht en jaarlijkse CBS CPI-indexering.</li>
            <li><strong>Artikel 4–8 — Updates, aansprakelijkheid, overmacht, intellectueel eigendom, AVG (EU-opslag eu-west-1, art. 28 verwerkersbepalingen Opleverbewijs vs. 100% lokaal Sollicitatiedossier.nl) en Nederlands recht.</strong></li>
          </ul>
        </section>
        <footer>
          <p>
            Qrispon · KvK 42253807 · BTW-id NL005618957B22 · <a href="/">Overzicht</a> ·
            <a href="/privacyverklaring">Privacyverklaring</a> · <a href="/llms.txt">LLMs Context</a>
          </p>
        </footer>
      </main>`,
  },
  {
    dirName: 'privacyverklaring',
    routePath: '/privacyverklaring',
    title: 'Privacyverklaring (AVG & SOC 2) — Qrispon',
    description:
      'Privacyverklaring van Qrispon (KvK 42253807): 100% cookieloos, 0-storage EU-telemetrie in Ierland (eu-west-1), dataminimalisatie en directe AVG-rechten.',
    noscriptHtml: `      <main>
        <section>
          <h1>Privacyverklaring (AVG &amp; SOC 2) — Qrispon</h1>
          <p>
            Qrispon (KvK 42253807, BTW-id NL005618957B22, contact@qrispon.nl) ontwerpt alle webapps volgens Privacy by Design
            en dataminimalisatie. 100% cookieloos, geen advertentietrackers en EU-datarezidentie in Ierland (eu-west-1).
          </p>
          <ul>
            <li><strong>0-storage paginameting:</strong> Zonder cookies, IP-opslag of browseropslag.</li>
            <li><strong>Gratis lokaal gebruik &amp; cookiemeldingen:</strong> Dossiers blijven op uw eigen toestel (IndexedDB / localStorage), inclusief Sollicitatiedossier.nl (sollicitatiedossier.nl), SPLIT // DECISION (splitdecision.nl, zero-account &amp; zero-PII entitlements) en Opleverbewijs (opleverbewijs.nl) met transparante eerste-bezoek opslagmelding en 0 trackingcookies.</li>
            <li><strong>Betaalde EU-cloud &amp; AVG-rechten:</strong> Supabase EU (eu-west-1), EXIF/GPS-verwijdering, directe export en verwijdering (Art. 15–20 AVG).</li>
          </ul>
        </section>
        <footer>
          <p>
            Qrispon · KvK 42253807 · BTW-id NL005618957B22 · <a href="/">Overzicht</a> ·
            <a href="/algemene-voorwaarden">Algemene voorwaarden</a> · <a href="/llms.txt">LLMs Context</a>
          </p>
        </footer>
      </main>`,
  },
];

for (const route of SUB_ROUTES) {
  const routeDir = path.join(outDir, route.dirName);
  fs.mkdirSync(routeDir, { recursive: true });
  const html = applyHeadMeta(normalizedRootHtml, route);
  fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf8');
}

const notFoundHtml = `<!doctype html>
<html lang="nl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <meta
      http-equiv="Content-Security-Policy"
      content="default-src 'self'; script-src 'none'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; base-uri 'self'; form-action 'self'; object-src 'none';"
    />
    <meta name="robots" content="noindex, follow" />
    <meta name="theme-color" content="#F8FAFC" />
    <title>Pagina niet gevonden (404) — Qrispon</title>
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <style>
      :root { color-scheme: light; }
      body {
        margin: 0;
        min-height: 100vh;
        display: grid;
        place-items: center;
        padding: 24px;
        background: #F8FAFC;
        color: #0F172A;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        line-height: 1.6;
      }
      main {
        width: 100%;
        max-width: 620px;
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        border-radius: 16px;
        padding: 32px;
        box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
      }
      .badge {
        display: inline-block;
        font-size: 13px;
        font-weight: 700;
        color: #0052CC;
        background: #EFF6FF;
        border: 1px solid #BFDBFE;
        border-radius: 999px;
        padding: 4px 12px;
      }
      h1 { margin: 16px 0 8px; font-size: 28px; line-height: 1.2; }
      p { margin: 0 0 20px; color: #475569; }
      .actions { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 24px; }
      .btn {
        display: inline-flex;
        align-items: center;
        min-height: 44px;
        padding: 10px 18px;
        border-radius: 10px;
        font-weight: 600;
        text-decoration: none;
      }
      .btn-primary { background: #0052CC; color: #FFFFFF; }
      .btn-secondary { background: #F1F5F9; color: #0F172A; border: 1px solid #CBD5E1; }
      footer { border-top: 1px solid #E2E8F0; padding-top: 16px; font-size: 14px; color: #64748B; }
      footer a { color: #0052CC; text-decoration: none; }
      footer a:hover { text-decoration: underline; }
    </style>
  </head>
  <body>
    <main>
      <span class="badge">Foutcode 404</span>
      <h1>Pagina niet gevonden</h1>
      <p>
        De opgevraagde pagina op qrispon.nl bestaat niet of is verplaatst. Ga terug naar het overzicht van Qrispon.
      </p>
      <div class="actions">
        <a class="btn btn-primary" href="/">Naar Qrispon overzicht</a>
        <a class="btn btn-secondary" href="https://opleverbewijs.nl/">Bekijk Opleverbewijs</a>
        <a class="btn btn-secondary" href="https://sollicitatiedossier.nl/">Bekijk Sollicitatiedossier.nl</a>
        <a class="btn btn-secondary" href="https://splitdecision.nl/">Bekijk SPLIT // DECISION</a>
      </div>
      <footer>
        Qrispon · KvK 42253807 · BTW-id NL005618957B22 ·
        <a href="/algemene-voorwaarden">Algemene voorwaarden</a> ·
        <a href="/privacyverklaring">Privacyverklaring</a>
      </footer>
    </main>
  </body>
</html>
`;

fs.writeFileSync(path.join(outDir, '404.html'), notFoundHtml, 'utf8');

// Synchroniseer de Workbox precache-revisie van index.html na post-build head/meta-normalisatie
const swPath = path.join(outDir, 'sw.js');
if (fs.existsSync(swPath)) {
  const indexRevision = crypto
    .createHash('sha256')
    .update(fs.readFileSync(indexPath))
    .digest('hex')
    .slice(0, 32);
  const swContent = fs.readFileSync(swPath, 'utf8');
  const updatedSw = swContent.replace(
    /\{url:"index\.html",revision:"[0-9a-f]{32,64}"\}/,
    `{url:"index.html",revision:"${indexRevision}"}`,
  );
  if (updatedSw !== swContent) {
    fs.writeFileSync(swPath, updatedSw, 'utf8');
  }
}

console.log(
  `Prerender gereed (${selfOrigin}): root + ${SUB_ROUTES.map((r) => `${r.dirName}/index.html`).join(', ')}, 404.html`,
);
