# Beveiligings-, Privacy- & Kwaliteitsauditrapport — Qrispon Website

**Project:** Qrispon Website (`qrispon-website`, v1.0.0)  
**Doelmap:** `C:\Users\frank\OneDrive\Desktop\Qrispon\Website`  
**Auditdatum:** 16 december 2026  
**Auditor:** `security-auditor` (onafhankelijke 2-ronden audit)  
**Eindstatus:** **GOEDGEKEURD / GEEN OPENSTAANDE RISICO'S**

---

## 1. Rolscheidingsverklaring

Om belangenverstrengeling uit te sluiten is binnen deze opdracht strikte functiescheiding gehanteerd:

- **Ontwikkeling (`builder-core` & `builder-ui`):** Verantwoordelijk voor architectuur, configuratie, build/PWA-setup, SEO/GEO, styling, data, validatie, UI-componenten en geautomatiseerde tests (`src/`, `index.html`, `public/`, `scripts/`, `colab/`, `package.json`, `vite.config.ts`).
- **Onafhankelijke audit (`security-auditor`):** Heeft **nul** applicatiebroncode, configuratiebestanden, testbestanden of build-scripts geschreven of gewijzigd. De `security-auditor` heeft uitsluitend broncode en build-output gelezen, statische patroonscans uitgevoerd, de volledige verificatiesuite zelfstandig gedraaid na de laatste bouwwijziging en uitsluitend dit rapport (`docs/SECURITY_AUDIT_RAPPORT.md`) opgesteld.

---

## 2. Ronde 1 — Statische & Architecturale Audit

### 2.1 Gecontroleerde bestanden en paden
- **Beveiligingsheaders & CSP:** `index.html`, `public/_headers`
- **Consent & Analytics:** `src/lib/consent.ts`, `src/lib/analytics.ts`, `src/config/site.ts`, `src/App.tsx`
- **Invoervalidatie & Sanitisatie:** `src/lib/validation.ts`
- **Interactieve UI-componenten:** `src/components/Header.tsx`, `src/components/CoreSimulator.tsx`, `src/components/UseCasesSection.tsx`, `src/components/ContactSection.tsx`, `src/components/CookieBanner.tsx`, `src/components/LegalModals.tsx`
- **Build & Dependencies:** `package.json`, `vite.config.ts`, `src/main.tsx`
- **Patroonscan:** Volledige scan over `src/**/*.ts`, `src/**/*.tsx` en `index.html`

### 2.2 Onderzoekspunten & Verificatie
| Controlepunt | Bevinding / Bewijs | Risico |
| :--- | :--- | :--- |
| **XSS-sinks (`dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `document.write`, `eval`, `new Function`)** | 0 treffers in `src/` en `index.html`. Alle gebruikersinvoer wordt via React-tekstnodes gerenderd. | Geen |
| **Open redirects & onveilige URL/mailto-afhandeling** | Geen `window.open` of directe `location.href`-toewijzingen. `buildSafeMailtoHref` (`src/lib/validation.ts:86-98`) valideert ontvanger via `z.string().email()`, stript control-karakters, begrenst lengte (onderwerp 120, body 1500) en codeert met `encodeURIComponent`. | Geen |
| **Externe links (`target="_blank"`)** | Enige `target="_blank"`-link (`src/components/LegalModals.tsx:119` naar `autoriteitpersoonsgegevens.nl`) bevat `rel="noopener noreferrer"` (`regel 120`). | Geen |
| **Geëxposeerde secrets / tokens** | Geen hardcoded API-sleutels of tokens. Enige env-variabele is `VITE_GA4_MEASUREMENT_ID` (`src/lib/analytics.ts:20`), strikt gevalideerd met `GA4_ID_REGEX` (`/^G-[A-Z0-9]{6,15}$/`). | Geen |
| **Content Security Policy (CSP) & HTTP-headers** | `index.html:9-12` en `public/_headers:1-8` bevatten strikte CSP (`default-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, geen `'unsafe-inline'` of `'unsafe-eval'` in `script-src`) plus `X-Frame-Options: DENY`, `frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` en `HSTS`. | Geen |
| **GA4 Consent Mode v2 (default-denied)** | `ensureDefaultConsentMode()` (`src/lib/analytics.ts:28-44`) zet `analytics_storage`, `ad_storage`, `ad_user_data` en `ad_personalization` standaard op `'denied'` (`wait_for_update: 500`). `initAnalyticsIfConsented()` (`regel 46-72`) breekt af vóór het aanmaken van het `googletagmanager.com/gtag/js`-scriptelement zolang geen expliciete opt-in bestaat. | Geen |
| **Dependency-kwetsbaarheden (`npm audit --omit=dev`)** | `found 0 vulnerabilities` (exit code 0). | Geen |

