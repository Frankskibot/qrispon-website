export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'wat-is-qrispon',
    question: 'Hoe werkt de centrale Qrispon tool-hub?',
    answer:
      'Qrispon.nl is het centrale overzichtspunt van waaruit je alle losse Qrispon-tools kunt vinden en openen. Elke tool draait op een eigen, lichte website (zoals batterijcheck.nl, gacstool.nl of nabestaanden.nl) voor één specifieke taak, zonder zwaar alles-in-één portaal.',
  },
  {
    id: 'voor-wie-is-qrispon',
    question: 'Voor wie zijn de tools van Qrispon bedoeld?',
    answer:
      'Qrispon-tools zijn bedoeld voor zowel particulieren (zoals BatterijCheck NL, EVLaadcheck, 2dehands Auto Koopadvies, GPK Navigatie en de Nabestaanden App) als zakelijke gebruikers (zoals Nederlandse Woninginspectie, GACS Inventarisatie Tool en Netcongestie Hulp voor zzp’ers, inspecteurs, installateurs en adviseurs).',
  },
  {
    id: 'hoe-gaat-qrispon-om-met-privacy',
    question: 'Hoe gaat Qrispon om met privacy en persoonsgegevens (AVG)?',
    answer:
      'Privacy by Design is ons uitgangspunt. Elke tool vraagt alleen wat strikt noodzakelijk is voor die ene taak. Op deze hub worden geen tracking-cookies geplaatst zonder jouw uitdrukkelijke toestemming vooraf, en we verkopen nooit gegevens aan derden.',
  },
  {
    id: 'toegang-en-model',
    question: 'Hoe werken toegang, gratis gebruik en betaalde opties?',
    answer:
      'Elke Qrispon-tool is direct via een eigen webadres te openen zonder verplicht alles-in-één account. Waar van toepassing biedt een tool een gratis basisdeel (beperkt inzicht) en optioneel een transparante eenmalige aankoop of een flexibel abonnement voor uitgebreider of zakelijk gebruik.',
  },
  {
    id: 'hoe-idee-voorstellen',
    question: 'Kan ik een nieuw tool-idee of maatschappelijk knelpunt aandragen?',
    answer:
      'Zeker. Via het contactformulier onderaan deze pagina kun je een knelpunt uit het dagelijks leven, de maatschappelijke praktijk of je vakgebied beschrijven. Het formulier genereert lokaal een heldere samenvatting die je desgewenst direct per e-mail kunt versturen.',
  },
];

export const QRISPON_SUMMARY_FACTS = [
  {
    label: 'Merk & Opzet',
    value: 'Qrispon — Centrale tool-hub voor losse, doelgerichte apps op hun eigen lichte websites.',
  },
  {
    label: 'Doelgroep',
    value: 'Zowel particulieren (dagelijks leven & maatschappelijk nut) als zakelijke gebruikers (zzp’ers, inspecteurs, installateurs en organisaties).',
  },
  {
    label: 'Toegankelijkheid',
    value: 'Ontworpen volgens WCAG 2.1 AA-richtlijnen met duidelijke Nederlandse taal en ruime bediening.',
  },
  {
    label: 'Domeinen',
    value: 'www.qrispon.nl (centrale NL-hub) en www.qrispon.com (internationaal).',
  },
];
