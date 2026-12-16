import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, Check, Copy, ExternalLink, Mail, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import {
  buildSafeGmailComposeHref,
  buildSafeMailtoHref,
  buildSafeOutlookWebComposeHref,
  contactCategories,
  contactFormSchema,
  microAppDomains,
  microAppPlatforms,
  type ContactFormValues,
} from '../lib/validation';

export interface MicroAppRequestSignal {
  id: number;
  topic?: string;
}

export interface ContactSectionProps {
  requestSignal?: MicroAppRequestSignal | null;
}

interface FieldErrors {
  naam?: string;
  organisatie?: string;
  categorie?: string;
  bericht?: string;
  lokaalAkkoord?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ requestSignal }) => {
  const [formValues, setFormValues] = useState<ContactFormValues>({
    naam: '',
    organisatie: '',
    categorie: contactCategories[0],
    gewenstDomein: microAppDomains[0],
    gewenstPlatform: microAppPlatforms[2],
    bericht: '',
    lokaalAkkoord: false,
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [generatedSummary, setGeneratedSummary] = useState<string | null>(null);
  const [generatedSubject, setGeneratedSubject] = useState<string | null>(null);
  const [mailtoHref, setMailtoHref] = useState<string>('#contact');
  const [gmailHref, setGmailHref] = useState<string>('#contact');
  const [outlookHref, setOutlookHref] = useState<string>('#contact');
  const [copied, setCopied] = useState<boolean>(false);
  const [emailCopied, setEmailCopied] = useState<boolean>(false);
  const [mailtoFallbackState, setMailtoFallbackState] = useState<'idle' | 'copied' | 'manual'>('idle');
  const mailtoCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      mailtoCleanupRef.current?.();
    };
  }, []);

  useEffect(() => {
    if (!requestSignal) return;
    setFormValues((prev) => ({
      ...prev,
      categorie: 'Idee voor een micro-app',
      bericht:
        requestSignal.topic && !prev.bericht.trim()
          ? requestSignal.topic
          : prev.bericht,
    }));
  }, [requestSignal]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const parsed = contactFormSchema.safeParse(formValues);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      setGeneratedSummary(null);
      setGeneratedSubject(null);
      setMailtoFallbackState('idle');
      return;
    }

    setErrors({});
    const data = parsed.data;
    const isMicroAppRequest = data.categorie === 'Idee voor een micro-app';
    const summaryLines = [
      `Categorie: ${data.categorie}`,
      `Naam: ${data.naam}`,
      data.organisatie ? `Organisatie / Buurt: ${data.organisatie}` : null,
      isMicroAppRequest && data.gewenstDomein ? `Gewenst domein: ${data.gewenstDomein}` : null,
      isMicroAppRequest && data.gewenstPlatform ? `Gewenst platform: ${data.gewenstPlatform}` : null,
      '',
      'Bericht / Verzoek:',
      data.bericht,
    ].filter((line): line is string => line !== null);

    const summaryText = summaryLines.join('\n');
    const subjectText = `[Qrispon] ${data.categorie} — ${data.naam}`;
    setGeneratedSummary(summaryText);
    setGeneratedSubject(subjectText);
    setMailtoHref(
      buildSafeMailtoHref(SITE_CONFIG.contact.email, subjectText, summaryText),
    );
    setGmailHref(
      buildSafeGmailComposeHref(SITE_CONFIG.contact.email, subjectText, summaryText),
    );
    setOutlookHref(
      buildSafeOutlookWebComposeHref(SITE_CONFIG.contact.email, subjectText, summaryText),
    );
    setCopied(false);
    setEmailCopied(false);
    setMailtoFallbackState('idle');
  };

  const handleCopy = async () => {
    if (!generatedSummary) return;
    try {
      await navigator.clipboard.writeText(generatedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contact.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 3000);
    } catch {
      setEmailCopied(false);
    }
  };

  const handleMailtoClick = () => {
    mailtoCleanupRef.current?.();
    setMailtoFallbackState('idle');

    let timerId = 0;

    const cleanup = () => {
      window.clearTimeout(timerId);
      window.removeEventListener('blur', onAppOpened);
      document.removeEventListener('visibilitychange', onAppOpened);
      if (mailtoCleanupRef.current === cleanup) {
        mailtoCleanupRef.current = null;
      }
    };

    const onAppOpened = (event: Event) => {
      if (event.type === 'blur' || document.visibilityState === 'hidden') {
        cleanup();
      }
    };

    window.addEventListener('blur', onAppOpened);
    document.addEventListener('visibilitychange', onAppOpened);
    mailtoCleanupRef.current = cleanup;

    timerId = window.setTimeout(async () => {
      cleanup();
      if (document.visibilityState !== 'visible') return;

      const fullDraft = [
        `Aan: ${SITE_CONFIG.contact.email}`,
        `Onderwerp: ${generatedSubject ?? ''}`,
        '',
        generatedSummary ?? '',
      ].join('\n');

      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(fullDraft);
          setMailtoFallbackState('copied');
          return;
        }
      } catch {
        // Fallback to manual copy instructions when clipboard permission is unavailable.
      }
      setMailtoFallbackState('manual');
    }, 850);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-24 border-t"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
              Micro-app verzoek &amp; Contact
            </p>
            <h2
              id="contact-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight"
              style={{ color: 'var(--ink-primary)' }}
            >
              Verzoek indienen voor een micro-app of contact opnemen
            </h2>
            <p className="text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Heeft u een dagelijks of maatschappelijk knelpunt waarvoor een eenvoudige app uitkomst
              biedt? Dien uw verzoek in. Dit formulier stuurt niets naar een server, maar maakt lokaal
              in uw browser een klare samenvatting en e-mailconcept.
            </p>

            <div
              className="rounded-2xl border p-4 flex items-start gap-3"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <ShieldCheck className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                <strong className="block font-semibold mb-0.5" style={{ color: 'var(--ink-primary)' }}>
                  AVG-vriendelijk zonder serveropslag
                </strong>
                Er worden geen persoonsgegevens opgeslagen in een database of verzonden naar
                derden. Jij bepaalt zelf of je het gegenereerde concept kopieert of mailt naar{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="font-semibold text-[#0066FF] underline underline-offset-2"
                >
                  {SITE_CONFIG.contact.email}
                </a>
                .
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border p-6 sm:p-7 space-y-5 shadow-sm"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-naam"
                    className="block text-sm font-semibold mb-1.5"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    Naam *
                  </label>
                  <input
                    id="contact-naam"
                    name="naam"
                    type="text"
                    maxLength={80}
                    value={formValues.naam}
                    onChange={(e) => {
                      setFormValues((prev) => ({ ...prev, naam: e.target.value }));
                      if (errors.naam) setErrors((prev) => ({ ...prev, naam: undefined }));
                    }}
                    aria-invalid={Boolean(errors.naam)}
                    aria-describedby={errors.naam ? 'contact-naam-error' : undefined}
                    className="min-h-[44px] w-full rounded-xl border px-3.5 py-2 text-sm"
                    style={{
                      backgroundColor: 'var(--bg-page)',
                      borderColor: errors.naam ? '#DC2626' : 'var(--border-subtle)',
                      color: 'var(--ink-primary)',
                    }}
                  />
                  {errors.naam && (
                    <p id="contact-naam-error" role="alert" className="mt-1 text-xs font-medium text-[#DC2626]">
                      {errors.naam}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-organisatie"
                    className="block text-sm font-semibold mb-1.5"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    Organisatie of buurt (optioneel)
                  </label>
                  <input
                    id="contact-organisatie"
                    name="organisatie"
                    type="text"
                    maxLength={80}
                    value={formValues.organisatie ?? ''}
                    onChange={(e) =>
                      setFormValues((prev) => ({ ...prev, organisatie: e.target.value }))
                    }
                    className="min-h-[44px] w-full rounded-xl border px-3.5 py-2 text-sm"
                    style={{
                      backgroundColor: 'var(--bg-page)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--ink-primary)',
                    }}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-categorie"
                  className="block text-sm font-semibold mb-1.5"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  Onderwerp *
                </label>
                <select
                  id="contact-categorie"
                  name="categorie"
                  value={formValues.categorie}
                  onChange={(e) =>
                    setFormValues((prev) => ({
                      ...prev,
                      categorie: e.target.value as ContactFormValues['categorie'],
                    }))
                  }
                  className="min-h-[44px] w-full rounded-xl border px-3.5 py-2 text-sm"
                  style={{
                    backgroundColor: 'var(--bg-page)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--ink-primary)',
                  }}
                >
                  {contactCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {formValues.categorie === 'Idee voor een micro-app' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-gewenst-domein"
                      className="block text-sm font-semibold mb-1.5"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      Gewenst domein
                    </label>
                    <select
                      id="contact-gewenst-domein"
                      name="gewenstDomein"
                      value={formValues.gewenstDomein ?? microAppDomains[0]}
                      onChange={(e) =>
                        setFormValues((prev) => ({
                          ...prev,
                          gewenstDomein: e.target.value as ContactFormValues['gewenstDomein'],
                        }))
                      }
                      className="min-h-[44px] w-full rounded-xl border px-3.5 py-2 text-sm"
                      style={{
                        backgroundColor: 'var(--bg-page)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      {microAppDomains.map((dom) => (
                        <option key={dom} value={dom}>
                          {dom}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-gewenst-platform"
                      className="block text-sm font-semibold mb-1.5"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      Gewenst platform
                    </label>
                    <select
                      id="contact-gewenst-platform"
                      name="gewenstPlatform"
                      value={formValues.gewenstPlatform ?? microAppPlatforms[2]}
                      onChange={(e) =>
                        setFormValues((prev) => ({
                          ...prev,
                          gewenstPlatform: e.target.value as ContactFormValues['gewenstPlatform'],
                        }))
                      }
                      className="min-h-[44px] w-full rounded-xl border px-3.5 py-2 text-sm"
                      style={{
                        backgroundColor: 'var(--bg-page)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      {microAppPlatforms.map((plat) => (
                        <option key={plat} value={plat}>
                          {plat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="contact-bericht"
                  className="block text-sm font-semibold mb-1.5"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  Beschrijving of idee *
                </label>
                <textarea
                  id="contact-bericht"
                  name="bericht"
                  rows={4}
                  maxLength={1000}
                  value={formValues.bericht}
                  onChange={(e) => {
                    setFormValues((prev) => ({ ...prev, bericht: e.target.value }));
                    if (errors.bericht) setErrors((prev) => ({ ...prev, bericht: undefined }));
                  }}
                  aria-invalid={Boolean(errors.bericht)}
                  aria-describedby={errors.bericht ? 'contact-bericht-error' : undefined}
                  placeholder="Welk dagelijks of maatschappelijk knelpunt wil je eenvoudiger maken?"
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
                  style={{
                    backgroundColor: 'var(--bg-page)',
                    borderColor: errors.bericht ? '#DC2626' : 'var(--border-subtle)',
                    color: 'var(--ink-primary)',
                  }}
                />
                {errors.bericht && (
                  <p id="contact-bericht-error" role="alert" className="mt-1 text-xs font-medium text-[#DC2626]">
                    {errors.bericht}
                  </p>
                )}
              </div>

              <div>
                <label className="flex items-start gap-3 cursor-pointer min-h-[44px] py-1">
                  <input
                    id="contact-lokaal-akkoord"
                    type="checkbox"
                    checked={formValues.lokaalAkkoord}
                    onChange={(e) => {
                      setFormValues((prev) => ({ ...prev, lokaalAkkoord: e.target.checked }));
                      if (errors.lokaalAkkoord) {
                        setErrors((prev) => ({ ...prev, lokaalAkkoord: undefined }));
                      }
                    }}
                    className="mt-1 h-5 w-5 rounded border accent-[#0066FF] shrink-0"
                  />
                  <span className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    Ik begrijp dat dit formulier lokaal een samenvatting maakt en niets automatisch
                    opslaat of naar een server stuurt.
                  </span>
                </label>
                {errors.lokaalAkkoord && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#DC2626]">
                    {errors.lokaalAkkoord}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="min-h-[46px] w-full sm:w-auto rounded-xl bg-[#0066FF] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0052CC] transition-colors"
              >
                Maak samenvatting &amp; e-mailconcept
              </button>

              {generatedSummary && (
                <div
                  role="region"
                  aria-label="Gegenereerde samenvatting"
                  className="mt-4 rounded-xl border p-4 space-y-3"
                  style={{
                    backgroundColor: 'var(--bg-page)',
                    borderColor: 'rgba(16, 185, 129, 0.4)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
                      Klaar voor verzending
                    </span>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold hover:border-[#06B6D4]"
                      style={{
                        backgroundColor: 'var(--bg-card)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />
                          <span>Gekopieerd</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Kopieer tekst</span>
                        </>
                      )}
                    </button>
                  </div>

                  <pre
                    className="whitespace-pre-wrap break-words text-xs leading-relaxed font-sans"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {generatedSummary}
                  </pre>

                  <div className="pt-1 flex flex-wrap gap-2">
                    <a
                      href={gmailHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#10B981] px-4 py-2 text-xs sm:text-sm font-semibold text-[#0B192C] hover:opacity-90"
                    >
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      <span>Open in Gmail</span>
                    </a>
                    <a
                      href={outlookHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-xs sm:text-sm font-semibold hover:border-[#06B6D4]"
                      style={{
                        backgroundColor: 'var(--bg-card)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      <span>Open in Outlook Web</span>
                    </a>
                    <a
                      href={mailtoHref}
                      onClick={handleMailtoClick}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-xs sm:text-sm font-semibold hover:border-[#06B6D4]"
                      style={{
                        backgroundColor: 'var(--bg-card)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Open in e-mailprogramma</span>
                    </a>
                  </div>

                  {mailtoFallbackState !== 'idle' && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="rounded-xl border p-3.5 space-y-2.5"
                      style={{
                        backgroundColor: 'var(--bg-card)',
                        borderColor: '#06B6D4',
                      }}
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle
                          className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div className="space-y-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                          <p className="font-semibold" style={{ color: 'var(--ink-primary)' }}>
                            Uw apparaat opende geen standaard e-mailprogramma.
                          </p>
                          {mailtoFallbackState === 'copied' ? (
                            <p>
                              Het volledige e-mailconcept (inclusief ontvanger en onderwerp) is
                              automatisch gekopieerd naar uw klembord. Gebruik hierboven{' '}
                              <strong>Open in Gmail</strong> of <strong>Open in Outlook Web</strong>,
                              of plak de tekst in uw eigen webmail.
                            </p>
                          ) : (
                            <p>
                              Kies hierboven <strong>Open in Gmail</strong> of{' '}
                              <strong>Open in Outlook Web</strong>, of gebruik{' '}
                              <strong>Kopieer tekst</strong> om het bericht zelf te versturen.
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold hover:border-[#06B6D4]"
                          style={{
                            backgroundColor: 'var(--bg-page)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--ink-primary)',
                          }}
                        >
                          {emailCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />
                              <span>E-mailadres gekopieerd</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Kopieer e-mailadres ({SITE_CONFIG.contact.email})</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  <p className="text-[11px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    Opent uw standaard e-mailapp niet op dit apparaat? Gebruik dan{' '}
                    <strong>Open in Gmail</strong>, <strong>Open in Outlook Web</strong> of kopieer
                    de tekst naar{' '}
                    <span className="font-mono">{SITE_CONFIG.contact.email}</span>.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