### 2.3 Status Ronde 1
**PASS** — 0 Blocker-, 0 High- en 0 Medium-bevindingen.

---

## 3. Ronde 2 — Interactieve Audit, Randgevallen, AVG/NL-EU & Hercontrole

### 3.1 Interactieve invoer, filters, formulieren & randgevallen
1. **Kern-Simulator (`src/components/CoreSimulator.tsx` & `src/lib/validation.ts`):**
   - Vrije invoer wordt geschoond met `sanitizePlainText(val, false)` (stript ASCII-controltekens `0`, `127` en `< 32`) en gevalideerd met `simulatorInputSchema` (min. 3, max. 160 tekens).
   - XSS-payload (`<script>alert(1)</script><img src=x onerror=alert(1)>`) is geverifieerd als letterlijke tekstweergave zonder DOM-injectie.
2. **Toepassingen & Filters (`src/components/UseCasesSection.tsx`):**
   - Domein-, platform- en zoekfilters werken client-side op statische data zonder PII; zoekterm wordt geschoond via `sanitizePlainText(searchTerm, false).slice(0, 80)`.
   - Detailmodal ondersteunt `Escape`-toetsafhandeling en veilige overdracht naar de simulator.
3. **Contact- & Ideeformulier (`src/components/ContactSection.tsx`):**
   - Volledig client-side en lokaal: geen netwerkverzoek, geen backend-opslag.
   - Valideert `naam` (2–80), `organisatie` (max. 80), `categorie` (vaste enum), `bericht` (10–1000) en expliciete checkbox `lokaalAkkoord`.
   - Genereert uitsluitend een kopieerbare samenvatting en een veilig gecodeerde `mailto:`-conceptlink.

### 3.2 AVG / Telecommunicatiewet art. 11.7a & `localStorage`-hygiëne
- **`localStorage`-gebruik (0 PII):**
  - `qrispon_theme` (`src/components/Header.tsx:18,65`): uitsluitend `'light'` of `'dark'`.
  - `qrispon_cookie_consent_v1` (`src/lib/consent.ts:22-27,51,104`): uitsluitend `{ necessary: true, analytics: boolean, updatedAt: string, version: 1 }`, gevalideerd met Zod bij uitlezen.
  - Geen namen, e-mailadressen, formulierinvoer of tracking-ID's in `localStorage` of `sessionStorage`.
- **Cookiebanner-pariteit (`src/components/CookieBanner.tsx`):**
  - Knoppen *"Alleen noodzakelijk"* en *"Alles accepteren"* hebben gelijkwaardige visuele prominentie en aanraakgrootte (`min-h-[44px]`, `border-2 border-[#0066FF]`, gelijke padding en typografie).
  - Granulaire voorkeuren hebben *Privacyvriendelijke statistieken (GA4)* standaard **UIT** (`analytics: false`).
  - Banner is te allen tijde opnieuw te openen via de footer (*Cookie-instellingen aanpassen*).
- **Wettelijke informatie (`src/components/LegalModals.tsx`):**
  - Bevat Privacyverklaring (AVG art. 13/14 + link naar Autoriteit Persoonsgegevens), Cookieverklaring (Tw art. 11.7a), Colofon / Bedrijfsgegevens (BW 3:15d-vermelding) en Toegankelijkheidsverklaring (WCAG 2.1 AA).

### 3.3 Offline PWA Build Outputs (`dist/`)
- `dist/manifest.webmanifest`: Geldige PWA-manifestconfiguratie aanwezig (`display: "standalone"`, `start_url: "/"`, `lang: "nl"`, 192x192 & 512x512 iconen incl. `maskable`).
- `dist/sw.js` + `dist/workbox-9c191d2f.js`: Workbox service worker gegenereerd met **61 precache entries (1173.33 KiB)** voor offline gebruik.

