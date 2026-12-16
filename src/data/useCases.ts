export type UseCaseDomain = 'Dagelijks leven' | 'Maatschappelijk nut' | 'Zakelijk & ZZP';
export type UseCasePlatform = 'Web' | 'Mobiel & PWA';
export type ToolIconName =
  | 'battery-charging'
  | 'map-pin'
  | 'car'
  | 'activity'
  | 'home'
  | 'zap'
  | 'building-2'
  | 'heart-handshake';

export interface QrisponTool {
  id: string;
  title: string;
  domain: UseCaseDomain;
  platform: UseCasePlatform;
  iconName: ToolIconName;
  toolUrl: string;
  hostLabel: string;
  isLive: boolean;
  statusLabel: 'Dummy-voorbeeld';
  shortSummary: string;
  problemSolved: string;
  howItWorks: string[];
  privacyNote: string;
}

export type UseCaseItem = QrisponTool;

export const USE_CASES: QrisponTool[] = [
  {
    id: 'batterijcheck-nl',
    title: 'BatterijCheck NL',
    domain: 'Dagelijks leven',
    platform: 'Web',
    iconName: 'battery-charging',
    toolUrl: 'https://batterijcheck.nl',
    hostLabel: 'batterijcheck.nl',
    isLive: false,
    statusLabel: 'Dummy-voorbeeld',
    shortSummary:
      'Thuisbatterij & Terugleverkosten Calculator: helpt Nederlandse huishoudens met zonnepanelen onafhankelijk en zonder verkooppraatjes te berekenen of een thuisbatterij financieel rendabel is.',
    problemSolved:
      'Huishoudens krijgen vaak tegenstrijdige en commercieel gekleurde adviezen over terugleverkosten, saldering en de terugverdientijd van een thuisbatterij.',
    howItWorks: [
      'Rekenmodel op basis van eigen jaarverbruik, opwek en terugleverkosten.',
      'Geen verkooptrechter of verplichte offerte-aanvraag achteraf.',
      'Dummy-voorbeeld van een compacte Qrispon-rekenhulp op een eigen domein.',
    ],
    privacyNote: 'Alleen energiegetallen voor de berekening; geen adres- of klantprofiel nodig.',
  },
  {
    id: 'gpk-navigatie',
    title: 'GPK Navigatie',
    domain: 'Maatschappelijk nut',
    platform: 'Mobiel & PWA',
    iconName: 'map-pin',
    toolUrl: 'https://gpknavigatie.nl',
    hostLabel: 'gpknavigatie.nl',
    isLive: false,
    statusLabel: 'Dummy-voorbeeld',
    shortSummary:
      'Voor mensen met een Gehandicaptenparkeerkaart (GPK) in Nederland: real-time parkeer- en navigatie-informatie, gemeentelijke regelgeving en automatische aanmeldondersteuning bij scanauto’s.',
    problemSolved:
      'Parkeerregels voor GPK-houders verschillen per gemeente en digitale aanmelding tegen scanauto’s is onderweg vaak omslachtig.',
    howItWorks: [
      'Direct overzicht van dichtstbijzijnde gehandicaptenparkeerplaatsen en lokale voorwaarden.',
      'Snelle aanmeldhulp voor gemeenten die kentekenregistratie gebruiken.',
      'Grote, rustige bediening voor onderweg op smartphone of tablet.',
    ],
    privacyNote: 'Dataminimalisatie: alleen benodigde locatie- en kentekeninvoer tijdens gebruik.',
  },
  {
    id: 'tweedehands-auto-koop',
    title: '2dehands Auto Koopadvies',
    domain: 'Dagelijks leven',
    platform: 'Web',
    iconName: 'car',
    toolUrl: 'https://autokoopcheck.nl',
    hostLabel: 'autokoopcheck.nl',
    isLive: false,
    statusLabel: 'Dummy-voorbeeld',
    shortSummary:
      'Ondersteunt particulieren bij het beslissen over en onderhandelen van een tweedehands auto voor een specifiek merk en type.',
    problemSolved:
      'Kopers missen bij een bezichtiging vaak de model-specifieke aandachtspunten, bekende kwalen en reële onderhandelingsruimte.',
    howItWorks: [
      'Compacte beslishulp per merk, model en bouwjaar met concrete controlepunten.',
      'Heldere onderhandelingstips op basis van onderhoudshistorie en aandachtspunten.',
      'Direct tijdens of vóór de proefrit te openen zonder account.',
    ],
    privacyNote: 'Geen verplicht profiel of koppeling met autodealers.',
  },
  {
    id: 'netcongestie-hulp',
    title: 'Netcongestie Hulp',
    domain: 'Zakelijk & ZZP',
    platform: 'Web',
    iconName: 'activity',
    toolUrl: 'https://netcongestiehulp.nl',
    hostLabel: 'netcongestiehulp.nl',
    isLive: false,
    statusLabel: 'Dummy-voorbeeld',
    shortSummary:
      'Voor zowel particulieren als bedrijven en adviseurs: helder inzicht in netcongestie, aansluitcapaciteit, piekbelasting en haalbare vervolgstappen.',
    problemSolved:
      'Onduidelijkheid over transportcapaciteit en piekbelasting vertraagt verduurzaming en uitbreiding bij zowel bedrijven als woningeigenaren.',
    howItWorks: [
      'Brengt gecontracteerd vermogen, piekverbruik en alternatieven overzichtelijk in kaart.',
      'Toont concrete vervolgstappen voor energiebeheer, fasering of opslag.',
      'Dummy-voorbeeld voor installateurs, adviseurs en eindgebruikers.',
    ],
    privacyNote: 'Aansluitgegevens blijven bij de gebruiker en worden niet verhandeld.',
  },
  {
    id: 'nederlandse-woninginspectie',
    title: 'Nederlandse Woninginspectie',
    domain: 'Zakelijk & ZZP',
    platform: 'Mobiel & PWA',
    iconName: 'home',
    toolUrl: 'https://woninginspectieapp.nl',
    hostLabel: 'woninginspectieapp.nl',
    isLive: false,
    statusLabel: 'Dummy-voorbeeld',
    shortSummary:
      'Mobile-first woninginspectie-app voor inspecteurs, makelaars en zzp’ers om bouwkundige opnames, foto’s en aandachtspunten op locatie vast te leggen.',
    problemSolved:
      'Op locatie werken inspecteurs vaak met losse foto’s en omslachtige formulieren die achteraf op kantoor opnieuw moeten worden overgetypt.',
    howItWorks: [
      'Gestructureerde opnamelijst per bouwdeel met directe fotokoppeling.',
      'Ontworpen voor vlotte bediening met één hand tijdens een inspectieronde.',
      'Levert een overzichtelijke samenvatting op zonder zware kantoorsoftware.',
    ],
    privacyNote: 'Alleen opnamegegevens die de inspecteur zelf vastlegt.',
  },
  {
    id: 'evlaadcheck',
    title: 'EVLaadcheck',
    domain: 'Dagelijks leven',
    platform: 'Web',
    iconName: 'zap',
    toolUrl: 'https://evlaadcheck.nl',
    hostLabel: 'evlaadcheck.nl',
    isLive: false,
    statusLabel: 'Dummy-voorbeeld',
    shortSummary:
      'Elektrische Auto Occasion Batterij- & LaadsnelheidCheck: helpt kopers van een gebruikte EV checken hoe snel de auto echt laadt (1-fase vs. 3-fase, DC-snelladen) en hoe je de accustatus beoordeelt.',
    problemSolved:
      'Bij gebruikte elektrische auto’s zijn boordladers (1-fase vs. 3-fase), werkelijke DC-laadsnelheid en accudegradatie vaak onduidelijk in advertenties.',
    howItWorks: [
      'Vergelijkt boordlader (AC) en snellaadcurve (DC) in begrijpelijke laadtijden.',
      'Biedt een checklist om de accustatus (SoH) tijdens bezichtiging te beoordelen.',
      'Geen verkooppraatjes; direct toepasbaar op elke occasion-advertentie.',
    ],
    privacyNote: 'Geen account nodig en geen tracking over autoportals heen.',
  },
  {
    id: 'gacs-tool',
    title: 'GACS Inventarisatie Tool',
    domain: 'Zakelijk & ZZP',
    platform: 'Mobiel & PWA',
    iconName: 'building-2',
    toolUrl: 'https://gacstool.nl',
    hostLabel: 'gacstool.nl',
    isLive: false,
    statusLabel: 'Dummy-voorbeeld',
    shortSummary:
      'Interactieve GACS-inventarisatieapp voor het opbouwen van portefeuilledossiers met foto’s, energielabelgegevens en plattegronden met aantekeningen.',
    problemSolved:
      'Voor gebouwenbeheerders en inspecteurs kost het opbouwen van een compleet GACS-dossier vaak onnodig veel handmatig knip- en plakwerk.',
    howItWorks: [
      'Combineert installatie-opname, foto’s en energielabelgegevens in één werkstroom.',
      'Ondersteunt plattegronden met directe aantekeningen per gebouwonderdeel.',
      'Dummy-voorbeeld voor zakelijke energie- en gebouwprofessionals.',
    ],
    privacyNote: 'Dossierinformatie blijft onder beheer van de uitvoerende gebruiker.',
  },
  {
    id: 'nabestaanden-app',
    title: 'Nabestaanden App',
    domain: 'Maatschappelijk nut',
    platform: 'Web',
    iconName: 'heart-handshake',
    toolUrl: 'https://nabestaanden.nl',
    hostLabel: 'nabestaanden.nl',
    isLive: false,
    statusLabel: 'Dummy-voorbeeld',
    shortSummary:
      'Rustige, stapsgewijze begeleiding bij praktische regelzaken na een overlijden, overzichtelijk per fase in heldere Nederlandse taal.',
    problemSolved:
      'Na een overlijden krijgen nabestaanden te maken met tientallen instanties tegelijk. Algemene portals zijn vaak te zakelijk of versnipperd.',
    howItWorks: [
      'Ingedeeld in overzichtelijke tijdfasen: eerste dagen, eerste weken en afronding.',
      'Heldere Nederlandse taal zonder juridisch jargon.',
      'Geen accountverplichting of opdringerige meldingen.',
    ],
    privacyNote: 'Geen account nodig; maximale rust en privacy op een kwetsbaar moment.',
  },
];

export const QRISPON_TOOLS = USE_CASES;
