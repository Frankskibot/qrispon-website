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
const comOrigin = 'https://www.qrispon.com';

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
  const comUrl = `${comOrigin}${routeSuffix}`;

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
    `<link rel="alternate" hreflang="x-default" href="${escapeAttr(comUrl)}" />`,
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

// Zorg dat root index.html altijd zelfverwijzende canonical + reciproke hreflang (nl-NL -> .nl, x-default -> .com) heeft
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
            daaraan gekoppelde eigen-domein applicaties, waaronder Opleverbewijs (opleverbewijs.nl).
          </p>
          <ul>
            <li><strong>Artikel 1 — Identiteit:</strong> Qrispon, KvK 42253807, BTW-id NL005618957B22, contact@qrispon.nl.</li>
            <li><strong>Artikel 2 — Oriënterend karakter &amp; eigen verificatieplicht:</strong> Geen gecertificeerd, juridisch of fiscaal advies.</li>
            <li><strong>Artikel 3 — Gratis basisdeel, eenmalige aankoop &amp; abonnement:</strong> Transparante prijzen, herroepingsrecht en jaarlijkse CBS CPI-indexering.</li>
            <li><strong>Artikel 4–8 — Updates, aansprakelijkheid, overmacht, intellectueel eigendom, AVG (EU-opslag eu-west-1) en Nederlands recht.</strong></li>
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
            <li><strong>Gratis lokaal gebruik:</strong> Dossiers blijven op uw eigen toestel (IndexedDB / localStorage).</li>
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

console.log(
  `Prerender gereed (${selfOrigin}): root + ${SUB_ROUTES.map((r) => `${r.dirName}/index.html`).join(', ')}`,
);
