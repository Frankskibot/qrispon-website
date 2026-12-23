const SUPABASE_RPC_URL =
  'https://ahrqyhtzygdgpbhatude.supabase.co/rest/v1/rpc/record_qrispon_visit';
const SUPABASE_PUBLISHABLE_KEY =
  'sb_publishable_xnd4ysjB1orOUVDtOb6_7A_RSxP-GKR';
const SESSION_KEY = 'qrispon_tab_sid';

let initialized = false;

function resolveSiteKey(): string {
  if (typeof window === 'undefined') return 'qrk_qrispon_nl_01';
  const host = window.location.hostname.toLowerCase();
  return host.endsWith('.com') ? 'qrk_qrispon_com_02' : 'qrk_qrispon_nl_01';
}

function getTabSessionToken(): string {
  try {
    const existing = window.sessionStorage.getItem(SESSION_KEY);
    if (existing && existing.length >= 8) return existing;
    const created =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID().replace(/-/g, '')
        : `${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
    window.sessionStorage.setItem(SESSION_KEY, created);
    return created;
  } catch {
    return `${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
  }
}

function detectDeviceClass(): 'Desktop' | 'Mobiel' | 'Tablet' {
  if (typeof window === 'undefined') return 'Desktop';
  if (window.innerWidth < 768) return 'Mobiel';
  if (window.innerWidth < 1024) return 'Tablet';
  return 'Desktop';
}

function sendVisitEvent(eventName = 'pageview', durationSec = 0): void {
  if (typeof window === 'undefined' || typeof fetch === 'undefined') return;

  const host = window.location.hostname.toLowerCase();
  if (host === '127.0.0.1' || host === 'localhost') return;

  let referrer = 'Direct';
  try {
    if (document.referrer) {
      const refUrl = new URL(document.referrer);
      if (refUrl.hostname && refUrl.hostname !== window.location.hostname) {
        referrer = refUrl.hostname.slice(0, 200);
      }
    }
  } catch {
    referrer = 'Direct';
  }

  const params = new URLSearchParams(window.location.search);
  const payload = {
    p_site_key: resolveSiteKey(),
    p_session_token: getTabSessionToken(),
    p_path: (window.location.pathname || '/').slice(0, 300),
    p_title: (document.title || '').slice(0, 160),
    p_referrer: referrer,
    p_utm_source: (params.get('utm_source') || '').slice(0, 80),
    p_utm_campaign: (params.get('utm_campaign') || '').slice(0, 100),
    p_device: detectDeviceClass(),
    p_region: 'Nederland',
    p_event_name: eventName.slice(0, 64),
    p_duration_sec: Math.max(0, Math.min(7200, Math.round(durationSec))),
  };

  void fetch(SUPABASE_RPC_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
    },
    body: JSON.stringify(payload),
    keepalive: true,
    credentials: 'omit',
  }).catch(() => {
    // Analytics mag nooit UX blokkeren
  });
}

export function initQrisponAnalytics(): void {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  const startedAt = Date.now();
  sendVisitEvent('pageview', 0);

  let durationSent = false;
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && !durationSent) {
      durationSent = true;
      const elapsedSec = Math.round((Date.now() - startedAt) / 1000);
      if (elapsedSec >= 15) {
        sendVisitEvent('pageview', elapsedSec);
      }
    }
  });
}
