export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  brandName: 'Qrispon',
  shortTagline: 'Eenvoudige apps, direct doelgericht',
  tagline:
    'Eenvoudige apps, direct doelgericht — Heldere software voor elke dag en maatschappelijk nut',
  description:
    'Qrispon is de centrale tool-hub voor lichte, doelgerichte web- en mobiele applicaties op hun eigen websites. Voor dagelijkse regelzaken en maatschappelijk nut.',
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
    consent: 'qrispon_cookie_consent_v1',
  },
  navItems: [
    { id: 'tools', label: 'Alle tools', href: '#tools' },
    { id: 'zakelijk', label: 'Zakelijk & ZZP', href: '#tools' },
    { id: 'maatschappelijk', label: 'Maatschappelijk nut', href: '#tools' },
    { id: 'dagelijks', label: 'Dagelijks leven', href: '#tools' },
    { id: 'missie', label: 'Over Qrispon', href: '#missie' },
    { id: 'faq', label: 'Veelgestelde vragen', href: '#faq' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ] satisfies readonly NavItem[],
} as const;