### 3.4 Hercontrole & Zelfstandig Uitgevoerde Verificatiesuite
Alle commando's zijn na de laatste bouwwijziging onafhankelijk door `security-auditor` uitgevoerd in `C:\Users\frank\OneDrive\Desktop\Qrispon\Website`:

| Commando | Uitkomst | Details |
| :--- | :--- | :--- |
| `npm.cmd run typecheck` (`tsc -b`) | **GESLAAGD** (exit 0) | 0 TypeScript-fouten |
| `npm.cmd run lint` (`eslint .`) | **GESLAAGD** (exit 0) | 0 lint-fouten of waarschuwingen |
| `npm.cmd run test` (`vitest run`) | **GESLAAGD** (exit 0) | `src/__tests__/app.test.tsx`: **6/6 tests geslaagd** (thema-toggle, cookie-consent default-denied & opt-in, Kern-Simulator + XSS-payload, UseCases-filters & modal, Contact-validatie & mailto, Legal-modals) |
| `npm.cmd run build` (`tsc -b && vite build`) | **GESLAAGD** (exit 0) | 1744 modules getransformeerd in 10.58s; `dist/index.html`, `dist/manifest.webmanifest`, `dist/sw.js` (61 precache entries) gegenereerd |
| `npm.cmd run seo:check` (`node scripts/seo-geo-check.mjs`) | **GESLAAGD** (exit 0) | **38 geslaagd, 0 fouten** (SEO, GEO, PWA & security-headers) |
| `npm.cmd audit --omit=dev` | **GESLAAGD** (exit 0) | `found 0 vulnerabilities` |

---

## 4. Eindoordeel & Ondertekening

Alle controles in Ronde 1 en Ronde 2 zijn volledig doorlopen en geverifieerd zonder openstaande bevindingen.

- **Eindstatus:** **GOEDGEKEURD / GEEN OPENSTAANDE RISICO'S**
- **Ondertekend:** `security-auditor` — *Onafhankelijke Beveiligings-, Privacy- & Kwaliteitsaudit, 16 december 2026*


---

## 5. Addendum — Hercontrole na Linear/Raycast-upgrade

**Hercontroledatum:** 16 december 2026  
**Gecontroleerde wijzigingen:** `src/components/CommandPalette.tsx` (nieuw), `src/components/Prism3DHeroVisual.tsx`, `src/components/Hero.tsx`, `src/components/Header.tsx`, `src/components/MissionValues.tsx`, `src/App.tsx`, `src/__tests__/app.test.tsx`.

### 5.1 Beveiligings-, Privacy- & Toegankelijkheidsbevindingen
| Controlepunt | Bevinding / Bewijs | Risico |
| :--- | :--- | :--- |
| **XSS-sinks & statische scan** | Herhaalde scan over `src/**/*.ts`, `src/**/*.tsx` en `index.html` levert **0** treffers voor `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `document.write`, `eval`, `new Function`, `window.open` en `location.href`. Enige `target="_blank"` (`src/components/LegalModals.tsx:119`) behoudt `rel="noopener noreferrer"`. | Geen |
| **`CommandPalette.tsx` invoer & filtering** | Zoekterm wordt geschoond via `sanitizePlainText(query, false).slice(0, 80)` (`regel 120`) en uitsluitend als plaintext React-tekst gerenderd (`{cleanQuery}`, `{item.label}`, `{item.hint}`). Geen HTML-injectie mogelijk. | Geen |
| **Toetsenbord- & focusafhandeling (`CommandPalette.tsx`, `App.tsx`)** | `role="dialog"`, `aria-modal="true"`, `role="listbox"`/`role="option"` met `aria-selected`; focus wordt bij openen naar `#command-palette-search` verplaatst (`regel 137`). Ondersteunt `Ctrl+K` / `⌘K`, `ArrowUp`, `ArrowDown`, `Enter`, `Escape` en sluiten via achtergrondklik. | Geen |
| **Trackers & PII in nieuwe UI-componenten** | `Prism3DHeroVisual.tsx` gebruikt uitsluitend statische voorbeelddata en lokale React-state; `MissionValues.tsx` leest alleen de booleaanse consent-status (`isAnalyticsConsented()`) en `navigator.onLine`. Geen trackers vóór expliciete opt-in en 0 PII in `localStorage`. | Geen |

