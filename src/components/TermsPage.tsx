import React from 'react';
import { ArrowLeft, ExternalLink, Scale } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export interface TermsPageProps {
  onBackToHome: () => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({ onBackToHome }) => {
  return (
    <section
      aria-labelledby="terms-heading"
      className="py-10 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackToHome();
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold hover:border-[#06B6D4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            <ArrowLeft className="w-4 h-4 text-[#06B6D4]" aria-hidden="true" />
            <span>Terug naar Qrispon overzicht</span>
          </a>
        </div>

        <header
          className="rounded-2xl border p-6 sm:p-8 shadow-sm space-y-3"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0066FF]">
            <Scale className="w-4 h-4" aria-hidden="true" />
            <span>Juridische voorwaarden</span>
          </div>
          <h1
            id="terms-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ color: 'var(--ink-primary)' }}
          >
            Algemene Voorwaarden — {SITE_CONFIG.brandName}
          </h1>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            Van toepassing op het gebruik van de centrale tool-hub ({SITE_CONFIG.domains.nl} /{' '}
            {SITE_CONFIG.domains.com}) en de afzonderlijke Qrispon-tools op hun eigen websites, voor
            zowel particuliere gebruikers (consumenten) als zakelijke gebruikers (zzp’ers,
            inspecteurs, installateurs en organisaties).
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
          <article className="space-y-2">
            <h2 className="font-display text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
              Artikel 1 — Definities &amp; Toepasselijkheid
            </h2>
            <p>
              In deze Algemene Voorwaarden wordt verstaan onder <strong>Qrispon</strong>: het
              software-initiatief achter {SITE_CONFIG.domains.nl} en de daaraan gekoppelde losse
              tool-websites. Onder <strong>Gebruiker</strong> wordt verstaan iedere natuurlijke
              persoon die niet handelt in de uitoefening van beroep of bedrijf (<strong>Consument</strong>)
              en iedere natuurlijke persoon of rechtspersoon die handelt in de uitoefening van
              beroep of bedrijf (<strong>Zakelijke Gebruiker / ZZP’er</strong>).
            </p>
            <p>
              Deze voorwaarden zijn van toepassing op elk bezoek aan en elk gebruik van deze
              centrale tool-hub en alle afzonderlijke Qrispon-tools, zowel voor gratis als
              betaalde functionaliteiten.
            </p>
          </article>

          <article className="space-y-2">
            <h2 className="font-display text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
              Artikel 2 — Aard van de tools, voorbeelddata &amp; geen professioneel advies
            </h2>
            <p>
              Qrispon biedt compacte digitale hulpmiddelen ter ondersteuning van dagelijkse
              administratie, maatschappelijke regelzaken en zakelijke werkprocessen. Getoonde
              scenario’s, checklists of dummy-voorbeelden dienen uitsluitend ter illustratie.
            </p>
            <p>
              De tools en gegenereerde uitkomsten vormen uitdrukkelijk <strong>geen</strong>{' '}
              juridisch, fiscaal, financieel, bouwkundig, technisch of gecertificeerd advies. De
              Gebruiker blijft te allen tijde zelf verantwoordelijk voor het controleren en
              verifiëren van uitkomsten, berekeningen, normen en inspecties (zoals onder meer
              GACS-beoordelingen, EV-laadcapaciteit of netcongestie-vraagstukken) voordat op basis
              daarvan beslissingen worden genomen of werkzaamheden worden uitgevoerd.
            </p>
          </article>

          <article className="space-y-2">
            <h2 className="font-display text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
              Artikel 3 — Gratis basisdeel, eenmalige aankoop &amp; abonnement
            </h2>
            <p>
              Qrispon-tools kunnen bestaan uit: (a) een <strong>gratis basisdeel</strong> met
              beperkt inzicht of beperkte functionaliteit, (b) een <strong>eenmalige aankoop</strong>{' '}
              voor toegang tot specifieke rapportages of functies, of (c) een{' '}
              <strong>abonnement</strong> voor doorlopend gebruik. Eventuele tarieven en
              voorwaarden worden voorafgaand aan een betaalde afname duidelijk vermeld op de
              betreffende tool-website.
            </p>
            <p>
              <strong>Gratis basisdeel zonder tegenprestatie:</strong> Voor het gratis basisdeel is
              géén betaling verschuldigd en worden géén persoonsgegevens of accountregistratie als
              tegenprestatie gevraagd (uitsluitend strikt technisch noodzakelijke verwerking om de
              webpagina of tool weer te geven). Hierdoor valt het gratis basisdeel buiten het
              wettelijke consumenten-conformiteitsregime van titel 7.1AA BW / Richtlijn (EU)
              2019/770.
            </p>
          </article>

          <article className="space-y-2">
            <h2 className="font-display text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
              Artikel 4 — Technische vereisten, updates, wijzigingen &amp; afwijkingen
            </h2>
            <p>
              Op Qrispon rust uitsluitend een inspanningsverplichting om de tools zorgvuldig en
              toegankelijk aan te bieden. Qrispon garandeert niet dat de websites of tools te allen
              tijde foutloos of ononderbroken functioneren.
            </p>
            <p>
              <strong>Ondersteunde digitale omgeving &amp; medewerkingsplicht:</strong> De tools zijn
              ontworpen voor actuele, regulier ondersteunde versies van gangbare webbrowsers
              (Chrome, Edge, Safari, Firefox), een bijgewerkt besturingssysteem en een stabiele
              internetverbinding. Indien een gesteld gebrek bij een Consument voortvloeit uit een
              incompatibele digitale omgeving van de Gebruiker, of indien de Gebruiker redelijke
              technische medewerking aan onderzoek weigert, geldt de wettelijke omkering van de
              bewijslast (1 jaar) niet.
            </p>
            <p>
              <strong>Updates (Art. 8 Richtlijn (EU) 2019/770):</strong> Voor betaalde tools levert
              Qrispon noodzakelijke beveiligings- en conformiteitsupdates gedurende de
              overeengekomen periode. Qrispon is <strong>niet aansprakelijk</strong> voor gebreken
              die uitsluitend ontstaan doordat de Gebruiker een aangeboden update niet binnen een
              redelijke termijn installeert, nadat de Gebruiker over de update en de gevolgen van
              het niet-installeren is geïnformeerd.
            </p>
            <p>
              <strong>Contractueel wijzigingsrecht (Art. 19 Richtlijn (EU) 2019/770):</strong>{' '}
              Bij doorlopende diensten of abonnementen mag Qrispon de tool zonder extra kosten
              wijzigen voor geldige redenen, waaronder wijzigingen in wet- en regelgeving (zoals
              EPBD/GACS- of netcongestienormen), beveiligings- en prestatieverbeteringen,
              infrastructuuraanpassingen en verbetering van het gebruiksgemak. Alleen indien een
              wijziging de toegang of het gebruik aantoonbaar en meer dan gering negatief
              beïnvloedt, heeft een Consument het wettelijke recht op kosteloze beëindiging.
            </p>
            <p>
              <strong>Specifieke afwijkingen (dubbele uitdrukkelijkheidstoets):</strong> Waar een
              betaalde tool specifieke beperkingen kent (zoals indicatieve ramingen, bètafuncties of
              vaste databronnen), worden deze vooraf expliciet vermeld en vóór aankoop afzonderlijk
              en uitdrukkelijk door de Gebruiker aanvaard.
            </p>
          </article>

          <article className="space-y-3">
            <h2 className="font-display text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
              Artikel 5 — Uitsluiting en beperking van aansprakelijkheid
            </h2>
            <p>
              Qrispon is — voor zover wettelijk toegestaan — niet aansprakelijk voor schade
              voortvloeiend uit of verband houdend met:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>het niet, vertraagd of niet correct werken van een tool of website;</li>
              <li>programmeurfouten (bugs), storingen, onderbrekingen of onderhoud;</li>
              <li>foutieve, onvolledige of verouderde informatie, teksten, berekeningen of voorbeelden;</li>
              <li>verlies of beschadiging van gegevens of instellingen;</li>
              <li>
                indirecte schade, gevolgschade, gederfde winst, gemiste besparingen,
                bedrijfsstagnatie of reputatieschade;
              </li>
              <li>boetes, naheffingen of vorderingen van derden;</li>
              <li>het functioneren of de inhoud van externe websites of diensten van derden.</li>
            </ul>

            <div
              className="rounded-xl border p-4 space-y-2"
              style={{
                backgroundColor: 'var(--bg-page)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <h3 className="font-bold text-sm" style={{ color: 'var(--ink-primary)' }}>
                Onderscheid Zakelijk &amp; ZZP (B2B) versus Consumenten (B2C)
              </h3>
              <p>
                <strong>Zakelijk &amp; ZZP (B2B):</strong> Titel 7.1AA BW (levering digitale inhoud)
                is uitsluitend van toepassing op Consumenten en geldt niet voor Zakelijke
                Gebruikers. Voor het gratis gebruik van de tools is iedere aansprakelijkheid van
                Qrispon volledig uitgesloten. Bij betaald zakelijk gebruik is de totale
                aansprakelijkheid per gebeurtenis of reeks van samenhangende gebeurtenissen beperkt
                tot maximaal het bedrag dat de Zakelijke Gebruiker in de afgelopen 12 maanden aan
                Qrispon heeft betaald voor de betreffende tool, behoudens opzet of bewuste
                roekeloosheid van Qrispon.
              </p>
              <p>
                <strong>Consumenten (B2C) &amp; wettelijke remedie-volgorde:</strong> Bovenstaande
                uitsluitingen en beperkingen gelden <em>voor zover wettelijk toegestaan</em>. Bij
                een eventueel gebrek in een betaalde tool krijgt Qrispon eerst de gelegenheid tot
                kosteloos <strong>herstel binnen een redelijke termijn</strong>, voordat recht op
                prijsvermindering of ontbinding ontstaat; ontbinding is uitgesloten bij een
                tekortkoming van geringe betekenis. Niets in deze voorwaarden beperkt of sluit de
                dwingendrechtelijke rechten en wettelijke conformiteitswaarborgen uit die aan
                Consumenten toekomen op grond van het{' '}
                <a
                  href="https://wetten.overheid.nl/BWBR0005289"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#0066FF] underline"
                >
                  <span>Burgerlijk Wetboek Boek 6</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
                , de{' '}
                <a
                  href="https://wetten.overheid.nl/BWBR0046592"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#0066FF] underline"
                >
                  <span>Implementatiewet digitale inhoud</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>{' '}
                en{' '}
                <a
                  href="https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32019L0770"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#0066FF] underline"
                >
                  <span>Richtlijn (EU) 2019/770</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
                .
              </p>
            </div>
          </article>

          <article className="space-y-2">
            <h2 className="font-display text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
              Artikel 6 — Vrijwaring, Overmacht &amp; Meldingstermijn
            </h2>
            <p>
              <strong>Vrijwaring (zakelijk):</strong> De Zakelijke Gebruiker vrijwaart Qrispon voor
              alle aanspraken van derden die verband houden met het gebruik van de tools of
              berekeningen door de Zakelijke Gebruiker in de uitoefening van diens beroep of
              bedrijf.
            </p>
            <p>
              <strong>Overmacht (art. 6:75 BW):</strong> Qrispon is niet gehouden tot nakoming of
              schadevergoeding indien zij daartoe verhinderd is als gevolg van overmacht, waaronder
              mede begrepen cyberaanvallen, DDoS-aanvallen, storingen in netwerken, internet- of
              hostinginfrastructuur, stroomuitval en wijzigingen in wet- en regelgeving. Tegenover
              Consumenten laat dit bij betaalde diensten de eventuele wettelijke rechten op herstel,
              prijsvermindering of ontbinding bij langdurige niet-levering onverlet.
            </p>
            <p>
              <strong>Meldingstermijn (B2B vs. Consument):</strong> Zakelijke Gebruikers dienen
              eventuele klachten of vermeende tekortkomingen binnen <strong>14 dagen</strong> na
              ontdekking schriftelijk via{' '}
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="font-semibold text-[#0066FF] underline"
              >
                {SITE_CONFIG.contact.email}
              </a>{' '}
              te melden, op straffe van verval van recht. Consumenten dienen een gebrek binnen
              bekwame tijd (<strong>ten minste 2 maanden</strong> na ontdekking) te melden.
            </p>
          </article>

          <article className="space-y-2">
            <h2 className="font-display text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
              Artikel 7 — Intellectueel eigendom &amp; verboden gebruik
            </h2>
            <p>
              Alle intellectuele eigendomsrechten op de websites, broncode, vormgeving, teksten,
              logo’s en tools van Qrispon berusten bij Qrispon of haar licentiegevers. Het is niet
              toegestaan om de tools te kopiëren, te decompileren, geautomatiseerd te scrapen of
              te gebruiken op een wijze die de werking of veiligheid van de dienstverlening
              verstoort.
            </p>
          </article>

          <article className="space-y-2">
            <h2 className="font-display text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
              Artikel 8 — Wijzigingen, klachten &amp; toepasselijk recht
            </h2>
            <p>
              Qrispon kan deze Algemene Voorwaarden wijzigen; de meest actuele versie is steeds
              beschikbaar via <code>/algemene-voorwaarden</code>. Klachten kunnen worden gemeld via{' '}
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="font-semibold text-[#0066FF] underline"
              >
                {SITE_CONFIG.contact.email}
              </a>
              . Op deze voorwaarden is uitsluitend Nederlands recht van toepassing. Geschillen met
              Zakelijke Gebruikers worden voorgelegd aan de bevoegde rechter in Nederland; voor
              Consumenten geldt de wettelijk bevoegde rechter.
            </p>
            <p
              className="rounded-xl border p-3.5 text-xs"
              style={{
                backgroundColor: 'var(--bg-page)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <strong>Transparante noot:</strong> Qrispon is een initiatief in opbouw. Laat deze
              Algemene Voorwaarden bij commerciële lancering of betaalde diensten aanvullend toetsen
              door een Nederlands jurist met uw definitieve KvK- en vestigingsgegevens.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};
