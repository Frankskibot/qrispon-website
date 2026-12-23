export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  brandName: 'Qrispon',
  shortTagline: 'Privacy-by-Design Product Studio & Tool-Hub',
  tagline:
    'Privacy-by-Design software voor zakelijke schaal, B2B2C-partners en dagelijks gebruik',
  description:
    'Qrispon ontwikkelt lichte, EU-conforme webapps en zakelijke platforms op eigen domeinen. 100% cookieloos, Privacy by Design en direct inzetbaar.',
  domains: {
    nl: 'https://www.qrispon.nl',
    com: 'https://www.qrispon.com',
    canonical: 'https://www.qrispon.nl/',
  },
  contact: {
    email: 'contact@qrispon.nl',
    kvkNumber: '42253807',
    website: 'https://www.qrispon.nl',
    country: 'Nederland',
    colofonNote:
      'Qrispon is ingeschreven bij de Kamer van Koophandel onder nummer 42253807. Eventuele aanvullende wettelijke gegevens worden vóór commerciële betaalde dienstverlening toegevoegd.',
  },
  storageKeys: {
    theme: 'qrispon_theme',
  },
  navItems: [
    { id: 'tools', label: 'Portfolio & Tools', href: '#tools' },
    { id: 'wat-doen-wij', label: 'Wat doen wij', href: '#wat-doen-wij' },
    { id: 'zakelijk', label: 'Zakelijk & Partners', href: '#tools' },
    { id: 'maatschappelijk', label: 'Maatschappelijk nut', href: '#tools' },
    { id: 'dagelijks', label: 'Dagelijks leven', href: '#tools' },
    { id: 'missie', label: 'Studio & Privacy', href: '#missie' },
    { id: 'faq', label: 'Veelgestelde vragen', href: '#faq' },
    { id: 'contact', label: 'Pilot of Contact', href: '#contact' },
  ] satisfies readonly NavItem[],
} as const;
