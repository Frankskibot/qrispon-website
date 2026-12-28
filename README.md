# Qrispon Studio & Tool-Hub (Alternatief)

> **Privacy-by-Design Product Studio & Tool-Hub** — Gerichte software zonder ruis, voor zakelijke schaal, B2B2C-partners en dagelijks gebruik.

Dit project is het alternatieve ontwerp voor de centrale studio- en tool-hub van **Qrispon** (`https://www.qrispon.nl/` & `https://www.qrispon.com/`, KvK `42253807`, BTW-id `NL005618957B22`).

## Kenmerken
- **Dual-Track Positionering**: Gelijkwaardige ingang voor zowel zakelijke jaarcontracten & B2B2C-partners (o.a. `Opleverbewijs`, `Sollicitatiedossier.nl` Coach, GACS, Netcongestie) als dagelijkse en maatschappelijke tools (waaronder `Sollicitatiedossier.nl` op `sollicitatiedossier.nl`).
- **100% Cookieloos & EU Privacy by Design**: Gebouwd met React 19, TypeScript (strict), Vite en Tailwind CSS v4. Geen Google Analytics, geen advertentietrackers, geen blokkerende cookiebanner, self-hosted lettertypen (`@fontsource`), en een lichte 0-storage first-party EU-paginameting (Supabase Ierland `eu-west-1`, `credentials: 'omit'`, zonder cookies, IP-opslag of URL-queryparameters).
- **Editorial Light & Instrument Dark**: WCAG 2.1 AA contrast (`>= 4,5:1`) in zowel het lichte standaardthema als de donkere modus.
- **Offline-first PWA**: Installeerbaar op Windows, Android en iOS via `vite-plugin-pwa` (Workbox `generateSW`), inclusief Web App Manifest en online/offline statusbadge.
- **SEO & GEO geoptimaliseerd**: Inclusief `robots.txt`, `sitemap.xml` met `hreflang`, `llms.txt`, `llms-full.txt` en JSON-LD (`Organization`, `WebSite`, `SoftwareApplication`, `FAQPage`).

## Lokaal ontwikkelen (Windows PowerShell 5.1)

```powershell
npm.cmd install
npm.cmd run dev
```

### Beschikbare scripts
- `npm.cmd run dev` — Start lokale ontwikkelserver
- `npm.cmd run typecheck` — TypeScript controle (`tsc -b`)
- `npm.cmd run lint` — ESLint controle
- `npm.cmd run test` — Unit- en componenttests via Vitest
- `npm.cmd run security:audit` — Controleert productiedependencies op kwetsbaarheden
- `npm.cmd run build` — Bouwt `dist/` inclusief PWA Service Worker
- `npm.cmd run seo:check` — Valideert SEO-, GEO-, PWA- en headerbestanden

## Cloud verificatie via Google Colab (€0 Free CPU Tier)
Alle controles (`lint`, `typecheck`, `test`, `security:audit`, `build`, `seo:check`) kunnen ook kosteloos worden uitgevoerd via [colab/cloud_runner.ipynb](colab/cloud_runner.ipynb) op Google Colab's gratis CPU-tier (€ 0, geen PII of secrets).
