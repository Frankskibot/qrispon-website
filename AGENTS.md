---
description: Portfolio-sync, Workbox/404 CI-behoud, Bento-layout en security/git-hygiëne voor qrispon-website (www.qrispon.nl).
---

# Qrispon Website (`qrispon-website`) — Workspace Rules

1. **Live-Product Portfolio & Legal/SEO/GEO Sync:**
   Wanneer een nieuw product live gaat (of wijzigt) op `www.qrispon.nl`, werk dan altijd alle gekoppelde bronnen in één keer bij:
   - UI & Data: `src/data/useCases.ts`, `src/components/Hero.tsx` (`STUDIO_TABS`, categorie-subtitel, meervoud `live product`/`live producten`), `src/components/Footer.tsx`.
   - Juridisch & Compliance: `src/components/PrivacyPage.tsx` (inclusief eventuele Art. 9 AVG-, open-data- en betalings-/cookie-nuances), `src/components/TermsPage.tsx`, `src/components/LegalModals.tsx` — altijd in lijn met het compliance-dossier van de betreffende app en met `KvK 42253807` / `BTW-id NL005618957B22`.
   - SEO/GEO & Tests: `src/data/faq.ts` (houd de exacte 5 vragen 1-op-1 gelijk met `index.html` JSON-LD `FAQPage`), `index.html` (`<noscript>`), `public/llms.txt`, `public/llms-full.txt`, `public/sitemap.xml`, `README.md`, `scripts/prerender-routes.mjs`, `scripts/seo-geo-check.mjs` en `src/__tests__/app.test.tsx`.

2. **Post-Build Prerender, Workbox `sw.js` & `404.html` CI-Bewaking:**
   - Omdat `scripts/prerender-routes.mjs` `dist/index.html` na `vite build` normaliseert, moet de script-uitvoering altijd eindigen met het synchroniseren van de MD5-revisiehash van `dist/index.html` in `dist/sw.js` (gecontroleerd door `scripts/seo-geo-check.mjs`).
   - Overschrijf `dist/404.html` in `.github/workflows/deploy-pages.yml` **nooit** met `cp dist/index.html dist/404.html` (`dist/404.html` moet `noindex, follow` en `script-src 'none'` behouden), en houd `npm run seo:check` actief in de build/deploy-pipeline.

3. **Bento-Grid Layout op Smalle Kaarten (`UseCasesSection.tsx`):**
   - Houd het `Live product`-label op `whitespace-nowrap shrink-0` zodat het nooit over twee regels breekt.
   - Stapel de primaire link (`Open <hostLabel>`) en `Specificaties`-knop verticaal op niet-uitgelichte (`!featured`) kaarten zodat lange domeinnamen (zoals `sollicitatiedossier.nl`) nooit tegen of over de rechterkaartrand drukken op 3-koloms desktopschermen.

4. **Git-Hygiëne, `.com`-Alias & Hosting-Headers:**
   - Stage wijzigingen in `qrispon-website` selectief per bestand (gebruik nooit blind `git add .` zolang lokale ongetrackte asset-/campagnemappen zoals `docs/social-media/` aanwezig zijn).
   - `www.qrispon.com` (`C:\Users\frank\Projecten\qrispon-com`) blijft een minimale `noindex, follow` 301-alias naar `https://www.qrispon.nl/` — spiegel nooit een tweede `dist/`-bundel naar `qrispon-com`.
   - GitHub Pages negeert `public/_headers` en `public/.htaccess`: onderdruk openstaande live HTTP-headerbevindingen (CSP/HSTS/XFO/XCTO/Referrer-Policy/Permissions-Policy) nooit in de Security Monitor, maar escaleer ze als `manual_action_required` voor Cloudflare Response Header Transform Rules of Netlify-hosting.
