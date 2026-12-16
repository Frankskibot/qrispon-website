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
    'Qrispon bouwt lichte, betrouwbare software en webapps zonder overbodige ballast. Voor dagelijkse regelzaken en maatschappelijk nut.',
  domains: {
    nl: 'https://www.qrispon.nl',
    com: 'https://www.qrispon.com',
    canonical: 'https://www.qrispon.nl/',
  },
  contact: {
    email: 'contact@qrispon.nl',
    website: 'https://www.qrispon.nl',
    country: 'Nederland',
    colofonNote:
      'Qrispon is een software-initiatief in voorbereiding. Volledige handelsregister- en vestigingsgegevens (BW art. 3:15d) worden bij officiële lancering toegevoegd.',
  },
  storageKeys: {
    theme: 'qrispon_theme',
    consent: 'qrispon_cookie_consent_v1',
  },
  navItems: [
    { id: 'simulator', label: 'Kern-Simulator', href: '#simulator' },
    { id: 'toepassingen', label: 'Toepassingen', href: '#toepassingen' },
    { id: 'missie', label: 'Missie & Waarden', href: '#missie' },
    { id: 'faq', label: 'Veelgestelde vragen', href: '#faq' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ] satisfies readonly NavItem[],
} as const;