### 5.2 Zelfstandig Uitgevoerde Verificatiesuite (na upgrade)
| Commando | Uitkomst | Details |
| :--- | :--- | :--- |
| `npm.cmd run typecheck` (`tsc -b`) | **GESLAAGD** (exit 0) | 0 fouten |
| `npm.cmd run lint` (`eslint .`) | **GESLAAGD** (exit 0) | 0 fouten |
| `npm.cmd run test` (`vitest run`) | **GESLAAGD** (exit 0) | `src/__tests__/app.test.tsx`: **8/8 tests geslaagd** (inclusief `CommandPalette` `Ctrl+K`/XSS-filter/`Escape` en interactieve 3D Hero/Bento Grid) |
| `npm.cmd run build` (`tsc -b && vite build`) | **GESLAAGD** (exit 0) | 1745 modules getransformeerd in 7.16s; `dist/index.html`, `dist/manifest.webmanifest`, `dist/sw.js` (61 precache entries, 1187.96 KiB) |
| `npm.cmd run seo:check` (`node scripts/seo-geo-check.mjs`) | **GESLAAGD** (exit 0) | **38 geslaagd, 0 fouten** |
| `npm.cmd audit --omit=dev` | **GESLAAGD** (exit 0) | `found 0 vulnerabilities` |

### 5.3 Eindstatus Hercontrole
- **Eindstatus:** **GOEDGEKEURD / GEEN OPENSTAANDE RISICO'S**
- **Ondertekend:** `security-auditor` — *Onafhankelijke Hercontrole na Linear/Raycast-upgrade, 16 december 2026*


---

## 6. Addendum — Hercontrole na TinyWow-hub herstructurering

**Hercontroledatum:** 16 december 2026  
**Gecontroleerde wijzigingen:** Verwijdering van `CoreSimulator.tsx`, `simulatorScenarios.ts` en `Prism3DHeroVisual.tsx`; ombouw naar centrale tool-hub in `src/lib/validation.ts`, `src/data/useCases.ts`, `src/components/Hero.tsx`, `src/components/UseCasesSection.tsx`, `src/components/CommandPalette.tsx`, `src/components/Header.tsx`, `src/components/MissionValues.tsx`, `src/components/FaqGeoSection.tsx`, `src/config/site.ts`, `src/App.tsx`, `index.html` en `src/__tests__/app.test.tsx`.

