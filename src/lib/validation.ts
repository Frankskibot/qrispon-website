import { z } from 'zod';

/**
 * Strip ASCII control characters (except standard spaces/newlines where allowed)
 * to keep user-supplied strings clean and predictable.
 */
export function sanitizePlainText(value: string, allowNewlines = false): string {
  let result = '';
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code === 0 || code === 127) {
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

export const contactCategories = [
  'Idee voor een micro-app',
  'Maatschappelijke samenwerking',
  'Algemene vraag',
  'Toegankelijkheid of feedback',
] as const;

export const microAppDomains = [
  'Dagelijks leven',
  'Maatschappelijk nut',
  'Zakelijk & ZZP',
  'Beide / Meerdere',
] as const;

export const microAppPlatforms = [
  'Web',
  'Mobiel & PWA',
  'Beide',
] as const;

export const contactFormSchema = z.object({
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
        .min(10, 'Beschrijf je vraag of idee in minimaal 10 tekens.')
        .max(1000, 'Bericht mag maximaal 1000 tekens bevatten.'),
    ),
  lokaalAkkoord: z.boolean().refine((val) => val === true, {
    message: 'Bevestig dat je begrijpt dat dit formulier lokaal blijft en niet naar een server wordt gestuurd.',
  }),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

/**
 * Build a safe mailto: URI from validated plain-text inputs.
 * Never allows arbitrary schemes or unencoded header injection.
 */
export function buildSafeMailtoHref(
  recipientEmail: string,
  subject: string,
  body: string,
): string {
  const emailCheck = z.string().email().safeParse(recipientEmail.trim());
  if (!emailCheck.success) {
    return '#contact';
  }
  const cleanSubject = sanitizePlainText(subject, false).slice(0, 120);
  const cleanBody = sanitizePlainText(body, true).slice(0, 1500);
  return `mailto:${emailCheck.data}?subject=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(cleanBody)}`;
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
