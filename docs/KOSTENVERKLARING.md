# Kostenverklaring — Qrispon Website (€0 / Volledig Gratis)

Alle onderdelen van de Qrispon-website en ontwikkelstraat zijn gekozen en ingericht op **€0 kosten**, zonder betaalde licenties, abonnementen, API-credits of commerciële clouddiensten.

## Overzicht van gebruikte software & diensten

| Onderdeel | Technologie / Pakket | Licentie / Tier | Kosten |
| :--- | :--- | :--- | :--- |
| Frontend framework | React 19 + Vite + TypeScript | MIT / Apache-2.0 | €0 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) | MIT | €0 |
| Validatie | Zod | MIT | €0 |
| Iconen | Lucide React | ISC | €0 |
| Lettertypen (self-hosted) | `@fontsource/plus-jakarta-sans`, `@fontsource/inter` | OFL-1.1 / MIT | €0 |
| PWA & Offline caching | `vite-plugin-pwa` (Workbox `generateSW`) | MIT | €0 |
| Testen & Kwaliteit | Vitest, Testing Library, jsdom, ESLint | MIT | €0 |
| Cloud verificatie | Google Colab (`colab/cloud_runner.ipynb`) | Gratis CPU-tier | €0 |
| Optionele statistiek | Google Analytics 4 (standaard UIT / Consent Mode v2 `denied`) | Gratis standaard-tier | €0 |

## Belangrijke waarborgen
- **Geen externe betaalde API's**: De centrale tool-hub, zoekfilters en het AVG-vriendelijke contactformulier werken 100% lokaal in de browser.
- **Geen Google Fonts CDN-kosten of tracking**: Alle lettertypen worden meegebundeld via `@fontsource`.
- **Statische hosting**: De `dist/`-output en `public/_headers` zijn direct inzetbaar op gratis statische hosting (zoals Cloudflare Pages of Netlify Free Tier).
