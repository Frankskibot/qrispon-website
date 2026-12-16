import { getGtagConsentState, isAnalyticsConsented } from './consent';

export const GA4_ID_REGEX = /^G-[A-Z0-9]{6,15}$/;

export const CROSS_DOMAIN_HOSTS = [
  'www.qrispon.nl',
  'www.qrispon.com',
  'qrispon.nl',
  'qrispon.com',
] as const;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function getMeasurementId(): string | null {
  const raw = import.meta.env.VITE_GA4_MEASUREMENT_ID;
  if (typeof raw !== 'string') {
    return null;
  }
  const trimmed = raw.trim();
  return GA4_ID_REGEX.test(trimmed) ? trimmed : null;
}

export function ensureDefaultConsentMode(): void {
  if (typeof window === 'undefined') {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }

  window.gtag('consent', 'default', {
    ...getGtagConsentState(false),
    wait_for_update: 500,
  });
}

export function initAnalyticsIfConsented(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  ensureDefaultConsentMode();

  if (!isAnalyticsConsented()) {
    return false;
  }

  const measurementId = getMeasurementId();
  if (!measurementId) {
    return false;
  }

  const existingScript = document.querySelector<HTMLScriptElement>(
    'script[data-qrispon-ga4="true"]',
  );

  if (!existingScript) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    script.dataset.qrisponGa4 = 'true';
    document.head.appendChild(script);
  }

  window.gtag?.('consent', 'update', getGtagConsentState(true));
  window.gtag?.('js', new Date());
  window.gtag?.('config', measurementId, {
    anonymize_ip: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_flags: 'SameSite=Lax;Secure',
    linker: {
      domains: [...CROSS_DOMAIN_HOSTS],
    },
  });

  return true;
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>,
): void {
  if (typeof window === 'undefined') {
    return;
  }
  if (!isAnalyticsConsented() || !getMeasurementId()) {
    return;
  }
  if (typeof window.gtag !== 'function') {
    return;
  }

  window.gtag('event', eventName, params ?? {});
}
