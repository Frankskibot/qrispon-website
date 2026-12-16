export type UseCaseDomain = 'Dagelijks leven' | 'Maatschappelijk nut';
export type UseCasePlatform = 'Web' | 'Mobiel & PWA';

export interface UseCaseItem {
  id: string;
  title: string;
  domain: UseCaseDomain;
  platform: UseCasePlatform;
  statusLabel: 'Praktijkvoorbeeld' | 'Concept-app';
  shortSummary: string;
  problemSolved: string;
  howItWorks: string[];
  privacyNote: string;
  simulatorScenarioId: string;
}

export const USE_CASES: UseCaseItem[] = [
  {
    id: 'nabestaanden-gids',
    title: 'Nabestaanden-gids',
    domain: 'Maatschappelijk nut',
    platform: 'Web',
    statusLabel: 'Praktijkvoorbeeld',
    shortSummary:
      'Rustige, stapsgewijze begeleiding bij praktische regelzaken na een overlijden, zonder account of dataverzameling.',
    problemSolved:
      'Na een overlijden krijgen nabestaanden te maken met tientallen instanties tegelijk. Algemene portals zijn vaak te zakelijk of versnipperd.',
    howItWorks: [
      'Ingedeeld in overzichtelijke tijdfasen: eerste dagen, eerste weken en afronding.',
      'Heldere Nederlandse taal zonder juridisch jargon.',
      'Voortgang blijft uitsluitend lokaal in de browser van de gebruiker.',
    ],
    privacyNote: 'Geen account nodig, geen opslag van persoonsgegevens op servers.',
    simulatorScenarioId: 'regelzaken-na-overlijden',
  },
  {
    id: 'mantelzorg-overdracht',
    title: 'Mantelzorg-overdracht',
    domain: 'Maatschappelijk nut',
    platform: 'Mobiel & PWA',
    statusLabel: 'Concept-app',
    shortSummary:
      'Eén compacte dagkaart waarmee familieleden en vrijwilligers afspraken, medicatie en aandachtspunten foutloos overdragen.',
    problemSolved:
      'Belangrijke zorgupdates verdwijnen snel in drukke groepschats, waardoor helpers onzeker zijn wat al gedaan is.',
    howItWorks: [
      'Drie vaste blokken: vandaag gedaan, afspraken en korte overdrachtsnotitie.',
      'Grote, toegankelijke tikvelden die ook voor oudere helpers prettig werken.',
      'Direct te installeren op beginscherm voor snelle toegang onderweg.',
    ],
    privacyNote: 'Ontworpen voor dataminimalisatie: alleen noodzakelijke daginformatie.',
    simulatorScenarioId: 'mantelzorg-overdracht',
  },
  {
    id: 'buurtklussen-bord',
    title: 'Buurtklussen-bord',
    domain: 'Maatschappelijk nut',
    platform: 'Mobiel & PWA',
    statusLabel: 'Concept-app',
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
    simulatorScenarioId: 'buurtinitiatief-coordineren',
  },
  {
    id: 'rustige-budgetcheck',
    title: 'Rustige Budgetcheck',
    domain: 'Dagelijks leven',
    platform: 'Mobiel & PWA',
    statusLabel: 'Concept-app',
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
    simulatorScenarioId: 'persoonlijke-administratie',
  },
  {
    id: 'verenigings-presentie',
    title: 'Verenigings-presentie',
    domain: 'Dagelijks leven',
    platform: 'Web',
    statusLabel: 'Concept-app',
    shortSummary:
      'Snelle aanwezigheids- en bardienstlijst voor sportclubs, koren en vrijwilligersorganisaties zonder zwaar ledenportaal.',
    problemSolved:
      'Bestuurders en coaches verliezen wekelijks tijd aan losse afmeldingen via appjes en onleesbare Excel-bestanden.',
    howItWorks: [
      'Één overzichtelijke lijst voor de eerstvolgende training, repetitie of dienst.',
      'Direct zien wie aanwezig is en of een taak nog bezet moet worden.',
      'Geen advertenties, geen nieuwsbrieven en direct bruikbaar in de browser.',
    ],
    privacyNote: 'Alleen voornaam of rol nodig; geen overbodige ledenprofielen.',
    simulatorScenarioId: 'buurtinitiatief-coordineren',
  },
];
