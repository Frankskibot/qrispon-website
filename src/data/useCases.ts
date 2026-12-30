export type UseCaseDomain = 'Dagelijks leven' | 'Maatschappelijk nut' | 'Zakelijk & ZZP';
export type UseCasePlatform = 'Web' | 'Mobiel & PWA';
export type ToolStatusLabel = 'Live product' | 'Pilot / Op aanvraag';
export type ToolIconName =
  | 'battery-charging'
  | 'briefcase'
  | 'map-pin'
  | 'car'
  | 'activity'
  | 'home'
  | 'zap'
  | 'building-2'
  | 'heart-handshake'
  | 'sparkles';

export interface QrisponTool {
  id: string;
  title: string;
  domain: UseCaseDomain;
  platform: UseCasePlatform;
  iconName: ToolIconName;
  toolUrl: string;
  hostLabel: string;
  isLive: boolean;
  statusLabel: ToolStatusLabel;
  commercialModel: string;
  shortSummary: string;
  problemSolved: string;
  howItWorks: string[];
  privacyNote: string;
}

export type UseCaseItem = QrisponTool;

export const USE_CASES: QrisponTool[] = [
  {
    id: 'nederlandse-woninginspectie',
    title: 'Opleverbewijs (Woninginspectie)',
    domain: 'Zakelijk & ZZP',
    platform: 'Mobiel & PWA',
    iconName: 'home',
    toolUrl: 'https://opleverbewijs.nl',
    hostLabel: 'opleverbewijs.nl',
    isLive: true,
    statusLabel: 'Live product',
    commercialModel: 'Gratis lokaal · € 4,95 los · B2B-jaarcontracten',
    shortSummary:
      'Mobile-first woninginspectie- en opleverrapport-platform voor vastgoedorganisaties, beheerders en particulieren: begin-, voor- en eindinspecties, foto-annotatie, EP-online energielabel, PDOK kadaster en A4 PDF.',
    problemSolved:
      'Verhuurders, beheerders en particulieren missen een eenduidig, juridisch sterk opleverrapport met foto-markeringen, meterstanden en herstelafspraken onder BW 7:224 en de Wet goed verhuurderschap.',
    howItWorks: [
      'Automatisch adres-, kadaster- en energielabel-lookup via PDOK en EP-online.',
      'Offline-first PWA met automatische EXIF-/GPS-stripping en SHA-256 verzegeling.',
      'Direct inzetbaar met gratis lokale modus, losse aankoop (iDEAL | Wero) of meerjarig B2B-archief.',
    ],
    privacyNote: 'Gratis modus 100% lokaal op apparaat; betaald EU-cloudarchief (Ierland, eu-west-1).',
  },
  {
    id: 'sollicitatiedossier-nl',
    title: 'Sollicitatiedossier.nl',
    domain: 'Maatschappelijk nut',
    platform: 'Mobiel & PWA',
    iconName: 'briefcase',
    toolUrl: 'https://sollicitatiedossier.nl',
    hostLabel: 'sollicitatiedossier.nl',
    isLive: true,
    statusLabel: 'Live product',
    commercialModel: 'Gratis basis (€ 0) · € 14 eenmalig · Coach € 19/mnd',
    shortSummary:
      'Privacy-first sollicitatie- en UWV-dossier (6 talen incl. AR-RTL) voor sollicitanten en loopbaancoaches: vacatureteksten lokaal bewaren, >7-dagen opvolgseintje, 2026 bruto-netto aanbodvergelijker en A4 UWV- of Tweede Spoor PDF.',
    problemSolved:
      'Sollicitanten en loopbaancoaches verliezen overzicht over verlopen vacaturelinks, UWV 4-wekenritmes, opvolgtermijnen en Poortwachter Tweede Spoor-dossiers — zonder persoonlijke loopbaangegevens naar een centrale database of cloud-AI te willen uploaden.',
    howItWorks: [
      '100% lokale opslag (IndexedDB) met 4-weken UWV-ritmeteller, deterministische >7-dagen opvolgreminder (0% AI) en 6 talen (NL/EN/DE/FR/TR/AR-RTL).',
      '2026 bruto-netto aanbodvergelijker, BW Boek 7 contractcheck, lokale ESCO CV-match, WCAG 2.2 AA/AAA toegankelijkheid en opt-out € 0 PDOK/CBS/Wikipedia-open data.',
      'Direct gratis te gebruiken (€ 0); Persoonlijk (€ 14 eenmalig incl. btw) of Zakelijk / Coach (€ 19/mnd of € 190/jaar excl. btw) met AES-256-GCM versleutelde .sdossier-overdracht.',
    ],
    privacyNote:
      '100% lokaal op eigen apparaat (IndexedDB), geen account, geen centrale database, geen trackingcookies en 0% cloud-AI; licenties werken via zero-PII ECDSA SM1-sleutels.',
  },
  {
    id: 'split-decision',
    title: 'SPLIT // DECISION',
    domain: 'Dagelijks leven',
    platform: 'Mobiel & PWA',
    iconName: 'sparkles',
    toolUrl: 'https://splitdecision.nl',
    hostLabel: 'splitdecision.nl',
    isLive: true,
    statusLabel: 'Live product',
    commercialModel: 'Gratis basis (€ 0) · € 1,49–€ 4,99 los · Horeca € 39/mnd',
    shortSummary:
      'Interactief dilemma party game (8 talen incl. TR & AR-MA RTL) met 1.187+ kaarten, live QR-telefoon multiplayer, Smart TV-modus (/tv), Debat Arena, ‘Wie van ons?’ en optionele 18+ Drankspel-modus (inclusief alcoholvrij alternatief).',
    problemSolved:
      'Groepen, gezinnen en horecalocaties zoeken een snelle, meertalige party game zonder app-installatie, accountdwang of irritante abonnementen en trackers.',
    howItWorks: [
      'Direct spelen via offline Pass & Play, QR-telefoons (/join) of 16:9 Smart TV-weergave (/tv) zonder account.',
      'Inclusief 5 themapacks, Blind Wedden, printbaar A4 PDF-kaartendeck, Voice Host en 4 Web Audio soundboards.',
      'Eenmalige uitbreidingen (€ 1,49–€ 4,99 via Stripe) of B2B Horeca & Bedrijfsborrel Suite (€ 39/mnd of € 490/jr).',
    ],
    privacyNote:
      'Zero accounts, zero advertentietrackers en 100% lokale speldata; ontgrendelingen lopen via EU-servers (Ierland, eu-west-1) met 12-tekens herstelcode.',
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
    statusLabel: 'Pilot / Op aanvraag',
    commercialModel: 'B2B-jaarcontract · Partner-uitrol',
    shortSummary:
      'Interactieve GACS- en EPBD-inventarisatieapp voor gebouwenbeheerders, installateurs en adviseurs: portefeuilledossiers met foto’s, energielabelgegevens en geannoteerde plattegronden.',
    problemSolved:
      'Voor gebouwenbeheerders en inspecteurs kost het opbouwen van een aantoonbaar GACS-portefeuilledossier voor EU-regelgeving vaak onnodig veel handmatig knip- en plakwerk.',
    howItWorks: [
      'Combineert installatie-opname, foto’s en EP-online labeldata in één gestructureerde werkstroom.',
      'Ondersteunt plattegronden met directe aantekeningen per gebouwonderdeel.',
      'Inzetbaar als eigen domein-pilot of B2B2C-portefeuilletemplate voor adviesbureaus.',
    ],
    privacyNote: 'EU-only verwerking; dossierinformatie blijft onder beheer van de uitvoerende organisatie.',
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
    statusLabel: 'Pilot / Op aanvraag',
    commercialModel: 'B2B multi-EAN licentie · Adviseurs',
    shortSummary:
      'Voor installateurs, energieadviseurs en bedrijven: helder inzicht in netcongestie, gecontracteerd vermogen, piekbelasting en haalbare vervolgstappen per aansluiting.',
    problemSolved:
      'Onduidelijkheid over transportcapaciteit en piekbelasting vertraagt verduurzaming, laadinfrastructuur en bedrijfsuitbreiding.',
    howItWorks: [
      'Brengt gecontracteerd vermogen, kwartierpieken en alternatieven overzichtelijk in kaart.',
      'Toont concrete scenario’s voor energiebeheer, fasering of batterijopslag.',
      'Geschikt als lichte advies- en klantintake-tool voor energiepartners.',
    ],
    privacyNote: 'Aansluit- en meetgegevens blijven bij de gebruiker en worden niet verhandeld.',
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
    statusLabel: 'Pilot / Op aanvraag',
    commercialModel: 'Gemeenten & B2B2C · Gratis basisdeel',
    shortSummary:
      'Voor mensen met een Gehandicaptenparkeerkaart (GPK) in Nederland: real-time parkeer- en navigatie-informatie, gemeentelijke regelgeving en aanmeldondersteuning bij scanauto’s.',
    problemSolved:
      'Parkeerregels voor GPK-houders verschillen per gemeente en digitale aanmelding tegen scanauto’s is onderweg vaak omslachtig.',
    howItWorks: [
      'Direct overzicht van dichtstbijzijnde gehandicaptenparkeerplaatsen en lokale voorwaarden.',
      'Snelle aanmeldhulp voor gemeenten die kentekenregistratie gebruiken.',
      'Grote, toegankelijke bediening (WCAG 2.1 AA) voor onderweg op smartphone of tablet.',
    ],
    privacyNote: 'Dataminimalisatie: alleen benodigde locatie- en kentekeninvoer tijdens actief gebruik.',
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
    statusLabel: 'Pilot / Op aanvraag',
    commercialModel: 'B2B2C-uitvaartpartners · Rustige B2C',
    shortSummary:
      'Rustige, stapsgewijze begeleiding bij praktische regelzaken na een overlijden, overzichtelijk per tijdfase in heldere Nederlandse taal zonder accountdwang.',
    problemSolved:
      'Na een overlijden krijgen nabestaanden te maken met tientallen instanties tegelijk, terwijl algemene portals vaak te zakelijk of versnipperd zijn.',
    howItWorks: [
      'Ingedeeld in overzichtelijke tijdfasen: eerste dagen, eerste weken en afronding.',
      'Heldere Nederlandse taal zonder juridisch jargon en zonder opdringerige meldingen.',
      'Inzetbaar als witte-label of partneromgeving voor uitvaartorganisaties.',
    ],
    privacyNote: 'Geen verplicht account; maximale rust en privacy op een kwetsbaar moment.',
  },
  {
    id: 'batterijcheck-nl',
    title: 'BatterijCheck NL',
    domain: 'Dagelijks leven',
    platform: 'Web',
    iconName: 'battery-charging',
    toolUrl: 'https://batterijcheck.nl',
    hostLabel: 'batterijcheck.nl',
    isLive: false,
    statusLabel: 'Pilot / Op aanvraag',
    commercialModel: 'Consumententool · B2B2C energiepartners',
    shortSummary:
      'Thuisbatterij & Terugleverkosten Calculator: helpt Nederlandse huishoudens met zonnepanelen onafhankelijk en zonder verkooppraatjes te berekenen of een thuisbatterij rendabel is.',
    problemSolved:
      'Huishoudens krijgen vaak tegenstrijdige en commercieel gekleurde adviezen over terugleverkosten, afbouw van saldering en terugverdientijd.',
    howItWorks: [
      'Rekenmodel op basis van eigen jaarverbruik, opwek en terugleverkosten.',
      'Geen verkooptrechter, geen verplichte offerte-aanvraag of leadverkoop achteraf.',
      'Directe uitkomst in de browser zonder persoonsgegevens in te voeren.',
    ],
    privacyNote: 'Alleen energiegetallen voor de berekening; geen adres- of klantprofiel nodig.',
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
    statusLabel: 'Pilot / Op aanvraag',
    commercialModel: 'Consumententool · Lease & occasion-partners',
    shortSummary:
      'Elektrische Auto Occasion Batterij- & LaadsnelheidCheck: helpt kopers van een gebruikte EV checken hoe snel de auto echt laadt (1-fase vs. 3-fase, DC-snelladen) en hoe je de accustatus beoordeelt.',
    problemSolved:
      'Bij gebruikte elektrische auto’s zijn boordladers, werkelijke DC-laadsnelheid en accudegradatie vaak onduidelijk in advertenties.',
    howItWorks: [
      'Vergelijkt boordlader (AC) en snellaadcurve (DC) in begrijpelijke laadtijden.',
      'Biedt een checklist om de accustatus (SoH) tijdens bezichtiging te beoordelen.',
      'Direct toepasbaar naast elke occasion-advertentie zonder inloggen.',
    ],
    privacyNote: 'Geen account nodig en geen tracking over autoportals heen.',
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
    statusLabel: 'Pilot / Op aanvraag',
    commercialModel: 'Gratis basisdeel · Eenmalige unlock',
    shortSummary:
      'Ondersteunt particulieren bij het beslissen over en onderhandelen van een tweedehands auto voor een specifiek merk, bouwjaar en type.',
    problemSolved:
      'Kopers missen bij een bezichtiging vaak de model-specifieke aandachtspunten, bekende kwalen en reële onderhandelingsruimte.',
    howItWorks: [
      'Compacte beslishulp per merk, model en bouwjaar met concrete controlepunten.',
      'Heldere onderhandelingstips op basis van onderhoudshistorie en aandachtspunten.',
      'Direct vóór of tijdens de proefrit te openen vanaf smartphone of desktop.',
    ],
    privacyNote: 'Geen verplicht profiel of koppeling met autodealers.',
  },
];

export const QRISPON_TOOLS = USE_CASES;
