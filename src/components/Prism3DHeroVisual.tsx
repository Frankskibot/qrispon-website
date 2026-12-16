import React, { useState } from 'react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { useTilt3D } from '../hooks/useTilt3D';

export interface Prism3DHeroVisualProps {
  onOpenSimulatorScenario?: (scenarioId: string) => void;
}

interface HeroMiniApp {
  id: string;
  tabLabel: string;
  title: string;
  badge: string;
  scenarioId: string;
  items: Array<{ id: string; label: string }>;
}

const HERO_MINI_APPS: HeroMiniApp[] = [
  {
    id: 'nabestaanden',
    tabLabel: 'Nabestaanden-gids',
    title: 'Eerste week na overlijden',
    badge: 'Lokaal & privé',
    scenarioId: 'regelzaken-na-overlijden',
    items: [
      { id: 'hg-n1', label: 'Overlijdensakte en ID klaarleggen' },
      { id: 'hg-n2', label: 'Bank & incasso’s inventariseren' },
      { id: 'hg-n3', label: 'Eén update aan naasten sturen' },
    ],
  },
  {
    id: 'mantelzorg',
    tabLabel: 'Mantelzorg-overdracht',
    title: 'Dagkaart familie & helpers',
    badge: 'Direct inzetbaar',
    scenarioId: 'mantelzorg-overdracht',
    items: [
      { id: 'hg-m1', label: 'Ochtendmedicatie bevestigen (08:30)' },
      { id: 'hg-m2', label: 'Fysio-afspraak 14:30 voorbereiden' },
      { id: 'hg-m3', label: 'Avondnotitie in 2 zinnen invullen' },
    ],
  },
  {
    id: 'budgetcheck',
    tabLabel: 'Rustige Budgetcheck',
    title: 'Maand- & weekruimte',
    badge: '100% offline',
    scenarioId: 'persoonlijke-administratie',
    items: [
      { id: 'hg-b1', label: 'Vaste woon- en energielasten checken' },
      { id: 'hg-b2', label: 'Opzegdatum contract markeren' },
      { id: 'hg-b3', label: 'Vrije weekruimte vaststellen' },
    ],
  },
];

/**
 * Interactive Qrispon Studio App-Window on a restrained 3D perspective stage.
 * Supports switching between 3 mini-apps, checking off live actions, and
 * opening the full scenario in the Kern-Simulator.
 */
export const Prism3DHeroVisual: React.FC<Prism3DHeroVisualProps> = ({
  onOpenSimulatorScenario,
}) => {
  const [activeAppId, setActiveAppId] = useState<string>(HERO_MINI_APPS[0].id);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({
    'hg-n1': true,
  });

  const { ref, style, handlers, isTiltActive } = useTilt3D<HTMLDivElement>({
    maxDeg: 4,
    perspective: 1100,
    hoverScale: 1.008,
  });

  const activeApp =
    HERO_MINI_APPS.find((app) => app.id === activeAppId) ?? HERO_MINI_APPS[0];

  const completedCount = activeApp.items.filter((item) => checkedItems[item.id]).length;

  const toggleItem = (id: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleOpenInSimulator = () => {
    onOpenSimulatorScenario?.(activeApp.scenarioId);
    const simEl = document.getElementById('simulator');
    if (simEl && typeof simEl.scrollIntoView === 'function') {
      simEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      ref={ref}
      {...handlers}
      style={style}
      role="region"
      aria-label="Interactieve Qrispon Studio app-voorvertoning"
      className="relative w-full max-w-[490px] mx-auto perspective-stage"
    >
      <div
        className="relative rounded-2xl border overflow-hidden shadow-lg card-3d"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        {/* Top cyan / cobalt / emerald facet bar */}
        <div
          className="h-1.5 w-full"
          style={{
            background: 'linear-gradient(90deg, #06B6D4 0%, #0066FF 52%, #10B981 100%)',
          }}
          aria-hidden="true"
        />

        {/* Subtle specular sheen following pointer */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: isTiltActive ? 0.45 : 0.16,
            background:
              'radial-gradient(circle at var(--sheen-x, 50%) var(--sheen-y, 30%), rgba(6, 182, 212, 0.14), transparent 60%)',
          }}
          aria-hidden="true"
        />

        {/* Studio App-Window Chrome */}
        <div
          className="flex items-center justify-between gap-2 px-4 py-2.5 border-b"
          style={{
            backgroundColor: 'var(--bg-page)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#06B6D4]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#0066FF]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
          </div>
          <span
            className="text-[11px] font-mono font-medium tracking-tight"
            style={{ color: 'var(--ink-muted)' }}
          >
            qrispon-studio · preview
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#10B981]">
            <Sparkles className="w-3 h-3" aria-hidden="true" />
            <span>{activeApp.badge}</span>
          </span>
        </div>

        {/* Mini-App Tabs */}
        <div
          className="px-4 pt-3 pb-2 border-b flex flex-wrap gap-1.5"
          style={{ borderColor: 'var(--border-subtle)' }}
          role="tablist"
          aria-label="Kies een mini-app voorvertoning"
        >
          {HERO_MINI_APPS.map((app) => {
            const selected = app.id === activeApp.id;
            return (
              <button
                key={app.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveAppId(app.id)}
                className={`min-h-[38px] rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#06B6D4] ${
                  selected ? 'bg-[#0066FF] text-white' : 'hover:bg-[#06B6D4]/10'
                }`}
                style={
                  selected
                    ? undefined
                    : {
                        color: 'var(--ink-secondary)',
                        backgroundColor: 'var(--bg-page)',
                      }
                }
              >
                {app.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Active Mini-App Body */}
        <div className="p-4 sm:p-5 space-y-3.5" role="tabpanel">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-sm sm:text-base font-bold" style={{ color: 'var(--ink-primary)' }}>
                {activeApp.title}
              </h2>
              <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
                Klik een stap aan om de micro-app direct te testen
              </p>
            </div>
            <span className="tabular-nums text-xs font-bold text-[#10B981] shrink-0">
              {completedCount}/{activeApp.items.length} afgerond
            </span>
          </div>

          <div className="space-y-2" role="group" aria-label={`Acties voor ${activeApp.tabLabel}`}>
            {activeApp.items.map((item) => {
              const checked = Boolean(checkedItems[item.id]);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-pressed={checked}
                  className="min-h-[44px] w-full flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
                  style={{
                    backgroundColor: 'var(--bg-page)',
                    borderColor: checked ? '#10B981' : 'var(--border-subtle)',
                  }}
                >
                  <span
                    className={`inline-flex h-5 w-5 items-center justify-center rounded-md border shrink-0 transition-colors ${
                      checked ? 'bg-[#10B981] border-[#10B981] text-white' : ''
                    }`}
                    style={checked ? undefined : { borderColor: 'var(--border-subtle)' }}
                    aria-hidden="true"
                  >
                    {checked && <Check className="w-3.5 h-3.5" />}
                  </span>
                  <span
                    className={`text-xs sm:text-sm font-medium ${
                      checked ? 'line-through opacity-75' : ''
                    }`}
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Open in Kern-Simulator action */}
          <div className="pt-1">
            <button
              type="button"
              onClick={handleOpenInSimulator}
              className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2 text-xs sm:text-sm font-semibold text-[#0066FF] hover:border-[#0066FF] hover:bg-[#0066FF]/5 transition-colors"
              style={{
                backgroundColor: 'var(--bg-page)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <span>Open volledig in Kern-Simulator</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
