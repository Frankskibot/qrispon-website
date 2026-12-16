# Qrispon Website

> **Eenvoudige apps, direct doelgericht** — Heldere software voor elke dag en maatschappelijk nut.

Dit is de officiële centrale tool-hub en Progressive Web App (PWA) van **Qrispon** (`https://www.qrispon.nl/` & `https://www.qrispon.com/`), waar losse web- en mobiele applicaties op hun eigen websites direct vindbaar en bereikbaar zijn.

## Kenmerken
- **Licht & Privacy-vriendelijk**: Gebouwd met React 19, TypeScript (strict), Vite en Tailwind CSS v4. Geen advertentie-trackers, self-hosted lettertypen (`@fontsource`), en GA4 Consent Mode v2 standaard op `denied`.
- **Offline-first PWA**: Volledig installeerbaar op Windows, Android en iOS dankzij `vite-plugin-pwa` (Workbox `generateSW`), een Web App Manifest en lokale browseropslag.
- **Centrale Tool-Hub & Snelle Zoekfunctie (`⌘K`)**: Direct zoeken en filteren op *Maatschappelijk nut*, *Dagelijks leven* en *Mobiel & PWA*, met per tool een eigen website-adres.
- **SEO & GEO geoptimaliseerd**: Inclusief `robots.txt` (o.a. Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot), `sitemap.xml` met `hreflang`, `llms.txt`, `llms-full.txt` en JSON-LD (`Organization`, `WebSite`, `SoftwareApplication`, `FAQPage`).

## Lokaal ontwikkelen (Windows PowerShell)

```powershell
$env:PATH = "C:\Program Files\nodejs;" + $env:PATH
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
Je kunt alle controles (`lint`, `typecheck`, `test`, `security:audit`, `build`, `seo:check`) ook kosteloos uitvoeren in Google Colab op de gratis CPU-tier:

[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/Frankskibot/qrispon-website/blob/main/colab/cloud_runner.ipynb)

1. Open [colab/cloud_runner.ipynb](https://colab.research.google.com/github/Frankskibot/qrispon-website/blob/main/colab/cloud_runner.ipynb) direct in Google Colab (of upload het `.ipynb`-bestand handmatig).
2. Kies **Runtime -> Runtime type wijzigen -> CPU** (gratis tier, €0).
3. Laat `REPO_URL` op `https://github.com/Frankskibot/qrispon-website.git` staan (of upload een ZIP) en voer de cellen uit.

## Documentatie
- [Kostenverklaring (€0)](docs/KOSTENVERKLARING.md)
- [GA4 & Consent Mode v2 Setup](docs/GA4_SETUP_NL_COM.md)
- [Beveiligingsauditrapport](docs/SECURITY_AUDIT_RAPPORT.md)
