import { z } from 'zod';

/**
 * Strip ASCII C0/C1 control characters (except standard spaces/newlines where allowed)
 * and Unicode bidirectional override characters to keep user-supplied strings clean and safe.
 */
export function sanitizePlainText(value: string, allowNewlines = false): string {
  let result = '';
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code === 0 || code === 127) {
      continue;
    }
    // Strip C1 control characters (U+0080..U+009F)
    if (code >= 0x0080 && code <= 0x009f) {
      continue;
    }
    // Strip Unicode bidi overrides & directional marks (U+061C, U+200E..U+200F, U+202A..U+202E, U+2066..U+2069)
    if (
      code === 0x061c ||
      (code >= 0x200e && code <= 0x200f) ||
      (code >= 0x202a && code <= 0x202e) ||
      (code >= 0x2066 && code <= 0x2069)
    ) {
      continue;
    }
    if (code < 32) {
      if (allowNewlines && (code === 10 || code === 13 || code === 9)) {
        result += value[i];
      }
      continue;
    }
    result += value[i];
  }
  return result.trim();
}

export const searchQuerySchema = z
  .string()
  .transform((val) => sanitizePlainText(val, false))
  .pipe(z.string().max(80, 'Zoekterm is maximaal 80 tekens.'));

export const contactTracks = [
  'Zakelijk & B2B2C-partner',
  'Tool-idee of vraag',
] as const;

export const contactCategories = [
  'B2B-pilot of jaarcontract',
  'B2B2C-distributiepartner',
  'Idee voor een micro-app',
  'Maatschappelijke samenwerking',
  'Algemene vraag of toegankelijkheid',
] as const;

export const microAppDomains = [
  'Zakelijk & ZZP',
  'Maatschappelijk nut',
  'Dagelijks leven',
  'Beide / Meerdere',
] as const;

export const microAppPlatforms = [
  'Web',
  'Mobiel & PWA',
  'Beide',
] as const;

export const contactFormSchema = z.object({
  track: z.enum(contactTracks),
  naam: z
    .string()
    .transform((val) => sanitizePlainText(val, false))
    .pipe(
      z
        .string()
        .min(2, 'Vul een naam in van minimaal 2 tekens.')
        .max(80, 'Naam mag maximaal 80 tekens bevatten.'),
    ),
  organisatie: z
    .string()
    .transform((val) => sanitizePlainText(val, false))
    .pipe(z.string().max(80, 'Organisatienaam mag maximaal 80 tekens bevatten.'))
    .optional()
    .or(z.literal('')),
  categorie: z.enum(contactCategories, {
    message: 'Kies een geldige categorie.',
  }),
  gewenstDomein: z.enum(microAppDomains).optional(),
  gewenstPlatform: z.enum(microAppPlatforms).optional(),
  bericht: z
    .string()
    .transform((val) => sanitizePlainText(val, true))
    .pipe(
      z
        .string()
        .min(10, 'Beschrijf uw vraag, pilot of idee in minimaal 10 tekens.')
        .max(1000, 'Bericht mag maximaal 1000 tekens bevatten.'),
    ),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

function prepareEmailComposeParts(
  recipientEmail: string,
  subject: string,
  body: string,
): { email: string; subject: string; body: string } | null {
  const emailCheck = z.string().email().safeParse(recipientEmail.trim());
  if (!emailCheck.success) {
    return null;
  }
  return {
    email: emailCheck.data,
    subject: sanitizePlainText(subject, false).slice(0, 120),
    body: sanitizePlainText(body, true).slice(0, 1500),
  };
}

/**
 * Build a safe mailto: URI from validated plain-text inputs.
 * Never allows arbitrary schemes or unencoded header injection.
 */
export function buildSafeMailtoHref(
  recipientEmail: string,
  subject: string,
  body: string,
): string {
  const parts = prepareEmailComposeParts(recipientEmail, subject, body);
  if (!parts) return '#contact';
  return `mailto:${parts.email}?subject=${encodeURIComponent(parts.subject)}&body=${encodeURIComponent(parts.body)}`;
}

/**
 * Build a safe Gmail web compose URL from validated plain-text inputs.
 */
export function buildSafeGmailComposeHref(
  recipientEmail: string,
  subject: string,
  body: string,
): string {
  const parts = prepareEmailComposeParts(recipientEmail, subject, body);
  if (!parts) return '#contact';
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(parts.email)}&su=${encodeURIComponent(parts.subject)}&body=${encodeURIComponent(parts.body)}`;
}

/**
 * Build a safe Outlook.com web compose URL from validated plain-text inputs.
 */
export function buildSafeOutlookWebComposeHref(
  recipientEmail: string,
  subject: string,
  body: string,
): string {
  const parts = prepareEmailComposeParts(recipientEmail, subject, body);
  if (!parts) return '#contact';
  return `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(parts.email)}&subject=${encodeURIComponent(parts.subject)}&body=${encodeURIComponent(parts.body)}`;
}

/**
 * Validate that a tool URL uses strictly HTTPS (blocking javascript:, data:, http:, etc.).
 */
export function isSafeHttpsUrl(url: string): boolean {
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' && parsed.hostname.length > 0;
  } catch {
    return false;
  }
}
