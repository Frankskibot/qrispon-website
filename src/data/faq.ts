export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'wat-is-qrispon',
    question: 'Wat maakt Qrispon anders dan grote softwarepakketten?',
    answer:
      'Qrispon ontwikkelt doelgerichte micro-apps die één concreet probleem oplossen zonder overbodige functies, advertenties of verplichte accounts. Waar grote pakketten vaak alles tegelijk willen doen, brengt Qrispon de interactie terug tot de essentie zodat iedereen er direct mee uit de voeten kan.',
  },
  {
    id: 'voor-wie-is-qrispon',
    question: 'Voor wie zijn de apps van Qrispon bedoeld?',
    answer:
      'Onze software richt zich op twee gebieden: het dagelijks leven (zoals overzicht houden over persoonlijke administratie of verenigingszaken) en maatschappelijk nut (zoals ondersteuning voor nabestaanden, mantelzorgers en buurtinitiatieven).',
  },
  {
    id: 'hoe-gaat-qrispon-om-met-privacy',
    question: 'Hoe gaat Qrispon om met privacy en persoonsgegevens (AVG)?',
    answer:
      'Privacy by Design is ons uitgangspunt. Waar mogelijk blijven gegevens uitsluitend lokaal op het apparaat van de gebruiker staan. Op deze website worden geen tracking-cookies geplaatst zonder jouw uitdrukkelijke toestemming vooraf, en we verkopen nooit gegevens aan derden.',
  },
  {
    id: 'werkt-qrispon-offline',
    question: 'Werken Qrispon-apps ook op mobiel en zonder internetverbinding?',
    answer:
      'Ja. Qrispon bouwt responsieve webapplicaties en Progressive Web Apps (PWA). Deze werken direct in de browser op Windows, Android en iPhone/iPad, en kunnen als zelfstandige app op het beginscherm worden geïnstalleerd. Basisfuncties en eerder geladen pagina’s blijven ook bij een tijdelijk wegvallende verbinding beschikbaar.',
  },
  {
    id: 'hoe-idee-voorstellen',
    question: 'Kan ik een maatschappelijk vraagstuk of app-idee aandragen?',
    answer:
      'Zeker. Via het contactformulier onderaan deze pagina kun je een knelpunt uit het dagelijks leven of de maatschappelijke praktijk beschrijven. Het formulier genereert lokaal een heldere samenvatting die je desgewenst direct per e-mail kunt versturen.',
  },
];

export const QRISPON_SUMMARY_FACTS = [
  {
    label: 'Merk & Missie',
    value: 'Qrispon — Eenvoudige apps, direct doelgericht voor elke dag en maatschappelijk nut.',
  },
  {
    label: 'Architectuur',
    value: 'Privacy-vriendelijke web- en PWA-micro-apps (Windows, Android, iOS) zonder onnodige opslag.',
  },
  {
    label: 'Toegankelijkheid',
    value: 'Ontworpen volgens WCAG 2.1 AA-richtlijnen met duidelijke Nederlandse taal en ruime bediening.',
  },
  {
    label: 'Domeinen',
    value: 'www.qrispon.nl (Nederlands) en www.qrispon.com (internationaal).',
  },
];
