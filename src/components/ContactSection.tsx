import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Building2,
  Check,
  Copy,
  ExternalLink,
  Mail,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { useReveal } from '../hooks/useReveal';
import {
  buildSafeGmailComposeHref,
  buildSafeMailtoHref,
  buildSafeOutlookWebComposeHref,
  contactCategories,
  contactFormSchema,
  contactTracks,
  microAppDomains,
  microAppPlatforms,
  type ContactFormValues,
} from '../lib/validation';

export interface MicroAppRequestSignal {
  id: number;
  track: ContactFormValues['track'];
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
}

export const ContactSection: React.FC<ContactSectionProps> = ({ requestSignal }) => {
  const { ref: sectionRef, revealClass } = useReveal<HTMLDivElement>();
  const [formValues, setFormValues] = useState<ContactFormValues>({
    track: contactTracks[0],
    naam: '',
    organisatie: '',
    categorie: contactCategories[0],
    gewenstDomein: microAppDomains[0],
    gewenstPlatform: microAppPlatforms[2],
    bericht: '',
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
    const isB2B = requestSignal.track === 'Zakelijk & B2B2C-partner';
    setFormValues((prev) => ({
      ...prev,
      track: requestSignal.track,
      categorie: isB2B ? 'B2B-pilot of jaarcontract' : 'Idee voor een micro-app',
      gewenstDomein: isB2B ? 'Zakelijk & ZZP' : prev.gewenstDomein,
      bericht:
        requestSignal.topic && !prev.bericht.trim()
          ? requestSignal.topic
          : prev.bericht,
    }));
  }, [requestSignal]);

  const handleTrackChange = (nextTrack: ContactFormValues['track']) => {
    setFormValues((prev) => ({
      ...prev,
      track: nextTrack,
      categorie:
        nextTrack === 'Zakelijk & B2B2C-partner'
          ? 'B2B-pilot of jaarcontract'
          : 'Idee voor een micro-app',
      gewenstDomein:
        nextTrack === 'Zakelijk & B2B2C-partner' ? 'Zakelijk & ZZP' : prev.gewenstDomein,
    }));
  };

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
    const showScopeFields =
      data.track === 'Zakelijk & B2B2C-partner' || data.categorie === 'Idee voor een micro-app';
    const summaryLines = [
      `Route: ${data.track}`,
      `Onderwerp: ${data.categorie}`,
      `Naam: ${data.naam}`,
      data.organisatie ? `Organisatie / Gemeente: ${data.organisatie}` : null,
      showScopeFields && data.gewenstDomein ? `Gewenst domein: ${data.gewenstDomein}` : null,
      showScopeFields && data.gewenstPlatform ? `Gewenst platform: ${data.gewenstPlatform}` : null,
      '',
      'Toelichting:',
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

  const isB2BTrack = formValues.track === 'Zakelijk & B2B2C-partner';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-20 border-t"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div ref={sectionRef} className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${revealClass}`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p
              className="text-xs font-bold uppercase tracking-wider"
              style={{ color: 'var(--accent-emerald)' }}
            >
              Dual-Track Intake &amp; Contact
            </p>
            <h2
              id="contact-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
              style={{ color: 'var(--ink-primary)' }}
            >
              B2B-pilot bespreken of micro-app aanvragen
            </h2>
            <p className="text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Kies rechts uw route: een zakelijk jaarcontract / B2B2C-partnerschap óf een nieuw
              idee voor een consumenten- of maatschappelijke tool. Uw invoer blijft lokaal in uw
              browser en wordt direct omgezet in een verzendklaar e-mailconcept.
            </p>

            <div
              className="rounded-2xl border p-4 flex items-start gap-3"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <ShieldCheck
                className="w-5 h-5 shrink-0 mt-0.5"
                style={{ color: 'var(--accent-emerald)' }}
                aria-hidden="true"
              />
              <div className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                <strong className="block font-semibold mb-0.5" style={{ color: 'var(--ink-primary)' }}>
                  Dataminimalisatie: 0 serveropslag, 0 trackers
                </strong>
                Er worden geen formulierdata opgeslagen in een database en geen leads doorverkocht.
                U verstuurt het concept desgewenst zelf rechtstreeks naar{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="font-semibold underline underline-offset-2"
                  style={{ color: 'var(--accent-cobalt)' }}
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
              {/* Dual-Track Selector */}
              <div className="space-y-2">
                <span
                  className="block text-xs font-bold uppercase tracking-wider"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  Kies uw route
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" role="group" aria-label="Contactroute">
                  {contactTracks.map((track) => {
                    const active = formValues.track === track;
                    const Icon = track === 'Zakelijk & B2B2C-partner' ? Building2 : Sparkles;
                    return (
                      <button
                        key={track}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleTrackChange(track)}
                        className={`min-h-[46px] flex items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm font-semibold transition-colors ${
                          active
                            ? 'bg-[#0052CC] text-white border-[#0052CC]'
                            : 'hover:border-[var(--accent-cobalt)]'
                        }`}
                        style={
                          active
                            ? undefined
                            : {
                                backgroundColor: 'var(--bg-surface)',
                                borderColor: 'var(--border-subtle)',
                                color: 'var(--ink-primary)',
                              }
                        }
                      >
                        <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{track}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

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
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: errors.naam ? 'var(--accent-danger)' : 'var(--border-subtle)',
                      color: 'var(--ink-primary)',
                    }}
                  />
                  {errors.naam && (
                    <p
                      id="contact-naam-error"
                      role="alert"
                      className="mt-1 text-xs font-medium"
                      style={{ color: 'var(--accent-danger)' }}
                    >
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
                    {isB2BTrack ? 'Organisatie / Gemeente (optioneel)' : 'Organisatie of buurt (optioneel)'}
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
                      backgroundColor: 'var(--bg-surface)',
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
                    backgroundColor: 'var(--bg-surface)',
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

              {(isB2BTrack || formValues.categorie === 'Idee voor een micro-app') && (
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
                        backgroundColor: 'var(--bg-surface)',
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
                        backgroundColor: 'var(--bg-surface)',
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
                  Beschrijving of pilot-vraag *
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
                  placeholder={
                    isB2BTrack
                      ? 'Welke tool, portefeuille-omvang of B2B2C-samenwerking wilt u verkennen?'
                      : 'Welk dagelijks of maatschappelijk knelpunt wilt u eenvoudiger maken?'
                  }
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: errors.bericht ? 'var(--accent-danger)' : 'var(--border-subtle)',
                    color: 'var(--ink-primary)',
                  }}
                />
                {errors.bericht && (
                  <p
                    id="contact-bericht-error"
                    role="alert"
                    className="mt-1 text-xs font-medium"
                    style={{ color: 'var(--accent-danger)' }}
                  >
                    {errors.bericht}
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="min-h-[46px] w-full sm:w-auto shrink-0 sm:whitespace-nowrap rounded-xl bg-[#0052CC] px-6 py-3 text-sm font-semibold text-white hover:bg-[#003D99] transition-colors"
                >
                  Maak direct e-mailconcept
                </button>
                <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                  Lokaal gegenereerd · Geen opslag op servers
                </span>
              </div>

              {generatedSummary && (
                <div
                  role="region"
                  aria-label="Gegenereerde samenvatting"
                  className="mt-4 rounded-xl border p-4 space-y-3"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--accent-emerald-border)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-xs font-bold uppercase tracking-wider"
                      style={{ color: 'var(--accent-emerald)' }}
                    >
                      Klaar voor verzending
                    </span>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold hover:border-[var(--accent-cobalt)]"
                      style={{
                        backgroundColor: 'var(--bg-card)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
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
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#047857] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:opacity-95"
                    >
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      <span>Open in Gmail</span>
                    </a>
                    <a
                      href={outlookHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-xs sm:text-sm font-semibold hover:border-[var(--accent-cobalt)]"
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
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-xs sm:text-sm font-semibold hover:border-[var(--accent-cobalt)]"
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
                        borderColor: 'var(--accent-teal)',
                      }}
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: 'var(--accent-teal)' }}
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
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold hover:border-[var(--accent-cobalt)]"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--ink-primary)',
                          }}
                        >
                          {emailCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5" style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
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
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
