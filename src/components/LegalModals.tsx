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
  onNavigatePrivacy?: () => void;
}

export const LegalModals: React.FC<LegalModalsProps> = ({
  activeModal,
  onClose,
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
    cookies: '100% Cookieloos & 0-Storage Telemetrie',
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
        <div
          className="flex items-start justify-between gap-4 pb-3 border-b"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <h2
            id="legal-modal-title"
            className="font-display text-xl font-bold"
            style={{ color: 'var(--ink-primary)' }}
          >
            {titles[activeModal]}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Sluit venster"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border hover:border-[var(--accent-cobalt)]"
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
                (KvK-nummer {SITE_CONFIG.contact.kvkNumber}, BTW-id {SITE_CONFIG.contact.vatNumber},{' '}
                {SITE_CONFIG.contact.website}), bereikbaar via{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="font-semibold underline"
                  style={{ color: 'var(--accent-cobalt)' }}
                >
                  {SITE_CONFIG.contact.email}
                </a>
                .
              </p>
              <div>
                <h3 className="font-bold mb-1" style={{ color: 'var(--ink-primary)' }}>
                  Welke gegevens verwerken wij?
                </h3>
                <p>
                  Deze website en onze studio-architectuur werken volgens <em>Privacy by Design</em>.
                  {SITE_CONFIG.domains.nl} is <strong>100% cookieloos</strong>: er worden géén
                  trackingcookies geplaatst, géén Google Analytics of advertentiepixels geladen, en
                  voor bezoekmeting wordt géén <code>localStorage</code> of <code>sessionStorage</code>{' '}
                  gebruikt. We hanteren uitsluitend een lichte, 0-storage first-party paginameting
                  naar onze eigen EU-database (Supabase, Ierland <code>eu-west-1</code>,{' '}
                  <code>credentials: &apos;omit&apos;</code>) met een tijdelijk in-memory token per
                  paginalading — zonder IP-opslag, zonder cookies en zonder URL-queryparameters.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-1" style={{ color: 'var(--ink-primary)' }}>
                  Lokale tools, betaalde cloudkluis &amp; bewaartermijnen
                </h3>
                <p>
                  Bij gratis lokale tools, binnen <strong>Sollicitatiedossier.nl</strong> (
                  <code>sollicitatiedossier.nl</code>, met zero-PII offline licentiesleutels) en
                  binnen <strong>SPLIT // DECISION</strong> (<code>splitdecision.nl</code>,
                  zero-account met lokale spelopslag, vluchtige Realtime-kamers en zero-PII
                  entitlements) blijven alle gebruikersgegevens lokaal op uw eigen apparaat zonder
                  centrale serveropslag. Bij betaalde cloudkluis-pakketten (zoals Opleverbewijs op{' '}
                  <code>opleverbewijs.nl</code>) vindt opslag versleuteld plaats binnen de EU
                  (Ierland, <code>eu-west-1</code>) met vaste bewaartermijnen (12 maanden, of 3 / 7
                  jaar zakelijk archief).
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-1" style={{ color: 'var(--ink-primary)' }}>
                  Uw rechten &amp; volledige verklaring
                </h3>
                <p>
                  U heeft recht op inzage, dataportabiliteit, correctie en directe verwijdering,
                  evenals klachtrecht bij de{' '}
                  <a
                    href="https://www.autoriteitpersoonsgegevens.nl"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline"
                    style={{ color: 'var(--accent-cobalt)' }}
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
                    className="inline-flex min-h-[44px] items-center rounded-xl bg-[#0052CC] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#003D99]"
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
                Conform artikel 11.7a van de Nederlandse Telecommunicatiewet en de AVG is deze
                website <strong>100% cookieloos</strong>. Er worden geen analytische of
                marketingcookies geplaatst en voor bezoekstatistieken wordt géén gegevensopslag op uw
                apparaat (<code>localStorage</code> of <code>sessionStorage</code>) gebruikt —
                daarom is er ook geen cookiebanner nodig.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Strikt functionele weergave-voorkeur:</strong> bewaart uitsluitend uw
                  gekozen licht/donker-thema (<code>{SITE_CONFIG.storageKeys.theme}</code>) lokaal
                  in <code>localStorage</code>.
                </li>
                <li>
                  <strong>Cookiemeldingen op gekoppelde productapps:</strong> zowel{' '}
                  <code>opleverbewijs.nl</code> als <code>sollicitatiedossier.nl</code> toont bij
                  het eerste bezoek een transparante cookie- en opslagmelding (zonder
                  trackingcookies, lokaal bewaard in <code>localStorage</code>) met volledig
                  overzicht van noodzakelijke opslag en tijdelijke Stripe-betaalcookies. Ook{' '}
                  <code>splitdecision.nl</code> plaatst geen advertentie- of trackingcookies
                  (alleen lokaal spelprofiel/thema en een strikt noodzakelijke Stripe-betaalsessie
                  tijdens vrijwillig afrekenen).
                </li>
                <li>
                  <strong>0-storage first-party EU-paginameting:</strong> een lichtgewicht
                  in-memory meting per paginalading naar onze eigen EU-database (Supabase, Ierland{' '}
                  <code>eu-west-1</code>, <code>credentials: &apos;omit&apos;</code>), zonder
                  cookies, zonder opslag op uw apparaat, zonder IP-opslag en zonder
                  URL-queryparameters.
                </li>
                <li>
                  <strong>0 externe font-CDN&apos;s:</strong> alle lettertypes zijn lokaal gebundeld
                  zodat er geen IP-adressen naar derde partijen lekken.
                </li>
              </ul>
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
                <strong>BTW-id:</strong> {SITE_CONFIG.contact.vatNumber}
              </p>
              <p>
                <strong>Omschrijving:</strong> {SITE_CONFIG.tagline}
              </p>
              <p>
                <strong>Domeinen:</strong> {SITE_CONFIG.domains.nl} · {SITE_CONFIG.domains.com}
              </p>
              <p>
                <strong>E-mail:</strong>{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="font-semibold underline"
                  style={{ color: 'var(--accent-cobalt)' }}
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </p>
              <p>
                <strong>Land:</strong> {SITE_CONFIG.contact.country}
              </p>
              <p
                className="rounded-xl border p-3 text-xs"
                style={{
                  backgroundColor: 'var(--bg-surface)',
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
                <li>Minimaal 4,5:1 kleurcontrast voor alle tekst in zowel lichte als donkere weergave.</li>
                <li>Semantische HTML-structuur met duidelijke focus-indicatoren.</li>
              </ul>
              <p>
                Ervaart u toch een drempel? Laat het ons weten via{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="font-semibold underline"
                  style={{ color: 'var(--accent-cobalt)' }}
                >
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
            className="min-h-[44px] rounded-xl border px-5 py-2 text-sm font-semibold hover:border-[var(--accent-cobalt)]"
            style={{
              backgroundColor: 'var(--bg-surface)',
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