### 6.1 Beveiligings-, URL- & Hygiënebevindingen
| Controlepunt | Bevinding / Bewijs | Risico |
| :--- | :--- | :--- |
| **Verwijdering dode simulator-code** | `Test-Path` op `src/components/CoreSimulator.tsx`, `src/data/simulatorScenarios.ts` en `src/components/Prism3DHeroVisual.tsx` geeft driemaal `False`. Patroonscan naar deze symbolen in `src/` en `index.html` geeft **0** treffers. | Geen |
| **`isSafeHttpsUrl` (`src/lib/validation.ts:93-100`)** | Parst via `new URL(url.trim())` en vereist strikt `parsed.protocol === 'https:' && parsed.hostname.length > 0`. Blokkeert `javascript:`, `data:`, `http:` en ongeldige URL's. | Geen |
| **Externe tool-links (`noopener noreferrer`)** | `src/components/CommandPalette.tsx:61-63` (`window.open(tool.toolUrl, '_blank', 'noopener,noreferrer')`) en `src/components/UseCasesSection.tsx:72,156-160,478-482` (`target="_blank" rel="noopener noreferrer"`) controleren eerst `tool.isLive && isSafeHttpsUrl(tool.toolUrl)`. `LegalModals.tsx:119-120` behoudt `rel="noopener noreferrer"`. | Geen |
| **`?q=` URL-parameter & Hero-zoekbalk** | `readInitialSearchQuery()` (`src/App.tsx:39-48`) leest `?q=` uit `URLSearchParams` en schoont via `sanitizePlainText(rawQ, false).slice(0, 80)`. Alle zoek- en filterweergave is plaintext React-rendering; 0 XSS-sinks en 0 open redirects. | Geen |
| **Statische patroonscan (`src/` & `index.html`)** | **0** treffers voor `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `document.write`, `eval`, `new Function` en `location.href`. | Geen |

### 6.2 Zelfstandig Uitgevoerde Verificatiesuite (na herstructurering)
| Commando | Uitkomst | Details |
| :--- | :--- | :--- |
| `npm.cmd run typecheck` (`tsc -b`) | **GESLAAGD** (exit 0) | 0 fouten |
| `npm.cmd run lint` (`eslint .`) | **GESLAAGD** (exit 0) | 0 fouten |
| `npm.cmd run test` (`vitest run`) | **GESLAAGD** (exit 0) | `src/__tests__/app.test.tsx`: **7/7 tests geslaagd** (afwezigheid Kern-Simulator, `isSafeHttpsUrl`, Hero-zoekbalk & categoriekaarten + XSS-veiligheid, `CommandPalette`, thema, cookies, contactformulier, Bento Grid & legal modals) |
| `npm.cmd run build` (`tsc -b && vite build`) | **GESLAAGD** (exit 0) | 1742 modules getransformeerd in 6.07s; `dist/index.html`, `dist/manifest.webmanifest`, `dist/sw.js` (61 precache entries, 1172.19 KiB) |
| `npm.cmd run seo:check` (`node scripts/seo-geo-check.mjs`) | **GESLAAGD** (exit 0) | **38 geslaagd, 0 fouten** |
| `npm.cmd audit --omit=dev` | **GESLAAGD** (exit 0) | `found 0 vulnerabilities` |

### 6.3 Eindstatus Hercontrole
- **Eindstatus:** **GOEDGEKEURD / GEEN OPENSTAANDE RISICO'S**
- **Ondertekend:** `security-auditor` — *Onafhankelijke Hercontrole na TinyWow-hub herstructurering, 16 december 2026*


---

## 7. Addendum — Hercontrole na Algemene Voorwaarden & Cookieverklaring-popup

**Hercontroledatum:** 16 december 2026  
**Gecontroleerde wijzigingen:** `src/components/TermsPage.tsx` (nieuw), `src/components/CookieBanner.tsx`, `src/components/MissionValues.tsx`, `src/components/Footer.tsx`, `src/App.tsx`, `src/data/faq.ts`, `public/_redirects`, `public/sitemap.xml`, `index.html`, `public/llms.txt`, `public/llms-full.txt`, `scripts/seo-geo-check.mjs`, `src/__tests__/app.test.tsx`.

### 7.1 Beveiligings-, Privacy- & Compliancebevindingen
| Controlepunt | Bevinding / Bewijs | Risico |
| :--- | :--- | :--- |
| **Externe links in `TermsPage.tsx`** | Alle 3 externe wetgevingslinks (`https://wetten.overheid.nl/BWBR0005289`, `https://wetten.overheid.nl/BWBR0046592`, `https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32019L0770`) zijn officiële overheids-/EU-domeinen en voorzien van `target="_blank" rel="noopener noreferrer"` (`regels 179-201`). | Geen |
| **History-routering (`/algemene-voorwaarden`)** | `src/App.tsx` (`regels 51-54, 97-115`) leest uitsluitend `window.location.pathname` en gebruikt `window.history.pushState` + `popstate` zonder `eval` of open redirects; `public/_redirects` (`/* /index.html 200`) ondersteunt directe route-aanvragen. | Geen |
| **Cookieverklaring-popup & GA4 default-denied** | `CookieBanner.tsx` opent gecentreerd (`role="dialog"`, `aria-modal="true"`) bij `!hasExplicitConsentChoice()` met gelijkwaardige knoppen (*Alles accepteren* / *Alleen noodzakelijk*) en *Voorkeuren aanpassen* (GA4 standaard UIT). | Geen |
| **Verwijdering PWA/lokaal-claims & XSS-scan** | Patroonscan voor `Offline-first PWA`, `Offline-ready PWA` en `100% lokaal op apparaat` geeft 0 treffers in UI-code/copy/llms (uitsluitend `.not.toBeInTheDocument()`-assertions in `app.test.tsx:165-166`). XSS-scan over `src/` en `index.html`: **0** treffers. | Geen |

