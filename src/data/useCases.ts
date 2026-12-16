export type UseCaseDomain = 'Dagelijks leven' | 'Maatschappelijk nut' | 'Zakelijk & ZZP';
export type UseCasePlatform = 'Web' | 'Mobiel & PWA';
export type ToolIconName =
  | 'heart-handshake'
  | 'clipboard-list'
  | 'users'
  | 'wallet'
  | 'calendar-check'
  | 'building-2'
  | 'zap'
  | 'activity';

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
    id: 'nabestaanden-gids',
    title: 'Nabestaanden-gids',
    domain: 'Maatschappelijk nut',
    platform: 'Web',
    iconName: 'heart-handshake',
    toolUrl: 'https://nabestaanden.nl',
    hostLabel: 'nabestaanden.nl',
    isLive: false,
    statusLabel: 'Dummy-voorbeeld',
    shortSummary:
      'Rustige, stapsgewijze begeleiding bij praktische regelzaken na een overlijden, zonder account of dataverzameling.',
    problemSolved:
      'Na een overlijden krijgen nabestaanden te maken met tientallen instanties tegelijk. Algemene portals zijn vaak te zakelijk of versnipperd.',
    howItWorks: [
      'Draait op een eigen, lichte website zonder afleiding of commerciële pop-ups.',
      'Ingedeeld in overzichtelijke tijdfasen: eerste dagen, eerste weken en afronding.',
      'Voortgang blijft uitsluitend lokaal in de browser van de gebruiker.',
    ],
    privacyNote: 'Geen account nodig, geen opslag van persoonsgegevens op servers.',
  },
  {
    id: 'mantelzorg-overdracht',
    title: 'Mantelzorg-overdracht',
    domain: 'Maatschappelijk nut',
    platform: 'Mobiel & PWA',
    iconName: 'clipboard-list',
    toolUrl: 'https://mantelzorgoverdracht.nl',
    hostLabel: 'mantelzorgoverdracht.nl',
    isLive: false,
    statusLabel: 'Dummy-voorbeeld',
    shortSummary:
      'Eén compacte dagkaart waarmee familieleden en vrijwilligers afspraken, medicatie en aandachtspunten foutloos overdragen.',
    problemSolved:
      'Belangrijke zorgupdates verdwijnen snel in drukke groepschats, waardoor helpers onzeker zijn wat al gedaan is.',
    howItWorks: [
      'Drie vaste blokken: vandaag gedaan, afspraken en korte overdrachtsnotitie.',
      'Grote, toegankelijke tikvelden die ook voor oudere helpers prettig werken.',
      'Direct als zelfstandige PWA-app op het beginscherm te plaatsen.',
    ],
    privacyNote: 'Ontworpen voor dataminimalisatie: alleen noodzakelijke daginformatie.',
  },
  {
    id: 'buurtklussen-bord',
    title: 'Buurtklussen-bord',
    domain: 'Maatschappelijk nut',
    platform: 'Mobiel & PWA',
    iconName: 'users',
    toolUrl: 'https://buurtklussen.nl',
    hostLabel: 'buurtklussen.nl',
    isLive: false,
    statusLabel: 'Dummy-voorbeeld',
    shortSummary:
      'Laagdrempelig wijkbord voor klusdagen, groenonderhoud of burenhulp zonder verplichte accounts of spreadsheets.',
    problemSolved:
      'Lokale initiatieven verzanden vaak in lange e-mailketens of zware projecttools waar vrijwilligers niet op inloggen.',
    howItWorks: [
      'Direct overzicht van openstaande taken, benodigd gereedschap en tijdstippen.',
      'Intekenen met één tik en directe terugkoppeling naar de coördinator.',
      'Blijft ook leesbaar op locaties met zwakke mobiele dekking.',
    ],
    privacyNote: 'Geen publieke profielen of tracking tussen verschillende buurten.',
  },
  {
    id: 'rustige-budgetcheck',
    title: 'Rustige Budgetcheck',
    domain: 'Dagelijks leven',
    platform: 'Mobiel & PWA',
    iconName: 'wallet',
    toolUrl: 'https://budgetcheck.nl',
    hostLabel: 'budgetcheck.nl',
    isLive: false,
    statusLabel: 'Dummy-voorbeeld',
    shortSummary:
      'Eerlijk maand- en weekoverzicht van vaste lasten en opzegdata, volledig offline bruikbaar zonder bankkoppeling.',
    problemSolved:
      'Veel financiële apps vragen om volledige bankinzage, tonen advertenties of overweldigen met complexe grafieken.',
    howItWorks: [
      'Brengt vaste lasten en contract-einddata samen op één rustig scherm.',
      'Rekent direct de vrije weekruimte uit in duidelijke cijfers.',
      'Volledig offline te gebruiken op telefoon, tablet en desktop.',
    ],
    privacyNote: 'Financiële cijfers verlaten nooit jouw eigen apparaat.',
  },
  {
    id: 'verenigings-presentie',
    title: 'Verenigings-presentie',
    domain: 'Dagelijks leven',
    platform: 'Web',
    iconName: 'calendar-check',
    toolUrl: 'https://verenigingspresentie.nl',
    hostLabel: 'verenigingspresentie.nl',
    isLive: false,
    statusLabel: 'Dummy-voorbeeld',
    shortSummary:
      'Snelle aanwezigheids- en bardienstlijst voor sportclubs, koren en vrijwilligersorganisaties zonder zwaar ledenportaal.',
    problemSolved:
      'Bestuurders en coaches verliezen wekelijks tijd aan losse afmeldingen via appjes en onleesbare Excel-bestanden.',
    howItWorks: [
      'Één overzichtelijke lijst voor de eerstvolgende training, repetitie of dienst.',
      'Direct zien wie aanwezig is en of een taak nog bezet moet worden.',
      'Geen advertenties, geen nieuwsbrieven en direct bruikbaar op een eigen adres.',
    ],
    privacyNote: 'Alleen voornaam of rol nodig; geen overbodige ledenprofielen.',
  },
  {
    id: 'gacs-inspectiecheck',
    title: 'GACS Inspectiecheck',
    domain: 'Zakelijk & ZZP',
    platform: 'Mobiel & PWA',
    iconName: 'building-2',
    toolUrl: 'https://gacscheck.nl',
    hostLabel: 'gacscheck.nl',
    isLive: false,
    statusLabel: 'Dummy-voorbeeld',
    shortSummary:
      'Compacte veldinspectie- en GACS/EPBD-check voor gebouwautomatisering, energiebesparing en controlepunten voor inspecteurs en zzp’ers.',
    problemSolved:
      'Inspecteurs en technisch adviseurs werken op locatie vaak met losse Excel-lijsten of zware ERP-systemen die slecht werken op een tablet of zonder bereik.',
    howItWorks: [
      'Directe controlelijst per gebouwinstallatie, meetpunt en regelniveau.',
      'Werkt ook offline in technische ruimtes en kelders zonder mobiel bereik.',
      'Exporteert lokaal een helder inspectierapport voor opdrachtgever of dossier.',
    ],
    privacyNote: 'Inspectienotities blijven lokaal op het apparaat van de inspecteur of zzp’er.',
  },
  {
    id: 'evlaadcheck',
    title: 'EVlaadcheck',
    domain: 'Zakelijk & ZZP',
    platform: 'Mobiel & PWA',
    iconName: 'zap',
    toolUrl: 'https://evlaadcheck.nl',
    hostLabel: 'evlaadcheck.nl',
    isLive: false,
    statusLabel: 'Dummy-voorbeeld',
    shortSummary:
      'Snelle opname- en keuringstool voor EV-laadpunten, groepenkastcapaciteit en opleverpunten voor installateurs en zzp’ers.',
    problemSolved:
      'Bij plaatsing of keuring van laadpalen raken foto’s, meterkastwaarden en opleverpunten snel verspreid over losse notities en mailtjes.',
    howItWorks: [
      'Vaste opnamestappen: aansluitwaarde, beveiliging, load-balancing en testmeting.',
      'Duidelijke controlepunten die op locatie met één tik af te ronden zijn.',
      'Direct als standalone PWA op telefoon of werk-tablet te gebruiken.',
    ],
    privacyNote: 'Geen cloud-verplichting; meetgegevens verlaten het apparaat niet ongevraagd.',
  },
  {
    id: 'netcongestie-scan',
    title: 'Netcongestie-scan',
    domain: 'Zakelijk & ZZP',
    platform: 'Web',
    iconName: 'activity',
    toolUrl: 'https://netcongestiescan.nl',
    hostLabel: 'netcongestiescan.nl',
    isLive: false,
    statusLabel: 'Dummy-voorbeeld',
    shortSummary:
      'Helder eerste inzicht in aansluitcapaciteit, piekbelasting en vervolgopties bij netcongestie voor ondernemers, adviseurs en zzp’ers.',
    problemSolved:
      'Ondernemers en energieadviseurs verdwalen in versnipperde netbeheerderskaarten en taaie technische tabellen als zij uitbreiding of verzwaring willen toetsen.',
    howItWorks: [
      'Brengt gecontracteerd vermogen, piekuren en ruimte voor opslag of sturing samen.',
      'Geeft in heldere taal aan welke vervolgstappen of alternatieven realistisch zijn.',
      'Geen verplicht account of langdurig adviestraject vooraf nodig.',
    ],
    privacyNote: 'Verbruiks- en aansluitprofielen blijven volledig lokaal in de browser.',
  },
];

export const QRISPON_TOOLS = USE_CASES;
