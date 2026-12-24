import React from 'react';
import { SITE_CONFIG } from '../config/site';
import { QrisponLogo } from './QrisponLogo';
import type { LegalModalType } from './LegalModals';

export interface FooterProps {
  onOpenLegalModal: (type: Exclude<LegalModalType, null>) => void;
  onNavigateTerms: () => void;
  onNavigatePrivacy?: () => void;
  onNavigateHomeHref?: (href: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenLegalModal,
  onNavigateTerms,
  onNavigatePrivacy,
  onNavigateHomeHref,
}) => {
  const year = new Date().getFullYear();

  return (
    <footer
      className="no-print border-t py-12 safe-area-pad"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="md:col-span-5 space-y-3">
            <QrisponLogo size="md" />
            <p className="text-sm leading-relaxed max-w-sm" style={{ color: 'var(--ink-secondary)' }}>
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
              {SITE_CONFIG.domains.nl} · {SITE_CONFIG.domains.com} · KvK {SITE_CONFIG.contact.kvkNumber} · BTW-id {SITE_CONFIG.contact.vatNumber}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--ink-primary)' }}>
              Navigatie
            </h2>
            <ul className="space-y-1">
              {SITE_CONFIG.navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      if (onNavigateHomeHref) {
                        e.preventDefault();
                        onNavigateHomeHref(item.href);
                      }
                    }}
                    className="inline-flex min-h-[44px] items-center text-sm hover:text-[var(--accent-cobalt)]"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--ink-primary)' }}>
              Privacy &amp; Juridisch (NL / EU)
            </h2>
            <ul className="space-y-1">
              <li>
                <a
                  href="/privacyverklaring"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigatePrivacy) {
                      onNavigatePrivacy();
                    } else {
                      onOpenLegalModal('privacy');
                    }
                  }}
                  className="inline-flex min-h-[44px] items-center text-sm hover:text-[var(--accent-cobalt)] text-left"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  Privacyverklaring (AVG)
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegalModal('cookies')}
                  className="inline-flex min-h-[44px] items-center text-sm hover:text-[var(--accent-cobalt)] text-left"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  100% Cookieloos &amp; Lokale Opslag
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegalModal('colofon')}
                  className="inline-flex min-h-[44px] items-center text-sm hover:text-[var(--accent-cobalt)] text-left"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  Colofon &amp; Bedrijfsgegevens
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegalModal('toegankelijkheid')}
                  className="inline-flex min-h-[44px] items-center text-sm hover:text-[var(--accent-cobalt)] text-left"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  Toegankelijkheidsverklaring (WCAG 2.1 AA)
                </button>
              </li>
              <li>
                <a
                  href="/algemene-voorwaarden"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateTerms();
                  }}
                  className="inline-flex min-h-[44px] items-center text-sm font-semibold hover:text-[var(--accent-cobalt)] text-left"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  Algemene voorwaarden
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs"
          style={{ color: 'var(--ink-muted)' }}
        >
          <p>© {year} {SITE_CONFIG.brandName} · KvK {SITE_CONFIG.contact.kvkNumber} · BTW-id {SITE_CONFIG.contact.vatNumber}. {SITE_CONFIG.shortTagline}.</p>
          <p>100% cookieloos · 0 advertentietrackers · EU Privacy by Design</p>
        </div>
      </div>
    </footer>
  );
};
