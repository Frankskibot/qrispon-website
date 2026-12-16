export type UseCaseDomain = 'Dagelijks leven' | 'Maatschappelijk nut';
export type UseCasePlatform = 'Web' | 'Mobiel & PWA';
export type ToolIconName =
  | 'heart-handshake'
  | 'clipboard-list'
  | 'users'
  | 'wallet'
  | 'calendar-check';

export interface QrisponTool {
  id: string;
  title: string;
  domain: UseCaseDomain;
  platform: UseCasePlatform;
  iconName: ToolIconName;
  toolUrl: string;
  hostLabel: string;
  isLive: boolean;
  statusLabel: 'Binnenkort live' | 'In ontwikkeling';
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
    toolUrl: 'https://nabestaanden.qrispon.nl',
    hostLabel: 'nabestaanden.qrispon.nl',
    isLive: false,
    statusLabel: 'Binnenkort live',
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
    toolUrl: 'https://mantelzorg.qrispon.nl',
    hostLabel: 'mantelzorg.qrispon.nl',
    isLive: false,
    statusLabel: 'In ontwikkeling',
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
    toolUrl: 'https://buurtklussen.qrispon.nl',
    hostLabel: 'buurtklussen.qrispon.nl',
    isLive: false,
    statusLabel: 'In ontwikkeling',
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
    toolUrl: 'https://budget.qrispon.nl',
    hostLabel: 'budget.qrispon.nl',
    isLive: false,
    statusLabel: 'In ontwikkeling',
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
    toolUrl: 'https://presentie.qrispon.nl',
    hostLabel: 'presentie.qrispon.nl',
    isLive: false,
    statusLabel: 'In ontwikkeling',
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
];

export const QRISPON_TOOLS = USE_CASES;
