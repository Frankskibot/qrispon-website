export interface SimulatorChecklistItem {
  id: string;
  label: string;
  detail: string;
}

export interface SimulatorScenario {
  id: string;
  title: string;
  category: string;
  summary: string;
  drukte: {
    headline: string;
    painPoints: string[];
    toolCount: string;
  };
  ontballasten: {
    headline: string;
    removedFriction: string[];
    corePrinciple: string;
  };
  kern: {
    appTitle: string;
    subtitle: string;
    badge: string;
    checklist: SimulatorChecklistItem[];
  };
}

export const SIMULATOR_SCENARIOS: SimulatorScenario[] = [
  {
    id: 'regelzaken-na-overlijden',
    title: 'Regelzaken na overlijden',
    category: 'Maatschappelijk nut',
    summary: 'Rust en volgorde aanbrengen wanneer er veel tegelijk op nabestaanden afkomt.',
    drukte: {
      headline: 'Tientallen losse lijstjes, brieven en portals op een kwetsbaar moment',
      painPoints: [
        'Onduidelijke volgorde tussen gemeente, banken, verzekeraars en abonnementen',
        'Versnipperde documenten in mappen, e-mail en papieren post',
        'Overweldigende formulieren vol jargon en overbodige vervolgstappen',
      ],
      toolCount: '6+ losse checklists, portals & mappen',
    },
    ontballasten: {
      headline: 'Terugbrengen naar wat vandaag en deze week echt nodig is',
      removedFriction: [
        'Geen accountverplichting of commerciële upsells tussendoor',
        'Alleen de eerstvolgende concrete stappen in begrijpelijke taal',
        'Gegevens blijven lokaal op het eigen apparaat van de gebruiker',
      ],
      corePrinciple: 'Eén rustige gids die per fase alleen de relevante acties toont.',
    },
    kern: {
      appTitle: 'Nabestaanden-kern',
      subtitle: 'Direct overzicht voor de eerste week',
      badge: 'Lokaal & privé',
      checklist: [
        {
          id: 'nab-1',
          label: 'Overlijdensakte en identiteitsbewijs klaarleggen',
          detail: 'Nodig als basis voor bank, notaris en uitvaartverzekeraar.',
        },
        {
          id: 'nab-2',
          label: 'Bankrekening en automatische incasso’s inventariseren',
          detail: 'Voorkom onverwachte afschrijvingen in de eerste 14 dagen.',
        },
        {
          id: 'nab-3',
          label: 'Belangrijkste contactpersonen één update sturen',
          detail: 'Eén vast moment voorkomt losse berichten tussendoor.',
        },
      ],
    },
  },
  {
    id: 'mantelzorg-overdracht',
    title: 'Mantelzorg-overdracht',
    category: 'Maatschappelijk nut',
    summary: 'Snel en foutloos afstemmen tussen familieleden en vrijwilligers zonder ruis.',
    drukte: {
      headline: 'Lange groepsapps waarin belangrijke zorgdetails verdwijnen',
      painPoints: [
        'Medicatie- of afspraakwijzigingen raken ondergesneeuwd in chatberichten',
        'Onduidelijk wie vandaag langskomt of boodschappen meeneemt',
        'Steeds opnieuw hetzelfde moeten uitleggen bij een wissel van zorgverlener',
      ],
      toolCount: '4 chats, 2 agenda’s & losse briefjes',
    },
    ontballasten: {
      headline: 'Eén gedeelde overdrachtskaart zonder sociaal-media-ruis',
      removedFriction: [
        'Geen eindeloze chatfeed of notificatie-tsunami',
        'Alleen actuele dagtaken en vaste aandachtspunten',
        'Direct leesbaar op telefoon, tablet en desktop zonder inlogdrempel',
      ],
      corePrinciple: 'Alleen vastleggen wat de volgende helper vandaag moet weten.',
    },
    kern: {
      appTitle: 'Zorgmoment-overdracht',
      subtitle: 'Heldere dagkaart voor familie & helpers',
      badge: 'Direct bruikbaar',
      checklist: [
        {
          id: 'mz-1',
          label: 'Ochtendmedicatie en ontbijt bevestigen',
          detail: 'Afgevinkt om 08:30 — geen dubbele inname of twijfel.',
        },
        {
          id: 'mz-2',
          label: 'Fysiotherapie-afspraak 14:30 voorbereiden',
          detail: 'Verwijsbrief en huissleutel liggen klaar in de hal.',
        },
        {
          id: 'mz-3',
          label: 'Korte overdrachtsnotitie voor de avond invullen',
          detail: 'Max 2 zinnen over energie, eten en eventuele vragen.',
        },
      ],
    },
  },
  {
    id: 'buurtinitiatief-coordineren',
    title: 'Buurtinitiatief coördineren',
    category: 'Maatschappelijk nut',
    summary: 'Kleine wijkacties organiseren zonder zwaar verenigingspakket.',
    drukte: {
      headline: 'Te zware projectsoftware voor een overzichtelijke buurtactie',
      painPoints: [
        'Vrijwilligers haken af door verplichte accounts en ingewikkelde dashboards',
        'Excel-sheets zijn op mobiel nauwelijks leesbaar tijdens een klusdag',
        'Dubbele aanmeldingen of vergeten materialen op het laatste moment',
      ],
      toolCount: '5 spreadsheets, polls & mailketens',
    },
    ontballasten: {
      headline: 'Direct intekenen op concrete klussen vanaf elk scherm',
      removedFriction: [
        'Geen spreadsheets op een klein telefoonscherm',
        'Geen vergader-overhead of ongevraagde nieuwsbrieven',
        'Drie overzichtelijke kolommen: nodig, opgepakt, klaar',
      ],
      corePrinciple: 'Iedere buur ziet in vijf seconden waar nog één paar handen nodig is.',
    },
    kern: {
      appTitle: 'Buurtklussen-kern',
      subtitle: 'Samen geregeld voor zaterdag 10:00',
      badge: 'Geen account nodig',
      checklist: [
        {
          id: 'bk-1',
          label: 'Gereedschap & kruiwagens meenemen (2/2 bezet)',
          detail: 'Bevestigd door buurtgenoten in straatblok A.',
        },
        {
          id: 'bk-2',
          label: 'Koffie, thee en bekers verzorgen bij het buurthuis',
          detail: 'Nog 1 vrijwilliger nodig voor de ochtendshift.',
        },
        {
          id: 'bk-3',
          label: 'Groenafval-ophaalbericht naar de gemeente sturen',
          detail: 'Staat ingepland na afronding om 15:00.',
        },
      ],
    },
  },
  {
    id: 'persoonlijke-administratie',
    title: 'Persoonlijke administratie',
    category: 'Dagelijks leven',
    summary: 'Vaste lasten en terugkerende acties kalm bijhouden zonder abonnement.',
    drukte: {
      headline: 'Dure all-in-one apps met grafieken die vooral afleiden',
      painPoints: [
        'Koppelingen met bankrekeningen die niet iedereen wil of vertrouwt',
        'Tientallen categorieën en meldingen voor elke kleine uitgave',
        'Vergeten opzegtermijnen van contracten en verzekeringen',
      ],
      toolCount: '3 budget-apps & losse herinneringen',
    },
    ontballasten: {
      headline: 'Alleen jouw vaste lasten en contractdata in één rustig overzicht',
      removedFriction: [
        'Geen verplichte bankkoppeling of advertenties',
        'Geen ingewikkelde boekhoudtermen',
        'Werkt ook offline op telefoon, tablet en laptop',
      ],
      corePrinciple: 'Rust in je hoofd begint bij weten wat er vast uitgaat en wanneer iets afloopt.',
    },
    kern: {
      appTitle: 'Rustige Budgetcheck',
      subtitle: 'Maandoverzicht zonder ruis',
      badge: '100% offline-ready',
      checklist: [
        {
          id: 'pa-1',
          label: 'Vaste woon- en energielasten controleren',
          detail: 'Totaal deze maand vastgezet — geen verrassingen.',
        },
        {
          id: 'pa-2',
          label: 'Opzegdatum internetabonnement markeren',
          detail: 'Herinnering 30 dagen voor contractverlenging.',
        },
        {
          id: 'pa-3',
          label: 'Vrije bestedingsruimte voor deze week bekijken',
          detail: 'Eén helder weekbedrag in plaats van 40 subgrafieken.',
        },
      ],
    },
  },
];

