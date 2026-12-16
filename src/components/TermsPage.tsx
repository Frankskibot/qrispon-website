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
            <span>Juridische voorwaarden · Versie 1.1 · Laatst bijgewerkt: 16 december 2026</span>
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
            {SITE_CONFIG.domains.com}) en de daaraan gekoppelde afzonderlijke Qrispon-tools op hun
            eigen websites, voor zowel particuliere gebruikers (Consumenten) als zakelijke
            gebruikers (zzp’ers, inspecteurs, installateurs, adviseurs en organisaties).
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
              Artikel 1 — Identiteit van de ondernemer, definities &amp; toepasselijkheid
            </h2>
            <p>
              <strong>1.1 Ondernemer (Qrispon):</strong> {SITE_CONFIG.brandName} (initiatief in
              oprichting in {SITE_CONFIG.contact.country}), bereikbaar via{' '}
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="font-semibold text-[#0066FF] underline"
              >
                {SITE_CONFIG.contact.email}
              </a>{' '}
              en actief via {SITE_CONFIG.domains.nl}, {SITE_CONFIG.domains.com} en de daaraan
              gekoppelde afzonderlijke tool-websites (gezamenlijk hierna: <strong>Qrispon</strong>).
              Zodra de officiële inschrijving is afgerond, worden de volledige handelsnaam,
              rechtsvorm, vestigingsplaats, het KvK-nummer en eventueel btw-identificatienummer
              direct in dit artikel en het Colofon gepubliceerd.
            </p>
            <p>
              <strong>1.2 Consument:</strong> iedere natuurlijke persoon die bij het gebruik van de
              websites of het sluiten van een overeenkomst niet handelt in de uitoefening van een
              beroep of bedrijf.
            </p>
            <p>
              <strong>1.3 Zakelijke Gebruiker:</strong> iedere natuurlijke persoon of rechtspersoon
              (waaronder zzp’ers, eenmanszaken, maatschappen, VOF’s, BV’s, instellingen en
              organisaties) die handelt in de uitoefening van een beroep of bedrijf.
            </p>
            <p>
              <strong>1.4 Gebruiker:</strong> gezamenlijk de Consument en de Zakelijke Gebruiker.
            </p>
            <p>
              <strong>1.5 Toepasselijkheid:</strong> deze Algemene Voorwaarden zijn van toepassing
              op elk bezoek aan, elk gebruik van en iedere overeenkomst met betrekking tot de
              centrale tool-hub en alle afzonderlijke Qrispon-tools, zowel voor gratis als betaalde
              functionaliteiten, rapportages en abonnementen.
            </p>
            <p>
              <strong>1.6 Uitsluiting andere voorwaarden &amp; terhandstelling:</strong> Eventuele
              inkoop- of andere voorwaarden van de Zakelijke Gebruiker worden uitdrukkelijk van de
              hand gewezen. Door het aanvinken van het akkoordveld vóór aankoop of gebruik, dan wel
              door gebruik te maken van de diensten na kennisneming van deze voorwaarden, aanvaardt
              de Gebruiker deze Algemene Voorwaarden. De meest actuele versie is steeds beschikbaar
              via <span className="font-mono text-xs">/algemene-voorwaarden</span> en kan worden
              opgeslagen of afgedrukt.
            </p>
          </article>

          <article className="space-y-2.5">
            <h2 className="font-display text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
              Artikel 2 — Aard van de tools, invoerdata &amp; uitsluiting van professioneel advies
            </h2>
            <p>
              <strong>2.1 Oriënterend karakter &amp; voorbeelddata:</strong> Qrispon biedt compacte
              digitale reken- en ondersteuningshulpmiddelen ter oriëntatie en ondersteuning van
              dagelijkse administratie, maatschappelijke regelzaken en zakelijke werkprocessen.
              Getoonde scenario’s, checklists, indicaties, berekeningsvoorbeelden of
              dummy-voorbeelden dienen uitsluitend ter illustratie en zijn nimmer bindend.
            </p>
            <p>
              <strong>2.2 Geen gecertificeerd, juridisch, fiscaal of technisch advies:</strong>{' '}
              Qrispon is geen ingenieursbureau, certificerende instelling, erkend inspecteur,
              netbeheerder, accountant, belastingadviseur of juridisch adviseur. De tools en de
              daaruit voortvloeiende uitkomsten, ramingen, checklists of rapportages vormen
              uitdrukkelijk <strong>geen</strong> juridisch, fiscaal, financieel, bouwkundig,
              elektrotechnisch of gecertificeerd advies, noch een officiële keuring, attest of
              bindende capaciteitstoewijzing.
            </p>
            <p>
              <strong>2.3 Verantwoordelijkheid voor invoergegevens:</strong> De betrouwbaarheid en
              bruikbaarheid van iedere uitkomst zijn volledig afhankelijk van de juistheid,
              volledigheid en actualiteit van de door de Gebruiker ingevoerde gegevens, parameters
              en aannames. Qrispon controleert ingevoerde gegevens niet vooraf op juistheid en
              draagt geen verantwoordelijkheid voor onjuiste of onvolledige uitkomsten als gevolg van
              onjuiste invoer, typefouten of verkeerde aannames van de Gebruiker.
            </p>
            <p>
              <strong>2.4 Eigen onderzoeks- en verificatieplicht:</strong> De Gebruiker blijft te
              allen tijde zelfstandig en volledig verantwoordelijk voor het laten controleren,
              nameten en verifiëren van uitkomsten, berekeningen, wettelijke of technische normen en
              inspecties (zoals onder meer EPBD/GACS-beoordelingen, EV-laadcapaciteit,
              NEN-normeringen of netcongestie-vraagstukken) door een daartoe bevoegde en
              gecertificeerde deskundige, voordat op basis daarvan beslissingen worden genomen,
              offertes worden uitgebracht, vergunningen of aansluitingen worden aangevraagd of
              werkzaamheden worden uitgevoerd.
            </p>
          </article>

          <article className="space-y-2.5">
            <h2 className="font-display text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
              Artikel 3 — Gratis basisdeel, eenmalige aankoop, abonnement &amp; herroepingsrecht
            </h2>
            <p>
              <strong>3.1 Vormen van gebruik:</strong> Qrispon-tools kunnen worden aangeboden als:
              (a) een <strong>gratis basisdeel</strong> met beperkt inzicht of beperkte
              functionaliteit, (b) een <strong>eenmalige aankoop</strong> voor toegang tot
              specifieke rapportages, exports of aanvullende functies, of (c) een{' '}
              <strong>abonnement</strong> voor doorlopend gebruik van een digitale dienst gedurende
              een overeengekomen periode.
            </p>
            <p>
              <strong>3.2 Tarieven en informatie vooraf:</strong> Eventuele prijzen, belastingen,
              looptijden en specifieke productkenmerken worden voorafgaand aan een betaalde
              bestelling duidelijk op de betreffende tool-website of in de checkout vermeld.
            </p>
            <p>
              <strong>3.3 Gratis basisdeel zonder tegenprestatie:</strong> Voor het gratis basisdeel
              is géén betaling verschuldigd en worden géén persoonsgegevens of accountregistratie als
              tegenprestatie gevraagd (uitsluitend strikt technisch noodzakelijke verwerking om de
              webpagina of tool weer te geven). Hierdoor valt het gratis basisdeel buiten het
              wettelijke consumenten-conformiteitsregime van titel 7.1AA van Boek 7 BW en Richtlijn
              (EU) 2019/770.
            </p>
            <p>
              <strong>
                3.4 Afstand van herroepingsrecht bij directe digitale levering (Consumenten):
              </strong>{' '}
              Wanneer een Consument een eenmalige digitale tool-unlock of digitale rapportage
              aanschaft die niet op een materiële drager wordt geleverd en direct na betaling
              beschikbaar wordt gesteld, stemt de Consument in de checkout uitdrukkelijk in met
              directe levering en verklaart hij uitdrukkelijk afstand te doen van zijn wettelijke
              herroepingsrecht van 14 dagen zodra de levering start (art. 6:230p aanhef en onder g
              BW). Qrispon bevestigt deze toestemming en afstand op een duurzame gegevensdrager
              (zoals per e-mail) overeenkomstig art. 6:230t lid 2 BW. Bij een doorlopend abonnement
              (digitale dienst) verzoekt de Consument bij directe activering om onmiddellijke start
              van de uitvoering tijdens de bedenktijd (art. 6:230p onder d BW).
            </p>
          </article>

          <article className="space-y-2.5">
            <h2 className="font-display text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
              Artikel 4 — Technische vereisten, updates, wijzigingen &amp; afwijkingen
            </h2>
            <p>
              <strong>4.1 Inspanningsverplichting:</strong> Op Qrispon rust uitsluitend een
              inspanningsverplichting om de websites en tools zorgvuldig en toegankelijk aan te
              bieden. Qrispon garandeert niet dat de websites of tools te allen tijde foutloos,
              ononderbroken, volledig vrij van kwetsbaarheden of compatibel met iedere configuratie
              functioneren.
            </p>
            <p>
              <strong>4.2 Ondersteunde digitale omgeving &amp; medewerkingsplicht:</strong> De tools
              zijn ingericht voor actuele, regulier ondersteunde versies van gangbare webbrowsers
              (zoals Chrome, Edge, Safari en Firefox), een bijgewerkt besturingssysteem en een
              stabiele internetverbinding. Indien een gesteld gebrek bij een Consument voortvloeit
              uit een incompatibele digitale omgeving van de Gebruiker, of indien de Gebruiker
              redelijke technische medewerking aan onderzoek of herstel weigert, geldt de
              wettelijke omkering van de bewijslast (1 jaar) niet.
            </p>
            <p>
              <strong>4.3 Updates (art. 8 Richtlijn (EU) 2019/770):</strong> Voor betaalde tools
              levert Qrispon gedurende de overeengekomen periode noodzakelijke beveiligings- en
              conformiteitsupdates. Qrispon is niet aansprakelijk voor gebreken of schade die
              ontstaan doordat de Gebruiker een aangeboden update niet binnen een redelijke termijn
              installeert of de browser/pagina niet ververst, nadat Qrispon de Gebruiker over de
              update en de gevolgen van het niet-installeren heeft geïnformeerd.
            </p>
            <p>
              <strong>4.4 Contractueel wijzigingsrecht (art. 19 Richtlijn (EU) 2019/770):</strong>{' '}
              Bij doorlopende diensten of abonnementen mag Qrispon de functionaliteit, inhoud of
              opzet van de tool zonder extra kosten wijzigen voor geldige redenen, waaronder
              wijzigingen in wet- en regelgeving of normkaders (zoals EPBD/GACS- of
              netcongestienormen), wijzigingen in externe databronnen of API’s, beveiligings- en
              prestatieverbeteringen, infrastructuuraanpassingen en verbetering van het
              gebruiksgemak. Alleen indien een wijziging de toegang tot of het gebruik van de
              digitale dienst bij een Consument aantoonbaar en meer dan gering negatief beïnvloedt,
              heeft die Consument het wettelijke recht om de overeenkomst kosteloos te beëindigen.
            </p>
            <p>
              <strong>4.5 Specifieke afwijkingen (dubbele uitdrukkelijkheidstoets):</strong> Waar een
              betaalde tool specifieke beperkingen of afwijkingen van gangbare verwachtingen kent
              (zoals indicatieve ramingen, bètafuncties, historische of vaste databronnen), worden
              deze vóór het sluiten van de overeenkomst specifiek vermeld en door de Gebruiker
              afzonderlijk en uitdrukkelijk aanvaard (art. 7:50af lid 4 BW en art. 8 lid 5
              Richtlijn (EU) 2019/770).
            </p>
          </article>

          <article className="space-y-3">
            <h2 className="font-display text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
              Artikel 5 — Uitsluiting en beperking van aansprakelijkheid
            </h2>
            <p>
              <strong>5.1 Algemene uitsluitingen (voor zover wettelijk toegestaan):</strong>{' '}
              Qrispon is — voor zover wettelijk toegestaan — niet aansprakelijk voor enige schade,
              van welke aard of omvang dan ook, voortvloeiend uit of verband houdend met:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>het niet, vertraagd, onvolledig of niet correct functioneren van een tool, rapportage of website;</li>
              <li>programmeurfouten (bugs), storingen, onderbrekingen, dataverlies of gepland en ongepland onderhoud;</li>
              <li>onjuiste, onvolledige of verouderde informatie, normwaarden, rekenregels, teksten of voorbeelden;</li>
              <li>onjuiste invoer, onjuiste interpretatie of onoordeelkundig gebruik van de tools of uitkomsten door de Gebruiker;</li>
              <li>verlies, beschadiging of niet-opslaan van gegevens, instellingen of lokale sessie-informatie;</li>
              <li>
                indirecte schade, gevolgschade, gederfde winst, gemiste besparingen, herstel-,
                herberekenings- of vervangingskosten, bedrijfsstagnatie of reputatieschade;
              </li>
              <li>bestuurlijke boetes, dwangsommen, naheffingen, afkeuringen bij inspecties of vorderingen van derden;</li>
              <li>het functioneren, de beschikbaarheid of de inhoud van externe websites, API’s of diensten van derden.</li>
            </ul>

            <div
              className="rounded-xl border p-4 space-y-3"
              style={{
                backgroundColor: 'var(--bg-page)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <h3 className="font-bold text-sm" style={{ color: 'var(--ink-primary)' }}>
                5.2 Zakelijk &amp; ZZP (B2B) versus 5.3 Consumenten (B2C)
              </h3>
              <p>
                <strong>5.2 Zakelijk &amp; ZZP (B2B):</strong> Titel 7.1AA van Boek 7 BW (levering
                digitale inhoud en digitale diensten) is uitsluitend van toepassing op Consumenten
                en geldt niet voor Zakelijke Gebruikers. Voor het gratis gebruik van de tools is
                iedere aansprakelijkheid van Qrispon jegens Zakelijke Gebruikers volledig
                uitgesloten. Bij betaald zakelijk gebruik is Qrispon uitsluitend aansprakelijk voor
                directe schade die het rechtstreekse gevolg is van een toerekenbare tekortkoming van
                Qrispon. De totale cumulatieve aansprakelijkheid per gebeurtenis of reeks van
                samenhangende gebeurtenissen is beperkt tot maximaal het bedrag (exclusief btw) dat
                de Zakelijke Gebruiker heeft betaald voor de betreffende eenmalige aankoop, dan wel
                in de twaalf (12) maanden voorafgaand aan de schadeveroorzakende gebeurtenis heeft
                betaald voor het betreffende abonnement, met een absoluut maximum van{' '}
                <strong>€ 500,-</strong> per jaar. Deze beperkingen gelden niet bij opzet of
                bewuste roekeloosheid van de <strong>bedrijfsleiding</strong> van Qrispon;
                aansprakelijkheid voor opzet of bewuste roekeloosheid van niet-leidinggevende
                ondergeschikten of ingeschakelde hulppersonen (art. 6:76 BW) is uitgesloten.
              </p>
              <p>
                <strong>5.3 Consumenten (B2C) &amp; wettelijke remedie-volgorde:</strong> De in dit
                artikel opgenomen uitsluitingen en beperkingen gelden jegens Consumenten uitsluitend{' '}
                <em>voor zover wettelijk toegestaan</em>. Bij een eventueel gebrek aan conformiteit
                van een betaalde digitale tool of dienst krijgt Qrispon eerst de gelegenheid tot
                kosteloos <strong>herstel binnen een redelijke termijn</strong>, voordat een recht
                op prijsvermindering of ontbinding ontstaat; ontbinding is uitgesloten bij een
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

            <p>
              <strong>5.4 Ingebrekestelling &amp; verzuim (art. 6:82 BW):</strong> Voor zover
              wettelijk toegestaan ontstaat enig recht op schadevergoeding slechts nadat de
              Gebruiker Qrispon onverwijld na ontdekking schriftelijk en deugdelijk in gebreke
              heeft gesteld, waarbij aan Qrispon een redelijke termijn van ten minste 14 dagen wordt
              gegund om alsnog na te komen of het gebrek te herstellen, en Qrispon ook na afloop
              van die termijn toerekenbaar tekort blijft schieten.
            </p>
            <p>
              <strong>5.5 Verzekeringsplafond als vangnet:</strong> Indien in rechte komt vast te
              staan dat een in dit artikel opgenomen uitsluiting of beperking niet kan worden
              ingeroepen, is de aansprakelijkheid van Qrispon — voor zover wettelijk toegestaan —
              in ieder geval beperkt tot het bedrag dat in het desbetreffende geval onder de
              bedrijfs- of beroepsaansprakelijkheidsverzekering van Qrispon daadwerkelijk wordt
              uitgekeerd, vermeerderd met het eigen risico.
            </p>
          </article>

          <article className="space-y-2.5">
            <h2 className="font-display text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
              Artikel 6 — Vrijwaring, overmacht, klachtplicht &amp; verjaring
            </h2>
            <p>
              <strong>6.1 Vrijwaring (Zakelijke Gebruikers):</strong> De Zakelijke Gebruiker
              vrijwaart Qrispon volledig voor alle aanspraken van derden (waaronder opdrachtgevers,
              eindklanten, toezichthouders, keuringsinstanties en netbeheerders) tot vergoeding van
              schade, kosten (inclusief redelijke kosten van juridische bijstand) of boetes die
              direct of indirect verband houden met het gebruik van de tools, rapportages of
              berekeningen door de Zakelijke Gebruiker, dan wel met een schending van deze Algemene
              Voorwaarden of rechten van derden door de Gebruiker.
            </p>
            <p>
              <strong>6.2 Overmacht (art. 6:75 BW):</strong> Qrispon is niet gehouden tot nakoming
              of schadevergoeding indien zij daartoe verhinderd wordt door overmacht, waaronder mede
              verstaan cyberaanvallen, DDoS-aanvallen, storingen in telecommunicatie-, internet-,
              cloud- of hostinginfrastructuur, uitval van externe databronnen of API’s, stroomuitval,
              arbeidsongeschiktheid van sleutelpersoneel en wijzigingen in wet- of regelgeving.
              Tegenover Consumenten laat dit bij betaalde diensten de eventuele wettelijke rechten
              op herstel, prijsvermindering of ontbinding bij langdurige niet-levering onverlet.
            </p>
            <p>
              <strong>6.3 Klachtplicht &amp; verjaring:</strong> Zakelijke Gebruikers dienen een
              vermeend gebrek of schadeoorzaak — voor zover wettelijk toegestaan en onverminderd
              dwingendrechtelijke bepalingen — binnen <strong>14 dagen</strong> na ontdekking (of het
              moment waarop zij dit redelijkerwijs hadden behoren te ontdekken) schriftelijk en
              gemotiveerd te melden via{' '}
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="font-semibold text-[#0066FF] underline"
              >
                {SITE_CONFIG.contact.email}
              </a>
              , bij gebreke waarvan ieder recht op herstel, vervanging of schadevergoeding vervalt
              (art. 6:89 BW). Iedere rechtsvordering van een Zakelijke Gebruiker verjaart door
              verloop van <strong>12 maanden</strong> na het ontstaan van de vordering, voor zover
              wettelijk toegestaan. Consumenten dienen een gebrek binnen bekwame tijd (
              <strong>ten minste 2 maanden</strong> na ontdekking) te melden.
            </p>
          </article>

          <article className="space-y-2.5">
            <h2 className="font-display text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
              Artikel 7 — Intellectueel eigendom &amp; verboden gebruik
            </h2>
            <p>
              <strong>7.1 Intellectuele eigendomsrechten:</strong> Alle intellectuele
              eigendomsrechten (waaronder auteursrechten, databankrechten, merkrechten, broncode,
              algoritmen, rekenmodellen, teksten, vormgeving en logo’s) met betrekking tot de
              websites en tools van Qrispon berusten uitsluitend bij Qrispon of haar licentiegevers.
            </p>
            <p>
              <strong>7.2 Gebruiksrecht &amp; verboden handelingen:</strong> De Gebruiker verkrijgt
              uitsluitend een beperkt, persoonlijk, niet-exclusief en niet-overdraagbaar recht om de
              websites en tools te gebruiken overeenkomstig hun bestemming en deze Algemene
              Voorwaarden. Het is niet toegestaan om de software, broncode, rekenmodellen of
              uitkomsten te kopiëren, te decompileren, te reverse-engineeren, geautomatiseerd te
              scrapen, door te verkopen of anderszins commercieel te exploiteren buiten het beoogde
              gebruik van de tool, dan wel de werking, integriteit, beschikbaarheid of beveiliging
              van de systemen van Qrispon of derden te verstoren.
            </p>
          </article>

          <article className="space-y-2.5">
            <h2 className="font-display text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
              Artikel 8 — Wijzigingen, klachten, toepasselijk recht &amp; conversie
            </h2>
            <p>
              <strong>8.1 Wijziging van de voorwaarden:</strong> Qrispon mag deze Algemene
              Voorwaarden wijzigen. De actuele versie is steeds beschikbaar via{' '}
              <span className="font-mono text-xs">/algemene-voorwaarden</span>. Bij wezenlijke
              wijzigingen die doorlopende abonnementen raken, stelt Qrispon de betrokken Gebruiker
              vooraf op passende wijze in kennis.
            </p>
            <p>
              <strong>8.2 Klachten:</strong> Klachten of vragen over de dienstverlening kunnen
              worden gericht aan{' '}
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="font-semibold text-[#0066FF] underline"
              >
                {SITE_CONFIG.contact.email}
              </a>
              .
            </p>
            <p>
              <strong>8.3 Toepasselijk recht &amp; bevoegde rechter:</strong> Op deze Algemene
              Voorwaarden en alle rechtsverhoudingen tussen Qrispon en de Gebruiker is uitsluitend
              Nederlands recht van toepassing (met uitsluiting van het Weens Koopverdrag).
              Geschillen met Zakelijke Gebruikers worden uitsluitend voorgelegd aan de bevoegde
              rechter in het arrondissement waarin Qrispon statutair is gevestigd; voor Consumenten
              geldt de op grond van de wet bevoegde rechter.
            </p>
            <p>
              <strong>8.4 Nietigheid &amp; conversie (art. 3:42 BW):</strong> Indien enige bepaling
              in deze Algemene Voorwaarden nietig is of vernietigd wordt, blijven de overige
              bepalingen volledig van kracht. De nietige of vernietigde bepaling wordt geacht te
              zijn omgezet in een geldige bepaling die wat doel en strekking betreft het dichtst
              bij de oorspronkelijke bepaling en de maximaal wettelijk toegestane
              aansprakelijkheidsbeperking aansluit.
            </p>
            <p className="text-xs pt-2" style={{ color: 'var(--ink-muted)' }}>
              Opmerking: deze voorwaarden zijn opgesteld ter voorbereiding op lancering. Laat de
              definitieve tekst vóór commerciële ingebruikname en aansluiting op een betaalde
              checkout toetsen door een Nederlands jurist of advocaat.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};