### 7.2 Zelfstandig Uitgevoerde Verificatiesuite (na wijzigingen)
| Commando | Uitkomst | Details |
| :--- | :--- | :--- |
| `npm.cmd run typecheck` (`tsc -b`) | **GESLAAGD** (exit 0) | 0 fouten |
| `npm.cmd run lint` (`eslint .`) | **GESLAAGD** (exit 0) | 0 fouten |
| `npm.cmd run test` (`vitest run`) | **GESLAAGD** (exit 0) | `src/__tests__/app.test.tsx`: **9/9 tests geslaagd** (inclusief afwezigheid Offline-first PWA / 100% lokaal op apparaat, eerste-bezoek Cookieverklaring-popup en `/algemene-voorwaarden`-navigatie) |
| `npm.cmd run build` (`tsc -b && vite build`) | **GESLAAGD** (exit 0) | 1743 modules getransformeerd in 7.28s; `dist/index.html`, `dist/manifest.webmanifest`, `dist/sw.js` (61 precache entries, 1194.85 KiB) |
| `npm.cmd run seo:check` (`node scripts/seo-geo-check.mjs`) | **GESLAAGD** (exit 0) | **40 geslaagd, 0 fouten** (inclusief `_redirects` & `/algemene-voorwaarden` in `sitemap.xml`) |
| `npm.cmd audit --omit=dev` | **GESLAAGD** (exit 0) | `found 0 vulnerabilities` |

### 7.3 Eindstatus Hercontrole
- **Eindstatus:** **GOEDGEKEURD / GEEN OPENSTAANDE RISICO'S**
- **Ondertekend:** `security-auditor` — *Onafhankelijke Hercontrole na Algemene Voorwaarden & Cookieverklaring-popup, 16 december 2026*


---

## 8. Eindaudit — Beveiliging, Stabiliteit, NL/EU Governance & AVG op Codeniveau

**Eindauditdatum:** 16 december 2026  
**Scope:** Volledige actuele codebase in `C:\Users\frank\OneDrive\Desktop\Qrispon\Website` (inclusief `TermsPage.tsx` v1.0, `CookieBanner.tsx`-popup, alle 8 dummy-apps in `src/data/useCases.ts`, `public/_headers`, `public/_redirects`, `colab/cloud_runner.ipynb` en `package.json`).  
**Rolscheiding:** `security-auditor` heeft geen applicatiecode geschreven of gewijzigd; uitsluitend dit rapport is bijgewerkt.

