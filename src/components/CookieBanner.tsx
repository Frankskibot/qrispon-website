import React, { useEffect, useState } from 'react';
import { Cookie, Settings2, X } from 'lucide-react';
import {
  getStoredConsent,
  saveConsentPreferences,
} from '../lib/consent';
import { initAnalyticsIfConsented } from '../lib/analytics';

export interface CookieBannerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCookiePolicy: () => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({
  isOpen,
  onClose,
  onOpenCookiePolicy,
}) => {
  const [showPreferences, setShowPreferences] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState<boolean>(() => {
    const stored = getStoredConsent();
    return stored ? stored.analytics : false;
  });

  useEffect(() => {
    if (isOpen) {
      const stored = getStoredConsent();
      setAnalyticsEnabled(stored ? stored.analytics : false);
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleAcceptAll = () => {
    saveConsentPreferences(true);
    initAnalyticsIfConsented();
    onClose();
  };

  const handleOnlyNecessary = () => {
    saveConsentPreferences(false);
    onClose();
  };

  const handleSaveCustom = () => {
    saveConsentPreferences(analyticsEnabled);
    if (analyticsEnabled) {
      initAnalyticsIfConsented();
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-banner-title"
    >
      <div
        className="w-full max-w-2xl rounded-2xl border p-5 sm:p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <span
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0066FF]/10 text-[#0066FF] shrink-0"
              aria-hidden="true"
            >
              <Cookie className="w-5 h-5" />
            </span>
            <div>
              <h2
                id="cookie-banner-title"
                className="text-base sm:text-lg font-bold"
                style={{ color: 'var(--ink-primary)' }}
              >
                Cookieverklaring &amp; privacyvoorkeuren
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                Conform artikel 11.7a Telecommunicatiewet en de AVG gebruikt Qrispon zonder
                toestemming vooraf alleen strikt noodzakelijke opslag (thema-keuze en jouw
                cookievoorkeur). Optionele statistieken (GA4 zonder advertentieprofielen) laden
                uitsluitend na jouw uitdrukkelijke keuze.{' '}
                <button
                  type="button"
                  onClick={onOpenCookiePolicy}
                  className="font-semibold text-[#0066FF] underline underline-offset-2"
                >
                  Volledige cookieverklaring
                </button>
                .
              </p>
            </div>
          </div>

        {getStoredConsent() !== null && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Sluit cookie-instellingen"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border shrink-0"
            style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Granular preferences drawer */}
      {showPreferences && (
        <div
          className="mt-4 rounded-xl border p-4 space-y-3"
          style={{
            backgroundColor: 'var(--bg-page)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
                Noodzakelijk
              </p>
              <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
                Thema-keuze, offline-caching en jouw cookie-voorkeur.
              </p>
            </div>
            <span className="text-xs font-semibold text-[#10B981]">Altijd actief</span>
          </div>

          <div
            className="pt-3 border-t flex items-center justify-between gap-3"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div>
              <label
                htmlFor="consent-analytics-toggle"
                className="block text-sm font-semibold cursor-pointer"
                style={{ color: 'var(--ink-primary)' }}
              >
                Privacyvriendelijke statistieken (GA4)
              </label>
              <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
                Standaard uitgeschakeld. Helpt om de site te verbeteren zonder advertentietracking.
              </p>
            </div>
            <input
              id="consent-analytics-toggle"
              type="checkbox"
              checked={analyticsEnabled}
              onChange={(e) => setAnalyticsEnabled(e.target.checked)}
              className="h-5 w-5 rounded border accent-[#0066FF] shrink-0 cursor-pointer"
            />
          </div>
        </div>
      )}

      {/* Equal-prominence action buttons (Telecommunicatiewet art. 11.7a & AVG) */}
      <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={() => setShowPreferences((prev) => !prev)}
          aria-expanded={showPreferences}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-semibold hover:border-[#06B6D4]"
          style={{
            backgroundColor: 'var(--bg-page)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--ink-primary)',
          }}
        >
          <Settings2 className="w-4 h-4" aria-hidden="true" />
          <span>{showPreferences ? 'Verberg voorkeuren' : 'Voorkeuren aanpassen'}</span>
        </button>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          {showPreferences ? (
            <button
              type="button"
              onClick={handleSaveCustom}
              className="min-h-[44px] rounded-xl bg-[#0066FF] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#0052CC]"
            >
              Voorkeuren opslaan
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={handleOnlyNecessary}
                className="min-h-[44px] rounded-xl border-2 border-[#0066FF] px-5 py-2.5 text-xs sm:text-sm font-semibold hover:bg-[#0066FF]/10"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  color: 'var(--ink-primary)',
                }}
              >
                Alleen noodzakelijk
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="min-h-[44px] rounded-xl border-2 border-[#0066FF] bg-[#0066FF] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#0052CC]"
              >
                Alles accepteren
              </button>
            </>
          )}
        </div>
      </div>
      </div>
    </div>
  );
};
