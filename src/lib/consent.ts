import { z } from 'zod';
import { SITE_CONFIG } from '../config/site';

export type ConsentStatus = 'granted' | 'denied';

export interface ConsentPreferences {
  necessary: true;
  analytics: boolean;
  updatedAt: string;
  version: number;
}

export interface GtagConsentState {
  analytics_storage: ConsentStatus;
  ad_storage: ConsentStatus;
  ad_user_data: ConsentStatus;
  ad_personalization: ConsentStatus;
}

export const CONSENT_EVENT_NAME = 'qrispon:consent-changed';

const ConsentPreferencesSchema = z.object({
  necessary: z.literal(true),
  analytics: z.boolean(),
  updatedAt: z.string(),
  version: z.literal(1),
});

export const DEFAULT_CONSENT_PREFERENCES: ConsentPreferences = {
  necessary: true,
  analytics: false,
  updatedAt: '',
  version: 1,
};

export function getGtagConsentState(analyticsGranted: boolean): GtagConsentState {
  return {
    analytics_storage: analyticsGranted ? 'granted' : 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  };
}

export function getStoredConsent(): ConsentPreferences | null {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(SITE_CONFIG.storageKeys.consent);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw) as unknown;
    const result = ConsentPreferencesSchema.safeParse(parsed);
    if (!result.success) {
      return null;
    }
    return result.data;
  } catch {
    return null;
  }
}

export function hasExplicitConsentChoice(): boolean {
  return getStoredConsent() !== null;
}

export function isAnalyticsConsented(): boolean {
  const stored = getStoredConsent();
  return stored?.analytics === true;
}

function dispatchConsentUpdate(analytics: boolean): void {
  if (typeof window === 'undefined') {
    return;
  }

  const w = window as Window & {
    gtag?: (...args: unknown[]) => void;
  };
  if (typeof w.gtag === 'function') {
    w.gtag('consent', 'update', getGtagConsentState(analytics));
  }

  window.dispatchEvent(
    new CustomEvent(CONSENT_EVENT_NAME, {
      detail: { analytics },
    }),
  );
}

export function saveConsentPreferences(analytics: boolean): ConsentPreferences {
  const preferences: ConsentPreferences = {
    necessary: true,
    analytics,
    updatedAt: new Date().toISOString(),
    version: 1,
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(
        SITE_CONFIG.storageKeys.consent,
        JSON.stringify(preferences),
      );
    } catch {
      // Negeer storage-fouten (bijv. strikte privémodus)
    }
    dispatchConsentUpdate(analytics);
  }

  return preferences;
}

export function resetConsentPreferences(): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.removeItem(SITE_CONFIG.storageKeys.consent);
  } catch {
    // Negeer storage-fouten
  }
  dispatchConsentUpdate(false);
}
