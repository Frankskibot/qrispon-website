import React from 'react';
import { ArrowLeft, ExternalLink, Printer, Scale } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export interface TermsPageProps {
  onBackToHome: () => void;
  onNavigatePrivacy?: () => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({
  onBackToHome,
  onNavigatePrivacy,
}) => {
  return (
    <section
      aria-labelledby="terms-heading"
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
            <Scale className="w-4 h-4" aria-hidden="true" />
            <span>Juridische voorwaarden · Versie 1.3 · Laatst bijgewerkt: 29 december 2026</span>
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
            eigen websites (waaronder{' '}
            <a
              href="https://opleverbewijs.nl/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--accent-cobalt)] underline"
            >
              Opleverbewijs
            </a>{' '}
            (via opleverbewijs.nl en opleverbewijs.online) en{' '}
            <a
              href="https://sollicitatiedossier.nl/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--accent-cobalt)] underline"
            >
              Sollicitatiedossier.nl
            </a>{' '}
            (sollicitatiedossier.nl)), voor zowel particuliere gebruikers (Consumenten) als zakelijke gebruikers (zzp’ers, inspecteurs, vastgoedbeheerders, installateurs, loopbaancoaches, adviseurs en organisaties).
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
              <strong>1.1 Ondernemer (Qrispon):</strong> {SITE_CONFIG.brandName}, ingeschreven bij
              de Kamer van Koophandel onder nummer {SITE_CONFIG.contact.kvkNumber} en
              BTW-identificatienummer {SITE_CONFIG.contact.vatNumber} ({SITE_CONFIG.contact.country}
              ), bereikbaar via{' '}
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="font-semibold text-[var(--accent-cobalt)] underline"
              >
                {SITE_CONFIG.contact.email}
              </a>{' '}
              en actief via {SITE_CONFIG.domains.nl}, {SITE_CONFIG.domains.com} en de daaraan
              gekoppelde afzonderlijke tool-websites, waaronder{' '}
              <span className="font-mono text-xs">opleverbewijs.nl</span> (en{' '}
              <span className="font-mono text-xs">opleverbewijs.online</span>) en{' '}
              <span className="font-mono text-xs">sollicitatiedossier.nl</span> (gezamenlijk hierna:{' '}
              <strong>Qrispon</strong>). Aanvullende bedrijfsgegevens zijn tevens opgenomen in het
              Colofon.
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
              op iedere overeenkomst en elk gebruik met betrekking tot de centrale tool-hub en alle
              afzonderlijke Qrispon-tools, zowel voor gratis als betaalde functionaliteiten,
              rapportages en abonnementen.
            </p>
            <p>
              <strong>1.6 Uitsluiting andere voorwaarden &amp; actieve terhandstelling:</strong>{' '}
              Eventuele inkoop- of andere voorwaarden van de Zakelijke Gebruiker worden uitdrukkelijk
              van de hand gewezen. Deze Algemene Voorwaarden worden vóór het sluiten van een
              overeenkomst of betaalde afname actief langs elektronische weg ter beschikking
              gesteld (art. 6:234 BW), uitdrukkelijk aanvaard via een niet-vooraf-aangevinkt
              akkoordveld (clickwrap) en kunnen via <span className="font-mono text-xs">/algemene-voorwaarden</span>{' '}
              en de knop <em>Afdrukken / opslaan als PDF</em> te allen tijde als duurzaam document
              worden opgeslagen. Bij betaalde bestellingen worden de voorwaarden bovendien meegezonden
              bij de orderbevestiging.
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
              pilot-concepten dienen uitsluitend ter illustratie en zijn nimmer bindend.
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
              inspecties en dossiers (zoals onder meer woninginspecties en opleverrapporten onder
              BW 7:224 of de Wet goed verhuurderschap, EP-online/EPBD/GACS-beoordelingen,
              EV-laadcapaciteit, NEN-normeringen, UWV-/Tweede Spoor-overzichten, 2026
              bruto-netto-indicaties, BW Boek 7 contractcontroles of netcongestie-vraagstukken) door
              een daartoe bevoegde en gecertificeerde deskundige, voordat op basis daarvan
              beslissingen worden genomen, offertes worden uitgebracht, vergunningen of
              aansluitingen worden aangevraagd of werkzaamheden worden uitgevoerd. Voor
              woninginspectietools (zoals Opleverbewijs) geldt dat de gebruiker zelf
              verantwoordelijk is voor de juiste feitelijke opname, toelichting en ondertekening
              door partijen; voor sollicitatie- en coachtools (zoals Sollicitatiedossier.nl) geldt
              dat geen medische of bijzondere persoonsgegevens (art. 9 AVG) worden opgeslagen.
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
              specifieke rapportages, exports of aanvullende functies (zoals losse inspecties,
              bundels of archiefmodules bij <em>Opleverbewijs</em> en het pakket{' '}
              <em>Persoonlijk</em> à € 14 incl. 21% btw met directe zero-PII <code>SM1</code>-sleutel
              bij <em>Sollicitatiedossier.nl</em>), of (c) een <strong>abonnement</strong> voor
              doorlopend gebruik van een digitale dienst gedurende een overeengekomen periode
              (zoals <em>Zakelijk Pro / Elite</em> bij <em>Opleverbewijs</em> en{' '}
              <em>Zakelijk / Coach</em> à € 19/mnd of € 190/jr excl. 21% btw bij{' '}
              <em>Sollicitatiedossier.nl</em>).
            </p>
            <p>
              <strong>3.2 Precontractuele informatie (art. 6:230m BW):</strong> Prijzen (inclusief
              btw voor Consumenten, exclusief btw voor Zakelijke Gebruikers), minimumduur,
              opzegwijze, klachtenprocedure, eventueel modelformulier voor ontbinding en specifieke
              productkenmerken worden vóór het sluiten van een betaalde overeenkomst duidelijk in de
              checkout van de betreffende tool-website vermeld.
            </p>
            <p>
              <strong>3.3 Gratis basisdeel zonder tegenprestatie:</strong> Voor het gratis basisdeel
              is géén betaling verschuldigd en worden géén persoonsgegevens of accountregistratie als
              tegenprestatie gevraagd (uitsluitend strikt technisch noodzakelijke verwerking om de
              webpagina of tool weer te geven). Hierdoor valt het gratis basisdeel buiten het
              wettelijke consumenten-conformiteitsregime van titel 7.1AA van Boek 7 BW (art. 7:50ab
              lid 3 BW) en Richtlijn (EU) 2019/770.
            </p>
            <p>
              <strong>
                3.4 Herroepingsrecht &amp; evenredige betaling (Consumenten):
              </strong>{' '}
              Wanneer een Consument een eenmalige digitale tool-unlock of digitale rapportage
              aanschaft die niet op een materiële drager wordt geleverd en direct na betaling
              beschikbaar wordt gesteld (waaronder het eenmalige pakket <em>Persoonlijk</em> van{' '}
              <em>Sollicitatiedossier.nl</em> en losse inspectierapporten van <em>Opleverbewijs</em>),
              stemt de Consument in de checkout uitdrukkelijk in met directe levering en verklaart
              hij afstand te doen van zijn wettelijke herroepingsrecht van 14 dagen zodra de
              levering start (art. 6:230p aanhef en onder g BW). Bij een doorlopend abonnement
              (digitale dienst) verzoekt de Consument bij directe activering om onmiddellijke start
              tijdens de bedenktijd (art. 6:230p onder d BW); indien de Consument binnen 14 dagen
              herroept, is hij op grond van art. 6:230s lid 4 jo. art. 6:230m lid 1 sub j BW een
              evenredig bedrag verschuldigd voor het reeds geleverde deel van de dienst, waarover
              hij vooraf in de checkout wordt geïnformeerd. Qrispon bevestigt toestemming en afstand
              op een duurzame gegevensdrager (art. 6:230t lid 2 BW). Opzegging of herroeping kan
              altijd via{' '}
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="font-semibold text-[var(--accent-cobalt)] underline"
              >
                {SITE_CONFIG.contact.email}
              </a>
              .
            </p>
            <p>
              <strong>3.5 Looptijd &amp; opzegging (Wet Van Dam):</strong> Een abonnement met een
              Consument wordt na de initiële bepaalde looptijd niet stilzwijgend voor een nieuwe
              vaste termijn verlengd, maar loopt hoogstens door voor onbepaalde tijd waarbij de
              Consument te allen tijde <strong>maandelijks kosteloos kan opzeggen</strong> met een
              opzegtermijn van maximaal één (1) maand (art. 6:236 sub j en o BW).
            </p>
            <p>
              <strong>
                3.6 Prijswijzigingen &amp; jaarlijkse indexering (CBS Consumentenprijsindex):
              </strong>{' '}
              Qrispon is gerechtigd om tarieven voor doorlopende abonnementen en aanvullende
              bewaartermijn- of archiefmodules (waaronder abonnementen en 3- of 7-jaars
              archiefuitbreidingen binnen Opleverbewijs en Zakelijk / Coach-abonnementen binnen
              Sollicitatiedossier.nl) éénmaal per kalenderjaar per{' '}
              <strong>1 januari</strong> te indexeren op basis van de meest recente
              jaarmutatie van de{' '}
              <strong>CBS Consumentenprijsindex (CPI, reeks alle huishoudens)</strong> zoals
              gepubliceerd door het Centraal Bureau voor de Statistiek (bij een negatieve mutatie
              blijven de geldende tarieven ten minste gelijk). Voor{' '}
              <strong>Zakelijke Gebruikers</strong> geeft een reguliere jaarlijkse CPI-indexering
              geen recht op tussentijdse ontbinding; overige tariefwijzigingen worden ten minste 30
              dagen vóór inwerkingtreding aangekondigd. Voor <strong>Consumenten</strong> geldt dat
              iedere prijswijziging ten minste <strong>30 dagen vooraf</strong> schriftelijk of per
              e-mail wordt aangekondigd en dat een prijsverhoging binnen drie (3) maanden na het
              sluiten van de overeenkomst — of een verhoging die uitgaat boven de objectieve CBS
              CPI-indexatie — de Consument het wettelijke recht geeft het abonnement vóór de
              ingangsdatum kosteloos op te zeggen (art. 6:236 sub i en art. 6:237 sub c BW).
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
              ononderbroken of compatibel met iedere configuratie functioneren.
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
                aansprakelijkheid van Qrispon jegens Zakelijke Gebruikers — voor zover wettelijk
                toegestaan — uitgesloten. Bij betaald zakelijk gebruik is Qrispon uitsluitend
                aansprakelijk voor <strong>directe schade</strong> (uitsluitend de redelijke kosten
                ter vaststelling van de oorzaak en omvang van de schade en redelijke kosten voor
                herstel of vervangende functionaliteit, met uitsluiting van alle gevolgschade) die
                het rechtstreekse gevolg is van een toerekenbare tekortkoming van Qrispon. De
                totale cumulatieve aansprakelijkheid per gebeurtenis of reeks van samenhangende
                gebeurtenissen is beperkt tot maximaal het bedrag (exclusief btw) dat de Zakelijke
                Gebruiker heeft betaald voor de betreffende eenmalige aankoop, dan wel in de twaalf
                (12) maanden voorafgaand aan de schadeveroorzakende gebeurtenis heeft betaald voor
                het betreffende abonnement, met een maximum van <strong>€ 500,-</strong> per jaar,
                voor zover wettelijk toegestaan. Deze beperkingen gelden niet bij opzet of bewuste
                roekeloosheid van de bedrijfsleiding van Qrispon; aansprakelijkheid voor
                hulppersonen (art. 6:76 BW) is uitgesloten voor zover wettelijk toegestaan.
              </p>
              <p>
                <strong>5.3 Consumenten (B2C) &amp; dwingend EU-/NL-recht:</strong> De in dit
                artikel opgenomen uitsluitingen en beperkingen gelden jegens Consumenten uitsluitend{' '}
                <em>voor zover wettelijk toegestaan</em>. Bij een eventueel gebrek aan conformiteit
                van een betaalde digitale tool of dienst krijgt Qrispon eerst de gelegenheid tot
                kosteloos <strong>herstel binnen een redelijke termijn</strong>, voordat een recht
                op prijsvermindering of ontbinding ontstaat; ontbinding is uitgesloten bij een
                tekortkoming van geringe betekenis. Niets in deze voorwaarden beperkt of sluit de
                dwingendrechtelijke rechten en aanspraken uit die voortvloeien uit Boek 6 en Titel
                7.1AA van het{' '}
                <a
                  href="https://wetten.overheid.nl/BWBR0005289"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[var(--accent-cobalt)] underline"
                >
                  <span>Burgerlijk Wetboek Boek 6</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
                , de{' '}
                <a
                  href="https://wetten.overheid.nl/BWBR0046592"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[var(--accent-cobalt)] underline"
                >
                  <span>Implementatiewet digitale inhoud</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
                ,{' '}
                <a
                  href="https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32019L0770"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[var(--accent-cobalt)] underline"
                >
                  <span>Richtlijn (EU) 2019/770</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
                , de{' '}
                <a
                  href="https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024L2853"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[var(--accent-cobalt)] underline"
                >
                  <span>Richtlijn (EU) 2024/2853</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>{' '}
                (productaansprakelijkheid voor software) en{' '}
                <a
                  href="https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32016R0679"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[var(--accent-cobalt)] underline"
                >
                  <span>art. 82 AVG</span>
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
              van die termijn toerekenbaar tekort blijft schieten (tenzij nakoming blijvend
              onmogelijk is onder art. 6:74 lid 2 BW of verzuim van rechtswege intreedt onder art.
              6:83 BW).
            </p>
            <p>
              <strong>5.5 Verzekeringsplafond als vangnet:</strong> Indien in rechte komt vast te
              staan dat een in dit artikel opgenomen uitsluiting of beperking niet kan worden
              ingeroepen, is de aansprakelijkheid van Qrispon — voor zover wettelijk toegestaan —
              beperkt tot het bedrag dat in het desbetreffende geval onder de
              aansprakelijkheidsverzekering van Qrispon daadwerkelijk wordt uitgekeerd. Indien geen
              verzekeringsuitkering plaatsvindt, is de totale aansprakelijkheid — voor zover
              wettelijk toegestaan — beperkt tot het door de Gebruiker voor de betreffende tool
              betaalde factuurbedrag in de betreffende maand of het betreffende jaar tot het
              overeengekomen maximum.
            </p>
          </article>

          <article className="space-y-2.5">
            <h2 className="font-display text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
              Artikel 6 — Vrijwaring, overmacht, klachtplicht &amp; verjaring
            </h2>
            <p>
              <strong>6.1 Vrijwaring (Zakelijke Gebruikers):</strong> De Zakelijke Gebruiker
              vrijwaart Qrispon — voor zover wettelijk toegestaan — voor aanspraken van derden
              (waaronder opdrachtgevers, eindklanten, toezichthouders, keuringsinstanties en
              netbeheerders) tot vergoeding van schade, kosten of boetes voor zover deze
              voortvloeien uit onrechtmatig handelen, onjuiste invoer, het niet-naleven van de
              verificatieplicht uit art. 2.4 of een schending van deze Algemene Voorwaarden door de
              Zakelijke Gebruiker.
            </p>
            <p>
              <strong>6.2 Overmacht (art. 6:75 BW):</strong> Qrispon is niet gehouden tot nakoming
              of schadevergoeding indien zij daartoe verhinderd wordt door overmacht, waaronder mede
              verstaan externe cyberaanvallen of DDoS-aanvallen die ondanks redelijke
              beveiligingsmaatregelen optreden, storingen in telecommunicatie-, internet-, cloud- of
              hostinginfrastructuur, uitval van externe databronnen of API’s, stroomuitval en
              wijzigingen in wet- of regelgeving. Indien een overmachtssituatie langer dan 30
              dagen aanhoudt, kunnen beide partijen de overeenkomst kosteloos ontbinden met
              pro-rata restitutie van vooruitbetaalde, niet-genoten vergoedingen. Tegenover
              Consumenten blijven dwingende rechten bij langdurige niet-levering onverlet.
            </p>
            <p>
              <strong>6.3 Klachtplicht &amp; verjaring:</strong> Zakelijke Gebruikers dienen een
              vermeend gebrek of schadeoorzaak — voor zover wettelijk toegestaan en onverminderd
              eventuele reflexwerking — binnen bekwame tijd en uiterlijk binnen <strong>30 dagen</strong>{' '}
              na ontdekking schriftelijk en gemotiveerd te melden via{' '}
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="font-semibold text-[var(--accent-cobalt)] underline"
              >
                {SITE_CONFIG.contact.email}
              </a>{' '}
              (art. 6:89 BW). Iedere rechtsvordering van een Zakelijke Gebruiker verjaart door
              verloop van <strong>24 maanden</strong> na het ontstaan van de vordering, voor zover
              wettelijk toegestaan. Voor Consumenten met betrekking tot betaalde digitale inhoud of
              diensten gelden de wettelijke termijnen van titel 7.1AA BW, waaronder de wettelijke
              verjaringstermijn van 2 jaar na vaststelling van een gebrek (art. 7:50ak BW).
            </p>
          </article>

          <article className="space-y-2.5">
            <h2 className="font-display text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
              Artikel 7 — Intellectueel eigendom, rapportgebruik &amp; AVG
            </h2>
            <p>
              <strong>7.1 Intellectuele eigendomsrechten:</strong> Alle intellectuele
              eigendomsrechten (waaronder auteursrechten, databankrechten, merkrechten, broncode,
              algoritmen, rekenmodellen, teksten, vormgeving en logo’s) met betrekking tot de
              websites en tools van Qrispon berusten uitsluitend bij Qrispon of haar licentiegevers.
            </p>
            <p>
              <strong>7.2 Gebruiksrecht, eigen rapportages &amp; verboden handelingen:</strong> De
              Gebruiker verkrijgt een beperkt, niet-exclusief en niet-overdraagbaar recht om de
              websites en tools te gebruiken overeenkomstig hun bestemming. Zakelijke Gebruikers
              mogen zelf gegenereerde exports en rapportages gebruiken binnen hun eigen
              dienstverlening aan opdrachtgevers (met inachtneming van art. 2.4). Het is niet
              toegestaan om de software, broncode of rekenmodellen zelf te kopiëren, te
              decompileren, te reverse-engineeren, geautomatiseerd te scrapen of de veiligheid en
              beschikbaarheid van de systemen te verstoren.
            </p>
            <p>
              <strong>7.3 Privacy, EU-opslag &amp; Verwerkersbepalingen (art. 28 AVG):</strong> Op
              alle verwerkingen van persoonsgegevens is onze{' '}
              <a
                href="/privacyverklaring"
                onClick={(e) => {
                  if (onNavigatePrivacy) {
                    e.preventDefault();
                    onNavigatePrivacy();
                  }
                }}
                className="font-semibold text-[var(--accent-cobalt)] underline"
              >
                Privacyverklaring
              </a>{' '}
              van toepassing. Voor <strong>Sollicitatiedossier.nl</strong> en het gratis
              basisdeel van <strong>Opleverbewijs</strong> geldt dat alle dossiers en
              cliëntwerkruimten uitsluitend lokaal op het apparaat van de gebruiker of coach worden
              bewaard (nul centrale dossieropslag door Qrispon; loopbaancoaches zijn zelf
              verwerkingsverantwoordelijke voor lokale cliëntmappen). Bij betaalde zakelijke
              EU-cloudkluizen van <strong>Opleverbewijs</strong> (<em>Zakelijk Pro / Elite</em>)
              treedt de Zakelijke Gebruiker op als verwerkingsverantwoordelijke en Qrispon als{' '}
              <strong>verwerker</strong> in de zin van art. 28 AVG. Daarop zijn de volgende
              kernwaarborgen van toepassing (art. 28 lid 3 AVG): (a) verwerking uitsluitend op
              gedocumenteerde instructie van de klant voor het uitvoeren en bewaren van
              woninginspectiedossiers; (b) strikte geheimhouding en toegangsbeperking (RLS &amp;
              MFA); (c) primaire opslag binnen de EER (EU-regio Ierland, <code>eu-west-1</code>)
              met automatische EXIF-/GPS-verwijdering en vaste bewaartermijnen (12 mnd, 3 jr of 7 jr);
              (d) actuele subverwerkerslijst in de Privacyverklaring; (e) melding van een
              beveiligingsinbreuk (datalek) aan de zakelijke klant zonder onredelijke vertraging
              (streefdoel binnen 24 uur na kennisname); en (f) directe bijstand bij inzage, export
              (JSON/PDF) en verwijdering van dossiers.
            </p>
          </article>

          <article className="space-y-2.5">
            <h2 className="font-display text-lg font-bold" style={{ color: 'var(--ink-primary)' }}>
              Artikel 8 — Wijzigingen, klachten, toepasselijk recht &amp; conversie
            </h2>
            <p>
              <strong>8.1 Wijziging van de voorwaarden:</strong> Qrispon mag deze Algemene
              Voorwaarden wijzigen. De actuele versie is steeds beschikbaar via{' '}
              <span className="font-mono text-xs">/algemene-voorwaarden</span>. Bij een wezenlijke,
              nadelige wijziging voor een doorlopend Consumentenabonnement stelt Qrispon de
              Consument vooraf op de hoogte en heeft de Consument het recht het abonnement vóór
              inwerkingtreding kosteloos op te zeggen (art. 6:237 sub c BW).
            </p>
            <p>
              <strong>8.2 Klachten:</strong> Klachten of vragen over de dienstverlening kunnen
              worden gericht aan{' '}
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="font-semibold text-[var(--accent-cobalt)] underline"
              >
                {SITE_CONFIG.contact.email}
              </a>
              .
            </p>
            <p>
              <strong>8.3 Toepasselijk recht &amp; bevoegde rechter:</strong> Op deze Algemene
              Voorwaarden en alle rechtsverhoudingen tussen Qrispon en de Gebruiker is uitsluitend
              Nederlands recht van toepassing (met uitsluiting van het Weens Koopverdrag).
              Geschillen met Zakelijke Gebruikers worden voorgelegd aan de bevoegde rechter in het
              arrondissement waarin Qrispon is gevestigd, met dien verstande dat een kleine
              Zakelijke Gebruiker die een beroep kan doen op reflexwerking van art. 6:237 sub n BW
              gedurende één maand nadat Qrispon zich schriftelijk op dit beding beroept alsnog kan
              kiezen voor de volgens de wet bevoegde rechter. Voor Consumenten geldt altijd de op
              grond van de wet bevoegde rechter.
            </p>
            <p>
              <strong>8.4 Nietigheid &amp; conversie (art. 3:42 BW):</strong> Indien enige bepaling
              in deze Algemene Voorwaarden nietig is of vernietigd wordt, blijven de overige
              bepalingen volledig van kracht. De nietige of vernietigde bepaling wordt geacht te
              zijn omgezet in een geldige bepaling die wat doel en strekking betreft het dichtst
              bij de oorspronkelijke bepaling en de maximaal wettelijk toegestane
              aansprakelijkheidsbeperking aansluit.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};
