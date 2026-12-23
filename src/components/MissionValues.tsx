import React from 'react';
import { Compass, HeartHandshake, ShieldCheck } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { useTilt3D } from '../hooks/useTilt3D';

interface BentoCardShellProps {
  spanClass: string;
  decorColor: string;
  children: React.ReactNode;
}

const BentoCardShell: React.FC<BentoCardShellProps> = ({
  spanClass,
  decorColor,
  children,
}) => {
  const { ref, style, handlers } = useTilt3D<HTMLDivElement>({
    maxDeg: 2.5,
    perspective: 1000,
    hoverScale: 1.005,
  });

  return (
    <article
      ref={ref}
      {...handlers}
      style={{
        ...style,
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-subtle)',
        boxShadow: 'var(--shadow-card)',
      }}
      className={`${spanClass} specular-sheen relative overflow-hidden rounded-2xl border p-6 sm:p-7 card-3d`}
    >
      <svg
        width="64"
        height="64"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 opacity-85"
      >
        <polygon points="18,0 64,0 64,46 38,26" fill={decorColor} fillOpacity="0.12" />
        <polygon points="38,0 64,0 64,26" fill={decorColor} fillOpacity="0.22" />
      </svg>
      {children}
    </article>
  );
};

export const MissionValues: React.FC = () => {
  const { ref: sectionRef, revealClass } = useReveal<HTMLDivElement>();

  return (
    <section
      id="missie"
      aria-labelledby="mission-heading"
      className="py-16 sm:py-20 border-t"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div ref={sectionRef} className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${revealClass}`}>
        <div className="max-w-3xl mb-10">
          <p
            className="text-xs font-bold uppercase tracking-wider mb-2"
            style={{ color: 'var(--accent-emerald)' }}
          >
            Studio-architectuur &amp; Privacy by Design
          </p>
          <h2
            id="mission-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ color: 'var(--ink-primary)' }}
          >
            Europese precisie als commercieel en maatschappelijk voordeel
          </h2>
          <p className="mt-3 text-base leading-relaxed max-w-[65ch]" style={{ color: 'var(--ink-secondary)' }}>
            Veel software stapelt menu’s, advertentietrackers en datacollectie op. Qrispon bouwt het
            tegenovergestelde: lichte, aantoonbaar EU-conforme applicaties voor zakelijke
            organisaties, distributiepartners en consumenten.
          </p>
        </div>

        {/* 3-card Bento Grid: Row 1 (7+5) & Row 2 (12) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <BentoCardShell spanClass="lg:col-span-7" decorColor="#06B6D4">
            <div
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl mb-4"
              style={{ backgroundColor: 'var(--accent-teal-soft)', color: 'var(--accent-teal)' }}
            >
              <Compass className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl font-bold tracking-tight" style={{ color: 'var(--ink-primary)' }}>
              Eén taak per website — Geen alles-in-één doolhof
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed max-w-[60ch]" style={{ color: 'var(--ink-secondary)' }}>
              Elke Qrispon-oplossing draait op een eigen lichtgewicht domein en snoeit overbodige
              schermen weg tot alleen de kernhandeling overblijft. Dat verkort inwerktijd voor
              teams én verhoogt het gebruiksgemak voor eindklanten.
            </p>

            <div
              className="mt-5 rounded-xl border p-4 space-y-3"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span style={{ color: 'var(--ink-secondary)' }}>Traditioneel SaaS-portaal</span>
                  <span className="tabular-nums font-semibold" style={{ color: 'var(--ink-muted)' }}>
                    18 schermen &amp; verplichte onboarding
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#94A3B8]/25 overflow-hidden">
                  <div className="h-full w-[90%] rounded-full bg-[#64748B]/60" />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    Losse Qrispon-applicatie
                  </span>
                  <span className="tabular-nums font-bold" style={{ color: 'var(--accent-teal)' }}>
                    1 doel · 3 directe acties
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#06B6D4]/20 overflow-hidden">
                  <div className="h-full w-[24%] rounded-full bg-[#0E7490]" />
                </div>
              </div>
            </div>
          </BentoCardShell>

          <BentoCardShell spanClass="lg:col-span-5" decorColor="#0066FF">
            <div
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl mb-4"
              style={{ backgroundColor: 'var(--accent-cobalt-soft)', color: 'var(--accent-cobalt)' }}
            >
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl font-bold tracking-tight" style={{ color: 'var(--ink-primary)' }}>
              Privacy &amp; EU-compliance standaard aan
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Geen cookiebanner-frictie of Amerikaanse datatransfers: Privacy by Design is vanaf de
              eerste architectuurkeuze geborgd.
            </p>

            <ul className="mt-5 space-y-2.5 text-xs font-semibold">
              <li
                className="flex items-center justify-between rounded-xl border px-3.5 py-2.5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                <span>Trackingstatus</span>
                <span style={{ color: 'var(--accent-emerald)' }}>0 trackers · Cookieloos</span>
              </li>
              <li
                className="flex items-center justify-between rounded-xl border px-3.5 py-2.5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                <span>Dataminimalisatie</span>
                <span style={{ color: 'var(--accent-teal)' }}>Alleen strikt noodzakelijke invoer</span>
              </li>
              <li
                className="flex items-center justify-between rounded-xl border px-3.5 py-2.5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                <span>Cloud &amp; Standaarden</span>
                <span style={{ color: 'var(--ink-secondary)' }}>EU (eu-west-1) · AVG / WCAG AA</span>
              </li>
            </ul>
          </BentoCardShell>

          <BentoCardShell spanClass="lg:col-span-12" decorColor="#10B981">
            <div
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl mb-4"
              style={{ backgroundColor: 'var(--accent-emerald-soft)', color: 'var(--accent-emerald)' }}
            >
              <HeartHandshake className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl font-bold tracking-tight" style={{ color: 'var(--ink-primary)' }}>
              Drie heldere schaalpaden: Particulier, Hoog-ticket B2B &amp; B2B2C-partners
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed max-w-[75ch]" style={{ color: 'var(--ink-secondary)' }}>
              Van maatschappelijke impact (nabestaandenzorg en toegankelijkheidsnavigatie) tot
              schaalbare vaksoftware voor inspecteurs, energieadviseurs en vastgoedbeheerders in
              Nederland en de EU.
            </p>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div
                className="rounded-xl border p-4"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="font-bold" style={{ color: 'var(--accent-emerald)' }}>
                  Hoog-ticket B2B &amp; Jaarcontracten
                </div>
                <div className="mt-1 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  Voorspelbare portefeuille- en archieflicenties met EU RLS, auditlogs en directe
                  PDF-/data-export.
                </div>
              </div>
              <div
                className="rounded-xl border p-4"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="font-bold" style={{ color: 'var(--accent-cobalt)' }}>
                  B2B2C-Distributiepartners
                </div>
                <div className="mt-1 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  Brancheverenigingen, ketens en dienstverleners bieden één doelgerichte tool aan
                  al hun leden of eindklanten.
                </div>
              </div>
              <div
                className="rounded-xl border p-4"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="font-bold" style={{ color: 'var(--accent-teal)' }}>
                  Consument &amp; Maatschappelijk nut
                </div>
                <div className="mt-1 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  Gratis lokaal basisdeel en transparante eenmalige aankoop via iDEAL | Wero —
                  zonder dataverkoop.
                </div>
              </div>
            </div>
          </BentoCardShell>
        </div>
      </div>
    </section>
  );
};
