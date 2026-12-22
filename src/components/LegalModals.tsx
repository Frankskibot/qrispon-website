import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export type LegalModalType =
  | 'privacy'
  | 'cookies'
  | 'colofon'
  | 'toegankelijkheid'
  | null;

export interface LegalModalsProps {
  activeModal: LegalModalType;
  onClose: () => void;
  onOpenCookieSettings: () => void;
  onNavigatePrivacy?: () => void;
}

export const LegalModals: React.FC<LegalModalsProps> = ({
  activeModal,
  onClose,
  onOpenCookieSettings,
  onNavigatePrivacy,
}) => {
  useEffect(() => {
    if (!activeModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, onClose]);

  if (!activeModal) return null;

  const titles: Record<Exclude<LegalModalType, null>, string> = {
    privacy: 'Privacyverklaring (AVG)',
    cookies: 'Cookieverklaring',
    colofon: 'Colofon & Bedrijfsgegevens',
    toegankelijkheid: 'Toegankelijkheidsverklaring',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border p-6 shadow-xl space-y-5 max-h-[88vh] overflow-y-auto"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex items-start justify-between gap-4 pb-3 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          <h2
            id="legal-modal-title"
            className="text-xl font-bold"
            style={{ color: 'var(--ink-primary)' }}
          >
            {titles[activeModal]}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Sluit venster"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border hover:border-[#06B6D4]"
            style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          {activeModal === 'privacy' && (
            <>
              <p>
                <strong>Verwerkingsverantwoordelijke (AVG art. 13):</strong> {SITE_CONFIG.brandName}{' '}
                (KvK-nummer {SITE_CONFIG.contact.kvkNumber}, {SITE_CONFIG.contact.website}),
                bereikbaar via{' '}
                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="text-[#0066FF] underline">
                  {SITE_CONFIG.contact.email}
                </a>
                .
              </p>
              <div>
                <h3 className="font-bold mb-1" style={{ color: 'var(--ink-primary)' }}>
                  Welke gegevens verwerken wij?
                </h3>
                <p>
                  Deze tool-hub werkt volgens <em>Privacy by Design</em>. Bij gratis/lokale
                  functies (zoals gratis kennismaken in SchouwDossier.nl) blijven alle gegevens en
                  foto’s lokaal in jouw browser zonder cloudopslag. Bij betaalde cloudkluis-pakketten
                  van SchouwDossier.nl worden dossiers versleuteld opgeslagen in de EU (Ierland, eu-west-1)
                  met automatische EXIF-/GPS-verwijdering en directe export/verwijdering.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-1" style={{ color: 'var(--ink-primary)' }}>
                  Grondslag &amp; bewaartermijnen
                </h3>
                <p>
                  Noodzakelijke browseropslag wordt gebruikt voor functionele werking. Eventuele
                  statistieken op qrispon.nl (GA4) laden pas na expliciete toestemming. Betaalde
                  clouddossiers kennen een bewaartermijn van 12 maanden (of 3 / 7 jaar zakelijk
                  archief) en worden daarna automatisch gewist.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-1" style={{ color: 'var(--ink-primary)' }}>
                  Jouw rechten &amp; volledige verklaring
                </h3>
                <p>
                  Je hebt recht op inzage, dataportabiliteit, correctie en directe verwijdering,
                  evenals klachtrecht bij de{' '}
                  <a
                    href="https://www.autoriteitpersoonsgegevens.nl"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0066FF] underline"
                  >
                    Autoriteit Persoonsgegevens
                  </a>
                  .
                </p>
                <div className="pt-2">
                  <a
                    href="/privacyverklaring"
                    onClick={(e) => {
                      if (onNavigatePrivacy) {
                        e.preventDefault();
                        onClose();
                        onNavigatePrivacy();
                      }
                    }}
                    className="inline-flex min-h-[44px] items-center rounded-xl bg-[#0066FF] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#0052CC]"
                  >
                    Open volledige privacyverklaring (/privacyverklaring)
                  </a>
                </div>
              </div>
            </>
          )}

          {activeModal === 'cookies' && (
            <>
              <p>
                Conform artikel 11.7a van de Nederlandse Telecommunicatiewet en de AVG gebruikt
                Qrispon alleen functionele opslag zonder toestemming vooraf.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Noodzakelijke opslag:</strong> bewaart je licht/donker-thema (
                  <code>{SITE_CONFIG.storageKeys.theme}</code>) en je cookiekeuze (
                  <code>{SITE_CONFIG.storageKeys.consent}</code>) lokaal in <code>localStorage</code>.
                </li>
                <li>
                  <strong>Analytische cookies (optioneel, standaard UIT):</strong> worden pas actief
                  nadat je op &ldquo;Alles accepteren&rdquo; klikt of Analytics inschakelt via
                  voorkeuren.
                </li>
              </ul>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCookieSettings();
                  }}
                  className="min-h-[44px] rounded-xl bg-[#0066FF] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0052CC]"
                >
                  Cookievoorkeuren wijzigen
                </button>
              </div>
            </>
          )}

          {activeModal === 'colofon' && (
            <>
              <p>
                <strong>Bedrijfsnaam:</strong> {SITE_CONFIG.brandName}
              </p>
              <p>
                <strong>KvK-nummer:</strong> {SITE_CONFIG.contact.kvkNumber}
              </p>
              <p>
                <strong>Omschrijving:</strong> {SITE_CONFIG.tagline}
              </p>
              <p>
                <strong>Domeinen:</strong> {SITE_CONFIG.domains.nl} · {SITE_CONFIG.domains.com}
              </p>
              <p>
                <strong>E-mail:</strong>{' '}
                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="text-[#0066FF] underline">
                  {SITE_CONFIG.contact.email}
                </a>
              </p>
              <p>
                <strong>Land:</strong> {SITE_CONFIG.contact.country}
              </p>
              <p
                className="rounded-xl border p-3 text-xs"
                style={{
                  backgroundColor: 'var(--bg-page)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                {SITE_CONFIG.contact.colofonNote}
              </p>
            </>
          )}

          {activeModal === 'toegankelijkheid' && (
            <>
              <p>
                Qrispon streeft naar digitale toegankelijkheid op niveau{' '}
                <strong>WCAG 2.1 AA</strong> voor alle bezoekers, inclusief mensen die gebruikmaken
                van toetsenbordnavigatie, schermlezers of verminderde beweging.
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Minimaal 44×44 px tik- en klikdoelen voor knoppen en navigatie.</li>
                <li>Respecteert systeemvoorkeur voor verminderde beweging (<code>prefers-reduced-motion</code>).</li>
                <li>Hoog contrast in zowel lichte als donkere weergave.</li>
                <li>Semantische HTML-structuur met duidelijke focus-indicatoren.</li>
              </ul>
              <p>
                Ervaar je toch een drempel? Laat het ons weten via{' '}
                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="text-[#0066FF] underline">
                  {SITE_CONFIG.contact.email}
                </a>
                .
              </p>
            </>
          )}
        </div>

        <div className="flex justify-end pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-xl border px-5 py-2 text-sm font-semibold hover:border-[#06B6D4]"
            style={{
              backgroundColor: 'var(--bg-page)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            Sluiten
          </button>
        </div>
      </div>
    </div>
  );
};
