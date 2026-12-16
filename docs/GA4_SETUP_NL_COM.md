# GA4 Setup Handleiding (`www.qrispon.nl` & `www.qrispon.com`)

Deze handleiding beschrijft hoe optionele Google Analytics 4 (GA4) statistieken worden geactiveerd op de Qrispon-website, volledig conform de Nederlandse Telecommunicatiewet (art. 11.7a), AVG en Google Consent Mode v2.

## 1. Privacy-first werking in de code
- **Standaard geblokkeerd**: `ensureDefaultConsentMode()` zet bij initialisatie alle consent-signalen op `'denied'` (`analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization`).
- **Geen script zonder opt-in**: `gtag.js` wordt **niet** geladen zolang de bezoeker geen expliciete toestemming voor *Statistiek* heeft gegeven via de cookiebanner.
- **Validatie**: Alleen wanneer `VITE_GA4_MEASUREMENT_ID` voldoet aan `/^G-[A-Z0-9]{6,15}$/` én de gebruiker heeft gekozen voor opt-in, injecteert `initAnalyticsIfConsented()` het script.
- **Privacy-instellingen**: `anonymize_ip: true`, `allow_google_signals: false`, `allow_ad_personalization_signals: false` en `cookie_flags: 'SameSite=Lax;Secure'`.

## 2. Measurement ID instellen
1. Maak in Google Analytics 4 een gratis property aan (indien gewenst) en kopieer de Measurement ID (`G-XXXXXXXXXX`).
2. Stel de omgevingsvariabele in (lokaal in `.env`, of bij je statische host):
   ```env
   VITE_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
   ```
3. Laat `VITE_GA4_MEASUREMENT_ID` leeg als je helemaal geen GA4 wilt gebruiken; de site blijft volledig werken zonder netwerkverzoeken naar Google.

## 3. Cross-domain meting (`.nl` en `.com`)
In `src/lib/analytics.ts` is de cross-domain linker al geconfigureerd voor:
- `www.qrispon.nl`
- `www.qrispon.com`
- `qrispon.nl`
- `qrispon.com`

Zorg in de GA4-beheeromgeving bij *Gegevensstreams -> Taginstellingen configureren -> Uw domeinen configureren* dat dezelfde vier domeinen zijn toegevoegd.

## 4. Content Security Policy (CSP)
In `index.html` en `public/_headers` zijn uitsluitend de benodigde domeinen voor opt-in GA4 toegestaan:
- `script-src`: `https://www.googletagmanager.com`
- `connect-src`: `https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com`