### 8.1 Beveiliging (OWASP Top 10 & Supply Chain)
| Controlepunt | Bewijs (`file:line` & uitkomst) | Status |
| :--- | :--- | :--- |
| **XSS-/DOM-sinks** | Statische scan over `src/**/*.ts`, `src/**/*.tsx` en `index.html`: **0** treffers voor `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `document.write`, `eval` en `new Function`. | PASS |
| **Invoervalidatie & URL-allowlist** | `sanitizePlainText` + Zod-schemas in `src/lib/validation.ts:7-88`; `isSafeHttpsUrl` (`regels 93-100`) staat uitsluitend `https:` toe; `readInitialSearchQuery()` (`src/App.tsx:40-49`) schoont `?q=` via `sanitizePlainText`. | PASS |
| **Externe links (`rel="noopener noreferrer"`)** | Alle `target="_blank"`-links voorzien van `noopener,noreferrer`: `TermsPage.tsx:338-385` (alle 5 wetgevingslinks), `LegalModals.tsx:119-120`, `UseCasesSection.tsx:180,573`, en `CommandPalette.tsx:62` (`window.open(..., '_blank', 'noopener,noreferrer')`). | PASS |
| **CSP & Security Headers** | `index.html:9-12` (strikte CSP zonder `'unsafe-inline'`/`'unsafe-eval'` in `script-src`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`) en `public/_headers:1-8` (`frame-ancestors 'none'`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`). | PASS |
| **Secrets & Supply Chain** | 0 hardcoded secrets/tokens/PII in code of `colab/cloud_runner.ipynb` (4 cellen, `outputs=0`). `npm.cmd audit --omit=dev` -> `found 0 vulnerabilities` (exit 0). | PASS |

### 8.2 Stabiliteit & Betrouwbaarheid
- **Zelfstandig gedraaide verificatiesuite (na laatste wijziging):**
  - `npm.cmd run typecheck` (`tsc -b`): **GESLAAGD** (exit 0)
  - `npm.cmd run lint` (`eslint .`): **GESLAAGD** (exit 0)
  - `npm.cmd run test` (`vitest run`): **GESLAAGD** (exit 0; `src/__tests__/app.test.tsx`: **9/9 tests geslaagd**, incl. alle 8 dummy-apps en *Mist u een micro-app?*)
  - `npm.cmd run build` (`tsc -b && vite build`): **GESLAAGD** (exit 0; 1743 modules in 7.37s; `dist/index.html`, `dist/manifest.webmanifest`, `dist/sw.js` met 61 precache entries / 1211.64 KiB)
  - `npm.cmd run seo:check` (`node scripts/seo-geo-check.mjs`): **GESLAAGD** (exit 0; **40 geslaagd, 0 fouten**)
- **Foutafhandeling & Notebook:** `src/main.tsx:6-10` mount `<App />` in `<React.StrictMode>` (zonder aparte ErrorBoundary-wrapper; alle `localStorage`-, `URL`- en `URLSearchParams`-aanroepen in `consent.ts`, `App.tsx`, `Header.tsx` en `validation.ts` zijn defensief afgevangen met `try/catch`). `colab/cloud_runner.ipynb` bevat 4 cellen met 0 opgeslagen outputs.

### 8.3 Nederlandse & Europese Governance en AVG (GDPR) op Codeniveau
- **Telecommunicatiewet art. 11.7a & AVG-toestemming:** `CookieBanner.tsx:57-217` opent bij eerste bezoek als gecentreerde popup (`role="dialog"`, `aria-modal="true"`) met gelijkwaardige knoppen (*Alles accepteren* en *Alleen noodzakelijk*), GA4 standaard UIT, heropenbaar vanuit `Footer.tsx`. `analytics.ts:28-85` en `consent.ts:36-43` zetten GA4 Consent Mode v2 standaard op `'denied'` (`analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization`), laden geen `gtag.js` vóór expliciete opt-in en dwingen `anonymize_ip: true`, `allow_google_signals: false` en `SameSite=Lax;Secure` af.
- **Dataminimalisatie & PII-vrije opslag:** `localStorage` bevat uitsluitend `qrispon_theme` en `qrispon_cookie_consent_v1` (0 PII, 0 BSN); `ContactSection.tsx` verwerkt invoer uitsluitend lokaal zonder serververzending. Lettertypen worden self-hosted geladen via `@fontsource` (`src/index.css:1-4`; 0 IP-lek naar externe font-CDN's).
- **NL/EU-informatieplichten & Toegankelijkheid (BW 3:15d, WCAG 2.1 AA / EAA):** `/algemene-voorwaarden` (`TermsPage.tsx` + `public/_redirects`), Privacyverklaring, Cookieverklaring, Colofon en Toegankelijkheidsverklaring aanwezig (`LegalModals.tsx`). Semantische HTML, skip-link (`App.tsx`), `>=44px` tap targets en `prefers-reduced-motion` (`index.css:18-22`, `useTilt3D.ts:29-31`) geverifieerd.

### 8.4 Eerlijke grens — Code vs. Organisatie/Recht (vóór commerciële livegang)
De bovenstaande technische maatregelen zijn in code geverifieerd. De volgende **organisatorische en juridische acties** vallen buiten de codebase en dienen vóór commerciële livegang door de organisatie zelf te worden afgerond:
1. **Handelsregister & Identiteit (BW art. 3:15d):** Invullen van definitieve rechtsvorm, KvK-nummer, vestigingsadres en evt. btw-nummer in `TermsPage.tsx` (Art. 1.1), `site.ts` en het Colofon.
2. **Verwerkersovereenkomsten (DPA's) & Art. 30-register:** Afsluiten van verwerkersovereenkomsten met hosting-/analytics-/cloudaanbieders zodra toekomstige tools of betaalfuncties persoonsgegevens gaan verwerken.
3. **Beroepsaansprakelijkheidsverzekering (BAV) & Juridische review:** Definitieve toetsing van `TermsPage.tsx` door een Nederlands jurist en afsluiten van passende verzekering voor betaalde/zakelijke modules.
4. **Checkout-vinkjes (B2C/B2B):** Bij introductie van betaalde afname op losse tool-websites: expliciete actieve aanvaarding van de Algemene Voorwaarden en (voor consumenten) afstand/bevestiging van directe levering bij digitale inhoud vóór betaling.

### 8.5 Eindstatus & Ondertekening
- **Eindstatus:** **GOEDGEKEURD / GEEN OPENSTAANDE RISICO'S**
- **Ondertekend:** `security-auditor` — *Volledige Eindaudit (Beveiliging, Stabiliteit, NL/EU Governance & AVG), 16 december 2026*
