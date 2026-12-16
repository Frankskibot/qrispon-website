import React from 'react';
import { ArrowRight, Compass, ShieldCheck, WifiOff } from 'lucide-react';
import { Prism3DHeroVisual } from './Prism3DHeroVisual';

export interface HeroProps {
  onOpenSimulatorScenario?: (scenarioId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenSimulatorScenario }) => {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column: clear message & actions */}
          <div className="lg:col-span-7 space-y-6">
            <div
              className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-secondary)',
              }}
            >
              <span className="h-2 w-2 rounded-full bg-[#10B981]" aria-hidden="true" />
              <span>Eenvoudige apps, direct doelgericht</span>
            </div>

            <h1
              id="hero-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12]"
              style={{ color: 'var(--ink-primary)' }}
            >
              Heldere software voor{' '}
              <span className="text-[#0066FF]">elke dag</span> en{' '}
              <span className="text-[#06B6D4]">maatschappelijk nut</span>
            </h1>

            <p
              className="text-base sm:text-lg leading-relaxed max-w-[60ch]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              Qrispon bouwt doelgerichte micro-apps die complexe situaties terugbrengen tot rust en
              overzicht. Geen overbodige menu’s, geen verplichte accounts en zonder dataverzameling
              op de achtergrond.
            </p>

            {/* Primary & secondary CTAs (>= 44x44px touch targets) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href="#simulator"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#0066FF] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0052CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
              >
                <span>Test de Kern-Simulator</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#toepassingen"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border px-6 py-3 text-sm font-semibold transition-colors hover:border-[#06B6D4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                <Compass className="w-4 h-4 text-[#06B6D4]" aria-hidden="true" />
                <span>Bekijk toepassingen</span>
              </a>
            </div>

            {/* Grounded architectural principles */}
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    Privacy by Design
                  </dt>
                  <dd className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
                    Lokaal op jouw apparaat
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <WifiOff className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    Offline-ready PWA
                  </dt>
                  <dd className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
                    Windows, Android &amp; iOS
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <span
                  className="inline-flex h-4 w-4 items-center justify-center rounded text-[10px] font-bold bg-[#0066FF]/15 text-[#0066FF] shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  AA
                </span>
                <div>
                  <dt className="text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    Toegankelijk ontwerp
                  </dt>
                  <dd className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
                    Heldere taal &amp; contrast
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Right column: 3D Prism Studio App-Window */}
          <div className="lg:col-span-5">
            <Prism3DHeroVisual onOpenSimulatorScenario={onOpenSimulatorScenario} />
          </div>
        </div>
      </div>
    </section>
  );
};
