import React from 'react';
import { ArrowLeft, Database, Lock, Printer, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export interface PrivacyPageProps {
  onBackToHome: () => void;
  onNavigateTerms?: () => void;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({
  onBackToHome,
  onNavigateTerms,
}) => {
  return (
    <section
      aria-labelledby="privacy-heading"
      className="py-10 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackToHome();
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold hover:border-[var(--accent-cobalt)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cobalt)]"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            <ArrowLeft className="w-4 h-4 text-[var(--accent-teal)]" aria-hidden="true" />
            <span>Terug naar Qrispon overzicht</span>
          </a>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold hover:border-[var(--accent-cobalt)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cobalt)]"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            <Printer className="w-4 h-4 text-[var(--accent-cobalt)]" aria-hidden="true" />
            <span>Afdrukken / opslaan als PDF</span>
          </button>
        </div>

        <header
          className="rounded-2xl border p-6 sm:p-8 shadow-sm space-y-3"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-subtle)',
          }}
        >
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-cobalt)' }}>
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>AVG (GDPR) &amp; SOC 2 · Versie 1.5 · Laatst bijgewerkt: 30 december 2026</span>
          </div>
          <h1
            id="privacy-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ color: 'var(--ink-primary)' }}
          >
            Privacyverklaring — {SITE_CONFIG.brandName} &amp; gekoppelde tools
          </h1>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            Deze privacyverklaring is van toepassing op de centrale tool-hub ({SITE_CONFIG.domains.nl} /{' '}
            {SITE_CONFIG.domains.com}) én alle daaraan gekoppelde webapplicaties, waaronder{' '}
            <a
              href="https://opleverbewijs.nl/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--accent-cobalt)] underline"
            >
              Opleverbewijs
            </a>{' '}
            (opleverbewijs.nl en opleverbewijs.online),{' '}
            <a
              href="https://sollicitatiedossier.nl/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--accent-cobalt)] underline"
            >
              Sollicitatiedossier.nl
            </a>{' '}
            (sollicitatiedossier.nl) en{' '}
            <a
              href="https://splitdecision.nl/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--accent-cobalt)] underline"
            >
              SPLIT // DECISION
            </a>{' '}
            (splitdecision.nl), voor zowel particulieren als zakelijke gebruikers.
          </p>
        </header>

        <div
          className="rounded-2xl border p-6 sm:p-8 shadow-sm space-y-8 text-sm leading-relaxed"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--ink-secondary)',
          }}
        >
          <article className="space-y-2.5">
            <h2 className="font-display text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
              1. Verwerkingsverantwoordelijke (AVG art. 13)
            </h2>
            <p>
              <strong>{SITE_CONFIG.brandName}</strong>, ingeschreven bij de Kamer van Koophandel
              onder nummer {SITE_CONFIG.contact.kvkNumber} en BTW-id {SITE_CONFIG.contact.vatNumber}{' '}
              ({SITE_CONFIG.contact.country}), is verwerkingsverantwoordelijke voor het gebruik van
              de websites en betaalde cloudfunctionaliteit. Vragen of AVG-verzoeken kunnen worden
              gericht aan{' '}
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="font-semibold text-[var(--accent-cobalt)] underline"
              >
                {SITE_CONFIG.contact.email}
              </a>
              .
            </p>
          </article>

          <article className="space-y-2.5">
            <h2 className="font-display text-lg font-bold flex items-center gap-2" style={{ color: 'var(--ink-primary)' }}>
              <Lock className="w-4 h-4 text-[var(--accent-cobalt)]" aria-hidden="true" />
              2. Gratis / lokaal gebruik: geen cloudopslag &amp; 100% cookieloos
            </h2>
            <p>
              Wij ontwerpen onze tools volgens <em>Privacy by Design</em> en dataminimalisatie:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong style={{ color: 'var(--ink-primary)' }}>Centrale studio &amp; hub ({SITE_CONFIG.domains.nl}):</strong>{' '}
                100% cookieloos, zonder Google Analytics, advertentiepixels of analytics-opslag in{' '}
                <code>localStorage</code> of <code>sessionStorage</code>. Wij meten uitsluitend een
                lichte 0-storage first-party paginameting naar onze eigen EU-database (Supabase,
                Ierland <code>eu-west-1</code>, <code>credentials: &apos;omit&apos;</code>) via een
                tijdelijk in-memory token per paginalading — zonder IP-opslag, zonder cookies en
                zonder URL-queryparameters. Invoer in het contact- of pilotformulier blijft
                uitsluitend lokaal in uw browser.
              </li>
              <li>
                <strong>Gratis modus in apps zoals Opleverbewijs:</strong> bij gebruik van het
                gratis basispakket (€ 0) blijven alle ingevulde gegevens, kamernotities, foto’s en
                handtekeningen uitsluitend lokaal op het eigen apparaat (<code>IndexedDB</code> /{' '}
                <code>localStorage</code>). Er worden geen inspectiedossiers naar een server
                verstuurd of in de cloud opgeslagen.
              </li>
              <li>
                <strong>100% lokaal gebruik in Sollicitatiedossier.nl:</strong> alle sollicitaties,
                vacatureteksten, lokale cv-uittreksels, STAR-verhalen, bijlagen en coach-werkruimtes
                blijven uitsluitend op uw eigen apparaat (<code>IndexedDB</code> /{' '}
                <code>localStorage</code>), zonder account, zonder centrale database en zonder
                trackingcookies. Opvolgherinneringen (&gt; 7 dagen) draaien volledig deterministisch
                (0% cloud-AI). Optionele € 0 open-data verrijkingen —{' '}
                <code>api.pdok.nl</code> (uitsluitend woonplaatsnaam),{' '}
                <code>opendata.cbs.nl</code> (sectorcodes), en klik-only{' '}
                <code>Wikipedia</code> of publieke ATS-vacaturelinks zonder sollicitant-PII — zijn
                in de app met één schakelaar uit te zetten.
              </li>
              <li>
                <strong>100% lokaal &amp; zero-account gebruik in SPLIT // DECISION (<code>splitdecision.nl</code>):</strong>{' '}
                spelprofielen, kaarten, eigen kaarten en eventuele B2B Horeca-logo’s blijven
                uitsluitend lokaal op uw eigen apparaat (<code>IndexedDB</code> /{' '}
                <code>localStorage</code>), zonder gebruikersaccounts en zonder
                advertentietrackers. Live QR-telefoon multiplayer (<code>/join</code>) en Smart TV (
                <code>/tv</code>) werken via vluchtige Supabase Realtime-kamers (EU Ierland,{' '}
                <code>eu-west-1</code>) zonder centrale opslag van spelersdata; anonieme
                kaartstatistieken (<code>card_vote_stats</code>) en 0-storage paginatelling (
                <code>POST /api/visit</code>) bevatten geen IP-adres of persoonsgegevens.
              </li>
              <li>
                <strong>Cookies, lokale opslag &amp; cookiemeldingen (art. 11.7a Tw &amp; art. 5(3) ePrivacy):</strong>{' '}
                op <code>www.qrispon.nl</code> worden geen cookies of analytics-opslag gebruikt,
                waardoor geen banner vereist is. Op <code>opleverbewijs.nl</code> en{' '}
                <code>sollicitatiedossier.nl</code> verschijnt bij het eerste bezoek een duidelijke
                cookie- en opslagmelding (lokaal bewaard in <code>localStorage</code>:{' '}
                <code>opleverbewijs_nl_cookie_consent_v1</code> resp.{' '}
                <code>sd_cookie_notice_v1</code>, 12 maanden) met volledig opslagoverzicht en nul
                advertentie- of trackingcookies. Ook <code>splitdecision.nl</code> plaatst geen
                advertentie- of trackingcookies (alleen lokaal spelprofiel/thema en strikt
                noodzakelijke Stripe-betaalsessie tijdens vrijwillig afrekenen). Uitsluitend tijdens
                vrijwillig afrekenen via Stripe gelden strikt noodzakelijke betaal-/beveiligingscookies
                (waaronder <code>sd_cs_bind</code> op{' '}
                <code>sollicitatiedossier.nl/api/stripe/claim-license</code>).
              </li>
              <li>
                <strong>Geen advertentie-trackers, geen medische gegevens &amp; geen BSN:</strong>{' '}
                wij plaatsen geen advertentieprofielen of cross-site trackers en vragen nooit om een
                BSN, identiteitsbewijs of bijzondere/medische persoonsgegevens (Art. 9 AVG).
              </li>
            </ul>
          </article>

          <article className="space-y-2.5">
            <h2 className="font-display text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
              3. Betaalde clouddiensten, doeleinden &amp; foto-privacy (EXIF/GPS)
            </h2>
            <p>
              Wanneer je kiest voor een betaald pakket, losse inspectie of zakelijk abonnement (zoals
              bij <strong>Opleverbewijs</strong>), verwerken wij uitsluitend wat nodig is voor:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Accounttoegang zonder wachtwoord &amp; AVG-rolverdeling per product:</strong>{' '}
                bij <strong>Opleverbewijs</strong> gebruikt u een eenmalige inloglink (Magic Link,
                en optioneel een 6-cijferige OTP indien eigen SMTP gekoppeld is); voor particuliere
                accounts, facturatie en platformbeveiliging is Qrispon{' '}
                <em>verwerkingsverantwoordelijke</em>, terwijl Qrispon bij betaalde zakelijke
                EU-cloudkluizen (<em>Zakelijk Pro / Elite</em>) handelt als{' '}
                <em>verwerker</em> (art. 28 AVG) namens de zakelijke klant. Bij{' '}
                <strong>Sollicitatiedossier.nl</strong> vindt geen centrale cloudverwerking van
                dossiers plaats: gebruikers en loopbaancoaches (<em>Zakelijk / Coach</em>) bewaren
                alle werkruimten lokaal op het eigen apparaat en coaches zijn zelf
                verwerkingsverantwoordelijke voor lokale cliëntmappen; Qrispon is uitsluitend
                verwerkingsverantwoordelijke voor Stripe-betalingen, facturatie en de uitgifte van
                anonieme <code>SM1</code>-licentiesleutels. Ook bij{' '}
                <strong>SPLIT // DECISION</strong> vindt geen centrale cloudopslag van spelers- of
                Horeca-klantdata plaats (geen art. 28-verwerkersrol); Qrispon handelt uitsluitend
                als verwerkingsverantwoordelijke voor Stripe-betalingen, facturatie en het
                server-side uitgeven en verifiëren van zero-PII HMAC-entitlements.
              </li>
              <li>
                <strong>Dossier- &amp; bewijsvastlegging (BW 7:224):</strong> objectadres, partij-
                en inspectiegegevens, meterstanden, herstelafspraken, handtekeningen en cryptografische{' '}
                <strong>SHA-256 verzegeling</strong> (grondslag: <em>uitvoering overeenkomst</em> en{' '}
                <em>gerechtvaardigd bewijsbelang</em>).
              </li>
              <li>
                <strong>Automatische EXIF- &amp; GPS-verwijdering:</strong> geüploade of
                gecamera’de foto’s worden client-side opnieuw gecodeerd voordat ze worden opgeslagen,
                zodat ingebedde GPS-locaties en cameragegevens automatisch worden gewist.
              </li>
              <li>
                <strong>Betaling &amp; facturatie:</strong> betalingen lopen via{' '}
                <strong>Stripe</strong> (iDEAL | Wero, SEPA Incasso of Creditcard met uitbetaling
                naar onze zakelijke Bunq-rekening); wij slaan zelf geen betaalkaart- of
                bankgegevens op. Eventuele jaarlijkse CPI-prijsindexaties op abonnementen zijn
                geregeld in artikel 3.6 van onze Algemene Voorwaarden.
              </li>
              <li>
                <strong>Offline licentiesleutels (Sollicitatiedossier.nl):</strong> kiest u
                optioneel via Stripe voor <em>Persoonlijk</em> (€ 14 eenmalig incl. btw) of{' '}
                <em>Zakelijk / Coach</em> (€ 19/mnd of € 190/jaar excl. btw), dan wordt uitsluitend
                tijdens het ophalen van de licentie kortstondig één strikt noodzakelijke,
                cryptografisch ondertekende <code>HttpOnly; SameSite=Lax; Secure</code>{' '}
                sessie-bindingscookie (<code>sd_cs_bind</code>, max. 1 uur op{' '}
                <code>/api/stripe/claim-license</code>, direct gewist via <code>Max-Age=0</code>)
                gebruikt om een zero-PII ECDSA P-256 <code>SM1</code>-licentiesleutel uit te
                geven. Delen tussen cliënt en coach gebeurt zonder centrale database via
                AES-256-GCM versleutelde <code>.sdossier</code>-bestanden.
              </li>
              <li>
                <strong>Zero-PII rechten &amp; herstelcodes (SPLIT // DECISION):</strong> bij
                eenmalige passen/packs of B2B Horeca-toegang via Stripe (iDEAL | Wero, kaart, 21%
                BTW) wordt uitsluitend een gehashte sessie- en 12-tekens herstelcode (
                <code>entitlement_grants</code>, via RLS afgeschermd voor client-rollen) met een
                HMAC-entitlementtoken verstrekt — zonder naam of e-mailadres in de app-database.
              </li>
            </ul>
          </article>

          <article className="space-y-3">
            <h2 className="font-display text-lg font-bold flex items-center gap-2" style={{ color: 'var(--ink-primary)' }}>
              <Database className="w-4 h-4 text-[var(--accent-cobalt)]" aria-hidden="true" />
              4. EU-opslaglocatie, subverwerkers &amp; bewaartermijnen
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b" style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}>
                    <th className="py-2 pr-3">Subverwerker / Bron</th>
                    <th className="py-2 pr-3">Doel</th>
                    <th className="py-2">Locatie &amp; waarborg</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
                  <tr>
                    <td className="py-2 pr-3 font-semibold" style={{ color: 'var(--ink-primary)' }}>Supabase (Auth, DB &amp; Storage)</td>
                    <td className="py-2 pr-3">Betaalde EU-cloudkluis &amp; e-mailcode login (Opleverbewijs), 0-storage paginatelling (<code>qrispon.nl</code>) én zero-PII entitlements / vluchtige Realtime-kamers (SPLIT // DECISION)</td>
                    <td className="py-2">EU (Ierland, <code>eu-west-1</code>), Postgres RLS &amp; encryptie</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-semibold" style={{ color: 'var(--ink-primary)' }}>Stripe</td>
                    <td className="py-2 pr-3">iDEAL | Wero, SEPA &amp; kaartbetalingen</td>
                    <td className="py-2">PCI-DSS Level 1 · Verwerkersovereenkomst (DPA)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-semibold" style={{ color: 'var(--ink-primary)' }}>Netlify</td>
                    <td className="py-2 pr-3">Hosting &amp; beveiligde API-proxy</td>
                    <td className="py-2">TLS/HTTPS · Strikte CSP &amp; HSTS beveiligingsheaders</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-semibold" style={{ color: 'var(--ink-primary)' }}>Cloudflare Inc.</td>
                    <td className="py-2 pr-3">DNS, proxy/beveiligingsheaders &amp; e-mailroutering (<code>qrispon.nl</code> / <code>qrispon.com</code>)</td>
                    <td className="py-2">Global / EU Edge · VS-entiteit (EU-US DPF / SCC&apos;s via DPA)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-semibold" style={{ color: 'var(--ink-primary)' }}>Google Gmail (<code>contact@qrispon.nl</code>)</td>
                    <td className="py-2 pr-3">Supportcommunicatie &amp; AVG-verzoeken</td>
                    <td className="py-2">EU / VS (EU-US DPF / SCC&apos;s) · Alleen bij actief contact</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-semibold" style={{ color: 'var(--ink-primary)' }}>MijnDomein B.V.</td>
                    <td className="py-2 pr-3">Domeinregistratie &amp; DNS (<code>opleverbewijs.nl</code>, <code>sollicitatiedossier.nl</code>, <code>splitdecision.nl</code>, <code>qrispon.nl</code>)</td>
                    <td className="py-2">Nederland / EU (EER)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-semibold" style={{ color: 'var(--ink-primary)' }}>PDOK, RVO EP-online, CBS StatLine &amp; klik-only Wikipedia / ATS-feeds</td>
                    <td className="py-2 pr-3">Openbare adres-, kadaster-, energielabel-, arbeidsmarkt- &amp; vacaturedata</td>
                    <td className="py-2">Alleen postcode/huisnummer (Opleverbewijs) of generieke plaatsnaam/SBI-code/publieke vacature-URL (Sollicitatiedossier.nl, met opt-out; 0% sollicitant-PII)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              <strong>Doorgifte buiten de EER (Hoofdstuk V AVG):</strong> Primaire cloudopslag van
              betaalde Opleverbewijs-dossiers en de zero-PII entitlements / vluchtige
              Realtime-kamers van SPLIT // DECISION staan in{' '}
              <strong>EU — Ierland (<code>eu-west-1</code>)</strong>.
              Voor ondersteunende Amerikaanse infrastructuurleveranciers (Netlify, Stripe, Cloudflare,
              Supabase control plane en Google) gelden het <strong>EU-US Data Privacy Framework (DPF)</strong>{' '}
              en/of door de Europese Commissie vastgestelde <strong>Standard Contractual Clauses (SCC&apos;s)</strong>.
            </p>
            <p>
              <strong>Bewaartermijnen:</strong> Betaalde clouddossiers worden bewaard volgens het
              gekozen pakket (standaard <strong>12 maanden</strong>, of optioneel <strong>3 jaar</strong>{' '}
              respectievelijk <strong>7 jaar</strong> zakelijk archief) en na afloop automatisch
              gewist uit database en foto-opslag. Factuur- en transactiegegevens vallen onder de
              wettelijke Nederlandse fiscale bewaarplicht van <strong>7 jaar</strong>.
            </p>
          </article>

          <article className="space-y-2.5">
            <h2 className="font-display text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
              5. Beveiliging &amp; jouw AVG-rechten (Art. 15–20 AVG)
            </h2>
            <p>
              Wij passen strikte toegangscontrole op databaseniveau (Row-Level Security),
              versleutelde verbindingen (TLS/HSTS), onveranderlijke auditlogs voor betaalde
              cloudacties en directe zelfbediening toe. Je hebt te allen tijde recht op:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Inzage en dataportabiliteit:</strong> in Opleverbewijs en
                Sollicitatiedossier.nl exporteert u uw volledige dossier-, profiel- en
                auditgegevens direct als JSON/PDF (100% gratis AVG art. 20-export).
              </li>
              <li>
                <strong>Correctie &amp; verwijdering (AVG art. 17):</strong> via de app wist u met
                één actie (<em>Wis data</em>) lokale browsergegevens óf — bij betaalde cloudopslag
                — uw volledige cloudaccount inclusief opgeslagen foto’s en dossiers. Ook in{' '}
                <strong>SPLIT // DECISION</strong> kunt u alle lokale spel-, kaart- en
                Horeca-gegevens direct lokaal wissen; voor betaal- of factuurvragen kunt u terecht
                op{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="font-semibold text-[var(--accent-cobalt)] underline"
                >
                  {SITE_CONFIG.contact.email}
                </a>
                .
              </li>
              <li>
                <strong>Klachtrecht:</strong> je hebt het recht een klacht in te dienen bij de
                Nederlandse toezichthouder, de{' '}
                <a
                  href="https://www.autoriteitpersoonsgegevens.nl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--accent-cobalt)] underline"
                >
                  Autoriteit Persoonsgegevens
                </a>
                .
              </li>
            </ul>
            <p className="pt-2">
              Zie ook onze{' '}
              <a
                href="/algemene-voorwaarden"
                onClick={(e) => {
                  if (onNavigateTerms) {
                    e.preventDefault();
                    onNavigateTerms();
                  }
                }}
                className="font-semibold text-[var(--accent-cobalt)] underline"
              >
                Algemene Voorwaarden
              </a>{' '}
              (inclusief bepalingen over tarieven en jaarlijkse CBS CPI-indexering).
            </p>
          </article>

          <article className="space-y-2.5">
            <h2 className="font-display text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
              6. Externe socialmediaprofielen (geen website-tracking)
            </h2>
            <p>
              Qrispon onderhoudt publieke studio-kanalen op{' '}
              <strong>Instagram</strong>, <strong>TikTok</strong>,{' '}
              <strong>YouTube</strong> en <strong>Snapchat</strong>. Op{' '}
              <code>www.qrispon.nl</code>, <code>www.qrispon.com</code> en onze
              productapps zoals <code>opleverbewijs.nl</code>,{' '}
              <code>sollicitatiedossier.nl</code> en{' '}
              <code>splitdecision.nl</code> laden wij géén
              socialmedia-pixels, tracking-scripts of ingesloten feeds. Pas als
              u zelf via een uitgaande link een extern platform bezoekt, geldt
              het privacybeleid van dat platform. Wij verwerken geen
              klantdossiers of persoonsgegevens via socialmedia-DM’s; neem voor
              vragen of AVG-verzoeken altijd direct contact op via{' '}
              <a
                href="mailto:contact@qrispon.nl"
                className="font-semibold text-[var(--accent-cobalt)] underline"
              >
                contact@qrispon.nl
              </a>
              .
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};
