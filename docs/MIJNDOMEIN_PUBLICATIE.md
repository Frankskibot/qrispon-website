# Publicatiehandleiding — Qrispon via MijnDomein (`www.qrispon.nl` & `www.qrispon.com`)

Deze handleiding zet de gebouwde Qrispon-website (`dist/`) direct live op je bestaande webhosting bij **MijnDomein** (€0 extra kosten).

## 1. Voorbereiding (reeds klaar)
- De productiebuild staat in `dist/` (inclusief `.htaccess` voor HTTPS-redirect, beveiligingsheaders en directe routering naar `/algemene-voorwaarden`, plus `robots.txt`, `sitemap.xml`, `llms.txt` en PWA-bestanden).
- Het complete pakket is lokaal ingepakt als `qrispon-mijndomein-dist.zip` (bevat de volledige inhoud van `dist/`, inclusief het verborgen bestand `.htaccess`).

## 2. Uploaden via MijnDomein Bestandsbeheer of SFTP
1. Log in op **MijnDomein** (`https://www.mijndomein.nl/`) en ga naar je hostingpakket voor **`qrispon.nl`**.
2. Open **Bestandsbeheer** (of verbind via SFTP met FileZilla/WinSCP; de SFTP-gegevens vind je in MijnDomein onder *Hosting → SFTP*).
3. Ga naar de webroot van het domein (bij MijnDomein doorgaans `public/sites/www.qrispon.nl` of `public_html`).
4. Verwijder eventuele standaard `index.html` / `index.php` parkeerpagina van MijnDomein.
5. Upload de volledige inhoud van **`dist/`** (of upload `qrispon-mijndomein-dist.zip` en pak deze in de webroot uit).
   - **Belangrijk:** Controleer of **`.htaccess`** in de hoofdmap van de webroot staat (verborgen bestanden weergeven aanzetten in Bestandsbeheer/SFTP).
6. Herhaal stap 3–5 voor de webroot van **`www.qrispon.com`** (bijv. `public/sites/www.qrispon.com`), of stel in MijnDomein een domein-alias / 301-doorverwijzing in als `.com` als aparte map is ingericht.

## 3. Gratis SSL (HTTPS) & Controle
1. Zet in het MijnDomein-paneel onder **SSL / Beveiliging** het gratis **Let's Encrypt SSL-certificaat** aan voor zowel `qrispon.nl` (`www.qrispon.nl`) als `qrispon.com` (`www.qrispon.com`).
2. Test na upload:
   - `https://www.qrispon.nl/` (laadt de Qrispon Tool-Hub + eerste-bezoek Cookieverklaring-popup)
   - `https://www.qrispon.nl/algemene-voorwaarden` (laadt direct zonder 404 dankzij `.htaccess`)
   - `https://www.qrispon.nl/robots.txt`, `https://www.qrispon.nl/sitemap.xml` en `https://www.qrispon.nl/llms.txt`
   - `https://www.qrispon.com/`
