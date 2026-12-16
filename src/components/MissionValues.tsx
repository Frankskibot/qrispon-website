import React, { useEffect, useState } from 'react';
import { Compass, HeartHandshake, ShieldCheck } from 'lucide-react';
import { useTilt3D } from '../hooks/useTilt3D';
import { CONSENT_EVENT_NAME, isAnalyticsConsented } from '../lib/consent';

interface BentoCardShellProps {
  spanClass: string;
  accentColor: string;
  children: React.ReactNode;
}

const BentoCardShell: React.FC<BentoCardShellProps> = ({
  spanClass,
  accentColor,
  children,
}) => {
  const { ref, style, handlers } = useTilt3D<HTMLDivElement>({
    maxDeg: 3,
    perspective: 1000,
    hoverScale: 1.006,
  });

  return (
    <article
      ref={ref}
      {...handlers}
      style={{
        ...style,
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-subtle)',
      }}
      className={`${spanClass} relative overflow-hidden rounded-2xl border p-6 sm:p-7 shadow-sm card-3d`}
    >
      <svg
        width="64"
        height="64"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 opacity-90"
      >
        <polygon points="18,0 64,0 64,46 38,26" fill={accentColor} fillOpacity="0.12" />
        <polygon points="38,0 64,0 64,26" fill={accentColor} fillOpacity="0.24" />
      </svg>
      {children}
    </article>
  );
};

export const MissionValues: React.FC = () => {
  const [analyticsActive, setAnalyticsActive] = useState<boolean>(() => isAnalyticsConsented());

  useEffect(() => {
    const syncConsent = () => setAnalyticsActive(isAnalyticsConsented());
    window.addEventListener(CONSENT_EVENT_NAME, syncConsent);
    return () => window.removeEventListener(CONSENT_EVENT_NAME, syncConsent);
  }, []);

  return (
    <section
      id="missie"
      aria-labelledby="mission-heading"
      className="py-16 sm:py-24 border-t"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#10B981] mb-2">
            Missie &amp; Kernwaarden
          </p>
          <h2
            id="mission-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ color: 'var(--ink-primary)' }}
          >
            Technologie die zich aanpast aan de mens, niet andersom
          </h2>
          <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            Veel digitale diensten zijn gebouwd rond advertenties, dataverzameling of eindeloze
            functielijsten. Qrispon kiest bewust voor het tegenovergestelde: compacte, betrouwbare
            tools voor particulieren en zakelijke professionals.
          </p>
        </div>

        {/* 3-card Bento Grid: Row 1 (7+5) & Row 2 (12) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Card 1 (span 7): Eén taak per website */}
          <BentoCardShell spanClass="lg:col-span-7" accentColor="#06B6D4">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#06B6D4]/15 text-[#06B6D4] mb-4">
              <Compass className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl font-bold tracking-tight" style={{ color: 'var(--ink-primary)' }}>
              Eén taak per website — Geen alles-in-één doolhof
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed max-w-xl" style={{ color: 'var(--ink-secondary)' }}>
              Software hoort rust te geven, geen extra werk. Elke Qrispon-tool draait op een eigen
              lichte website en snoeit alle overbodige menu’s weg tot alleen de kernhandeling
              overblijft.
            </p>

            <div
              className="mt-5 rounded-xl border p-4 space-y-3"
              style={{
                backgroundColor: 'var(--bg-page)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span style={{ color: 'var(--ink-secondary)' }}>Traditionele software</span>
                  <span className="tabular-nums font-semibold" style={{ color: 'var(--ink-muted)' }}>
                    18 schermen &amp; instellingen
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#94A3B8]/25 overflow-hidden">
                  <div className="h-full w-[90%] rounded-full bg-[#94A3B8]/60" />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    Losse Qrispon-website
                  </span>
                  <span className="tabular-nums font-bold text-[#06B6D4]">
                    1 doel · 3 directe acties
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#06B6D4]/15 overflow-hidden">
                  <div className="h-full w-[22%] rounded-full bg-[#06B6D4]" />
                </div>
              </div>
            </div>
          </BentoCardShell>

          {/* Card 2 (span 5): Privacy & NL/EU-waarborg */}
          <BentoCardShell spanClass="lg:col-span-5" accentColor="#0066FF">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0066FF]/15 text-[#0066FF] mb-4">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl font-bold tracking-tight" style={{ color: 'var(--ink-primary)' }}>
              Privacy &amp; NL/EU-waarborg
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Privacy by Design betekent dat analytische scripts standaard uit staan en pas laden
              na jouw uitdrukkelijke toestemming.
            </p>

            <ul className="mt-5 space-y-2.5 text-xs font-semibold">
              <li
                className="flex items-center justify-between rounded-xl border px-3.5 py-2.5"
                style={{
                  backgroundColor: 'var(--bg-page)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                <span>Live trackerstatus</span>
                <span className={analyticsActive ? 'text-[#0066FF]' : 'text-[#10B981]'}>
                  {analyticsActive ? '1 opt-in analytics actief' : '0 trackers actief'}
                </span>
              </li>
              <li
                className="flex items-center justify-between rounded-xl border px-3.5 py-2.5"
                style={{
                  backgroundColor: 'var(--bg-page)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                <span>Dataminimalisatie</span>
                <span className="text-[#06B6D4]">Alleen strikt noodzakelijke invoer</span>
              </li>
              <li
                className="flex items-center justify-between rounded-xl border px-3.5 py-2.5"
                style={{
                  backgroundColor: 'var(--bg-page)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                <span>Standaarden</span>
                <span style={{ color: 'var(--ink-secondary)' }}>AVG / WCAG 2.1 AA</span>
              </li>
            </ul>
          </BentoCardShell>

          {/* Card 3 (span 12): Maatschappelijk nut, Zakelijk & Heldere betrouwbaarheid */}
          <BentoCardShell spanClass="lg:col-span-12" accentColor="#10B981">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#10B981]/15 text-[#10B981] mb-4">
              <HeartHandshake className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl font-bold tracking-tight" style={{ color: 'var(--ink-primary)' }}>
              Maatschappelijk nut, Zakelijk &amp; Heldere betrouwbaarheid
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed max-w-3xl" style={{ color: 'var(--ink-secondary)' }}>
              Naast laagdrempelige tools voor particulieren en maatschappelijke momenten (zoals
              nabestaandenondersteuning en mantelzorg) bouwt Qrispon snelle hulpmiddelen voor
              zzp’ers, inspecteurs, installateurs en organisaties.
            </p>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div
                className="rounded-xl border p-3.5"
                style={{
                  backgroundColor: 'var(--bg-page)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="font-bold text-[#10B981]">Transparant model</div>
                <div className="mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
                  Gratis basisdeel (beperkt inzicht), eenmalige aankoop of flexibel abonnement
                </div>
              </div>
              <div
                className="rounded-xl border p-3.5"
                style={{
                  backgroundColor: 'var(--bg-page)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="font-bold text-[#0066FF]">Geen dataverkoop</div>
                <div className="mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
                  Geen advertentieprofielen of externe tracking zonder toestemming
                </div>
              </div>
              <div
                className="rounded-xl border p-3.5"
                style={{
                  backgroundColor: 'var(--bg-page)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="font-bold text-[#06B6D4]">Particulier &amp; Zakelijk</div>
                <div className="mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
                  Helder Nederlands voor consumenten, vrijwilligers én professionals
                </div>
              </div>
            </div>
          </BentoCardShell>
        </div>
      </div>
    </section>
  );
};
