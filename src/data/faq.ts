export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'wat-is-qrispon',
    question: 'Hoe werkt de Qrispon Product Studio & Tool-Hub?',
    answer:
      'Qrispon.nl bundelt gerichte, lichte webapplicaties die elk op hun eigen domein één duidelijke taak oplossen — zoals Opleverbewijs (opleverbewijs.nl) voor woninginspecties en Sollicitatiedossier.nl (sollicitatiedossier.nl) voor 100% lokale sollicitatie-, UWV- en Tweede Spoor-dossiers. Voor organisaties en B2B2C-partners ontwikkelen we deze oplossingen ook als schaalbare jaarlicentie of op maat ingericht domein.',
  },
  {
    id: 'voor-wie-is-qrispon',
    question: 'Voor wie zijn de oplossingen van Qrispon bedoeld?',
    answer:
      'Voor zowel zakelijke gebruikers en B2B2C-partners (vastgoedbeheerders, inspecteurs, installateurs, loopbaancoaches, gemeenten en branchepartners voor o.a. Opleverbewijs, Sollicitatiedossier.nl, GACS en Netcongestie) als particulieren voor dagelijkse regelzaken en maatschappelijk nut (zoals Sollicitatiedossier.nl, GPK Navigatie, Nabestaanden App, BatterijCheck NL en EVLaadcheck).',
  },
  {
    id: 'hoe-gaat-qrispon-om-met-privacy',
    question: 'Waarom is Privacy by Design een concurrentievoordeel?',
    answer:
      'In tegenstelling tot Amerikaanse SaaS-pakketten en advertentie-gedreven tools is Qrispon gebouwd op EU-datarezidentie (Ierland, eu-west-1), dataminimalisatie en 100% cookieloze websites zonder Google Analytics of advertentietrackers. Daardoor is geen blokkerende cookiebanner nodig en voldoet elke inzet aan AVG en Europese compliance-eisen.',
  },
  {
    id: 'toegang-en-model',
    question: 'Hoe werken gratis gebruik, losse aankopen en B2B-jaarcontracten?',
    answer:
      'Elke applicatie werkt zonder verplicht alles-in-één portaal. Consumenten starten gratis of met een transparante eenmalige aankoop (bijvoorbeeld via iDEAL | Wero). Zakelijke teams en B2B2C-partners nemen overzichtelijke jaarcontracten of portefeuillelicenties af.',
  },
  {
    id: 'hoe-idee-voorstellen',
    question: 'Hoe vraag ik een zakelijke pilot, partnerkoppeling of nieuwe micro-app aan?',
    answer:
      'Via het Dual-Track aanvraagformulier onderaan deze pagina kiest u direct tussen "Zakelijk & B2B2C-partner" of "Tool-idee of vraag". Uw invoer blijft lokaal in de browser en genereert in één klik een compleet e-mailconcept dat u veilig via uw eigen mailprogramma verstuurt.',
  },
];

export const QRISPON_SUMMARY_FACTS = [
  {
    label: 'Merk & Opzet',
    value: 'Qrispon (KvK 42253807 · BTW-id NL005618957B22) — EU Privacy-by-Design Product Studio & centrale hub voor doelgerichte webapps.',
  },
  {
    label: 'Dual-Track Doelgroep',
    value: 'Zakelijke jaarcontracten & B2B2C-partners (vastgoed, energie, overheid) én particulieren (dagelijks leven & maatschappelijk nut).',
  },
  {
    label: 'Privacy & Standaarden',
    value: '100% cookieloos, 0 externe font-CDNs, EU-opslag (eu-west-1), AVG / SOC 2-ready en WCAG 2.1 AA.',
  },
  {
    label: 'Domeinen',
    value: 'www.qrispon.nl (NL-studio & hub; domeinalias www.qrispon.com) en live producten opleverbewijs.nl en sollicitatiedossier.nl.',
  },
];