export function buildCustomSimulatorScenario(problemText: string): SimulatorScenario {
  const cleanTitle = problemText.trim();
  return {
    id: 'custom-scenario',
    title: cleanTitle,
    category: 'Jouw situatie',
    summary: 'Directe Qrispon-vertaling van jouw eigen vraagstuk naar een doelgerichte kern.',
    drukte: {
      headline: `Versnippering rondom: "${cleanTitle}"`,
      painPoints: [
        'Te veel losse notities, berichten of tabbladen naast elkaar',
        'Onnodige stappen en instellingen voordat je überhaupt kunt beginnen',
        'Onduidelijk wat nu de eerstvolgende concrete handeling is',
      ],
      toolCount: 'Meerdere losse tools & lijstjes',
    },
    ontballasten: {
      headline: 'Alles weglaten wat niet direct helpt bij dit ene doel',
      removedFriction: [
        'Geen verplicht account, geen complexe menu’s',
        'Teruggebracht tot maximaal drie duidelijke acties tegelijk',
        'Privacy-vriendelijk: gegevens blijven waar mogelijk op je eigen apparaat',
      ],
      corePrinciple: 'Één taak, één helder scherm, direct bruikbaar op elk apparaat.',
    },
    kern: {
      appTitle: 'Jouw Qrispon-kern',
      subtitle: `Focus op: ${cleanTitle}`,
      badge: 'Concept-preview',
      checklist: [
        {
          id: 'cust-1',
          label: `Eerste stap scherpstellen voor "${cleanTitle}"`,
          detail: 'Breng terug tot één actie die binnen 5 minuten uitvoerbaar is.',
        },
        {
          id: 'cust-2',
          label: 'Overbodige ruis en dubbele kanalen uitschakelen',
          detail: 'Alleen de informatie tonen die voor deze stap nodig is.',
        },
        {
          id: 'cust-3',
          label: 'Afronding of overdracht direct vastleggen',
          detail: 'Klaar zonder vervolgdrempels — direct door of afsluiten.',
        },
      ],
    },
  };
}
