import React from 'react';
import { SITE_CONFIG } from '../config/site';
import { isSafeHttpsUrl } from '../lib/validation';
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
            <div className="pt-1 space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                Officiële kanalen (zonder tracking)
              </div>
              <div className="flex flex-wrap gap-2">
                {SITE_CONFIG.socialLinks
                  .filter((social) => isSafeHttpsUrl(social.href))
                  .map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Qrispon op ${social.label} ${social.handle} (opent in nieuw tabblad)`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border px-3 text-xs font-semibold transition-colors hover:border-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)]"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--ink-primary)',
                      backgroundColor: 'var(--bg-canvas)',
                    }}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      className="h-3.5 w-3.5 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    >
                      <path d="M6.5 3.5h6v6M12.5 3.5l-7 7" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M12.5 10.5v2a1 1 0 0 1-1 1h-8a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1h2" strokeLinecap="round" />
                    </svg>
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
              <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
                Direct proberen:{' '}
                <a
                  href="https://opleverbewijs.nl/woningcheck"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline hover:text-[var(--accent-cobalt)]"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  Gratis Postcode Woningcheck (Opleverbewijs)
                </a>
                {' · '}
                <a
                  href="https://sollicitatiedossier.nl/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline hover:text-[var(--accent-cobalt)]"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  Sollicitatiedossier.nl
                </a>
                {' · '}
                <a
                  href="https://splitdecision.nl/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline hover:text-[var(--accent-cobalt)]"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  SPLIT // DECISION
                </a>
              </p>
            </div>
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
