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
      'Qrispon.nl is het centrale overzichtspunt van waaruit je alle losse Qrispon-tools kunt vinden en openen. Elke tool draait op een eigen, lichte website (zoals nabestaanden.nl als voorbeeld) voor één specifieke taak, zonder zwaar alles-in-één portaal.',
  },
  {
    id: 'voor-wie-is-qrispon',
    question: 'Voor wie zijn de tools van Qrispon bedoeld?',
    answer:
      'Onze tools richten zich op drie gebieden: zakelijk & zzp (zoals veldinspecties, GACS, EV-laadpunten en netcongestie), maatschappelijk nut (nabestaanden, mantelzorg en buurtinitiatieven) en het dagelijks leven (vaste lasten of verenigingszaken).',
  },
  {
    id: 'hoe-gaat-qrispon-om-met-privacy',
    question: 'Hoe gaat Qrispon om met privacy en persoonsgegevens (AVG)?',
    answer:
      'Privacy by Design is ons uitgangspunt. Elke losse tool-website bewaart gegevens zoveel mogelijk uitsluitend lokaal op het apparaat van de gebruiker. Op deze hub worden geen tracking-cookies geplaatst zonder jouw uitdrukkelijke toestemming vooraf.',
  },
  {
    id: 'werkt-qrispon-offline',
    question: 'Werken Qrispon-tools ook op mobiel en zonder internetverbinding?',
    answer:
      'Ja. Qrispon bouwt responsieve webapplicaties en Progressive Web Apps (PWA). Deze werken direct in de browser op Windows, Android en iPhone/iPad, en kunnen als zelfstandige app op het beginscherm worden geïnstalleerd.',
  },
  {
    id: 'hoe-idee-voorstellen',
    question: 'Kan ik een nieuw tool-idee of maatschappelijk knelpunt aandragen?',
    answer:
      'Zeker. Via het contactformulier onderaan deze pagina kun je een knelpunt uit het dagelijks leven of de maatschappelijke praktijk beschrijven. Het formulier genereert lokaal een heldere samenvatting die je desgewenst direct per e-mail kunt versturen.',
  },
];

export const QRISPON_SUMMARY_FACTS = [
  {
    label: 'Merk & Opzet',
    value: 'Qrispon — Centrale tool-hub voor losse, doelgerichte apps op hun eigen lichte websites.',
  },
  {
    label: 'Architectuur',
    value: 'Privacy-vriendelijke web- en PWA-tools (Windows, Android, iOS) zonder onnodige opslag.',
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
