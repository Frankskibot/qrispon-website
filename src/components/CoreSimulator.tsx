import React, { useEffect, useState } from 'react';
import { Check, Filter, Layers, RotateCcw, Sparkles } from 'lucide-react';
import {
  SIMULATOR_SCENARIOS,
  buildCustomSimulatorScenario,
  type SimulatorScenario,
} from '../data/simulatorScenarios';
import { simulatorInputSchema } from '../lib/validation';
import { useTilt3D } from '../hooks/useTilt3D';

export type SimulatorStep = 1 | 2 | 3;

export interface CoreSimulatorProps {
  activeScenarioId?: string;
  onScenarioChange?: (scenarioId: string) => void;
}

export const CoreSimulator: React.FC<CoreSimulatorProps> = ({
  activeScenarioId,
  onScenarioChange,
}) => {
  const [selectedId, setSelectedId] = useState<string>(
    activeScenarioId || SIMULATOR_SCENARIOS[0].id,
  );
  const [customScenario, setCustomScenario] = useState<SimulatorScenario | null>(null);
  const [customInput, setCustomInput] = useState('');
  const [customError, setCustomError] = useState<string | null>(null);
  const [step, setStep] = useState<SimulatorStep>(3);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  const { ref: stageRef, style: stageStyle, handlers: stageHandlers } = useTilt3D<HTMLDivElement>({
    maxDeg: 3,
    perspective: 1100,
  });

  useEffect(() => {
    if (activeScenarioId) {
      setSelectedId(activeScenarioId);
      setCustomScenario(null);
      setStep(3);
      setCheckedIds({});
    }
  }, [activeScenarioId]);

  const activeScenario: SimulatorScenario =
    selectedId === 'custom-scenario' && customScenario
      ? customScenario
      : SIMULATOR_SCENARIOS.find((s) => s.id === selectedId) ?? SIMULATOR_SCENARIOS[0];

  const handlePresetClick = (id: string) => {
    setSelectedId(id);
    setCustomScenario(null);
    setCustomError(null);
    setCheckedIds({});
    onScenarioChange?.(id);
  };

  const handleCustomSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const parsed = simulatorInputSchema.safeParse(customInput);
    if (!parsed.success) {
      setCustomError(parsed.error.issues[0]?.message ?? 'Ongeldige invoer.');
      return;
    }
    const generated = buildCustomSimulatorScenario(parsed.data);
    setCustomError(null);
    setCustomScenario(generated);
    setSelectedId('custom-scenario');
    setStep(3);
    setCheckedIds({});
  };

  const toggleChecklistItem = (itemId: string) => {
    setCheckedIds((prev) => ({
      ...prev,
      [itemId]: !prev[itemId],
    }));
  };

  const completedCount = activeScenario.kern.checklist.filter((item) => checkedIds[item.id]).length;

  return (
    <section
      id="simulator"
      aria-labelledby="simulator-heading"
      className="py-16 sm:py-24 border-t"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0066FF] mb-2">
            Interactieve Kern-Simulator
          </p>
          <h2
            id="simulator-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ color: 'var(--ink-primary)' }}
          >
            Zie hoe Qrispon een druk probleem ontballast
          </h2>
          <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            Kies een herkenbare situatie of omschrijf je eigen knelpunt (max. 160 tekens). Schakel
            daarna tussen de drie stappen om te zien wat er overblijft.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left rail: presets + custom input */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--ink-secondary)' }}>
                1. Kies een praktijksituatie
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5" role="group" aria-label="Voorbeeldscenario's">
                {SIMULATOR_SCENARIOS.map((scenario) => {
                  const isActive = selectedId === scenario.id;
                  return (
                    <button
                      key={scenario.id}
                      type="button"
                      onClick={() => handlePresetClick(scenario.id)}
                      aria-pressed={isActive}
                      className={`min-h-[48px] w-full text-left rounded-xl border px-4 py-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] ${
                        isActive ? 'border-[#0066FF] ring-1 ring-[#0066FF]/30' : 'hover:border-[#06B6D4]'
                      }`}
                      style={{
                        backgroundColor: isActive ? 'rgba(0, 102, 255, 0.06)' : 'var(--bg-card)',
                        borderColor: isActive ? '#0066FF' : 'var(--border-subtle)',
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
                          {scenario.title}
                        </span>
                        <span className="text-[11px] font-medium text-[#06B6D4] shrink-0">
                          {scenario.category}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-snug" style={{ color: 'var(--ink-secondary)' }}>
                        {scenario.summary}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom problem input */}
            <form
              onSubmit={handleCustomSubmit}
              noValidate
              className="rounded-xl border p-4 space-y-3"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <label
                htmlFor="custom-simulator-input"
                className="block text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--ink-secondary)' }}
              >
                Of omschrijf je eigen situatie
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  id="custom-simulator-input"
                  name="customProblem"
                  type="text"
                  maxLength={160}
                  value={customInput}
                  onChange={(e) => {
                    setCustomInput(e.target.value);
                    if (customError) setCustomError(null);
                  }}
                  placeholder="Bijv. Vrijwilligersrooster voor het dorpshuis"
                  aria-describedby={customError ? 'custom-simulator-error' : 'custom-simulator-hint'}
                  aria-invalid={Boolean(customError)}
                  className="min-h-[44px] flex-1 rounded-lg border px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#06B6D4]"
                  style={{
                    backgroundColor: 'var(--bg-page)',
                    borderColor: customError ? '#DC2626' : 'var(--border-subtle)',
                    color: 'var(--ink-primary)',
                  }}
                />
                <button
                  type="submit"
                  className="min-h-[44px] rounded-lg bg-[#0066FF] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0052CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] shrink-0"
                >
                  Ontballast
                </button>
              </div>
              <div className="flex items-center justify-between text-xs">
                {customError ? (
                  <p id="custom-simulator-error" role="alert" className="text-[#DC2626] font-medium">
                    {customError}
                  </p>
                ) : (
                  <p id="custom-simulator-hint" style={{ color: 'var(--ink-secondary)' }}>
                    Blijft lokaal in je browser — niets wordt verzonden.
                  </p>
                )}
                <span className="tabular-nums shrink-0 ml-2" style={{ color: 'var(--ink-secondary)' }}>
                  {customInput.trim().length}/160
                </span>
              </div>
            </form>
          </div>

          {/* Right stage: 3-step Ontballast Switch + Live Micro-App Preview */}
          <div className="lg:col-span-7">
            <div
              ref={stageRef}
              {...stageHandlers}
              style={{
                ...stageStyle,
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
              }}
              className="rounded-2xl border p-5 sm:p-7 shadow-sm"
            >
              {/* Active scenario header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
                <div>
                  <span className="text-xs font-semibold text-[#06B6D4]">
                    {activeScenario.category}
                  </span>
                  <h3
                    className="font-display text-lg sm:text-xl font-bold"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {activeScenario.title}
                  </h3>
                </div>
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />
                  <span>{activeScenario.kern.badge}</span>
                </span>
              </div>

              {/* 3-Step Switch */}
              <div
                className="grid grid-cols-1 sm:grid-cols-3 gap-2 my-5"
                role="tablist"
                aria-label="Stappen van ontballasten"
              >
                {[
                  { id: 1 as const, label: '1. De drukte vandaag', icon: Layers },
                  { id: 2 as const, label: '2. Ontballasten', icon: Filter },
                  { id: 3 as const, label: '3. De Qrispon-kern', icon: Sparkles },
                ].map(({ id, label, icon: Icon }) => {
                  const selected = step === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setStep(id)}
                      className={`min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] ${
                        selected ? 'bg-[#0066FF] text-white border-[#0066FF]' : 'hover:border-[#06B6D4]'
                      }`}
                      style={
                        selected
                          ? undefined
                          : {
                              backgroundColor: 'var(--bg-page)',
                              borderColor: 'var(--border-subtle)',
                              color: 'var(--ink-primary)',
                            }
                      }
                    >
                      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Step Content Panel */}
              <div role="tabpanel" className="min-h-[260px]">
                {step === 1 && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-base font-bold" style={{ color: 'var(--ink-primary)' }}>
                        {activeScenario.drukte.headline}
                      </h4>
                      <span className="rounded-full bg-[#F59E0B]/15 px-2.5 py-1 text-xs font-semibold text-[#B45309]">
                        {activeScenario.drukte.toolCount}
                      </span>
                    </div>
                    <ul className="space-y-2.5">
                      {activeScenario.drukte.painPoints.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 rounded-xl border p-3 text-sm"
                          style={{
                            backgroundColor: 'var(--bg-canvas)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--ink-secondary)',
                          }}
                        >
                          <span className="mt-1 h-2 w-2 rounded-full bg-[#F59E0B] shrink-0" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <h4 className="text-base font-bold" style={{ color: 'var(--ink-primary)' }}>
                      {activeScenario.ontballasten.headline}
                    </h4>
                    <ul className="space-y-2.5">
                      {activeScenario.ontballasten.removedFriction.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 rounded-xl border p-3 text-sm"
                          style={{
                            backgroundColor: 'var(--bg-canvas)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--ink-secondary)',
                          }}
                        >
                          <span className="mt-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#06B6D4]/20 text-[#06B6D4] shrink-0">
                            <Check className="w-3 h-3" aria-hidden="true" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div
                      className="rounded-xl border p-3.5 text-sm font-medium"
                      style={{
                        backgroundColor: 'rgba(6, 182, 212, 0.08)',
                        borderColor: 'rgba(6, 182, 212, 0.3)',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      Kernprincipe: {activeScenario.ontballasten.corePrinciple}
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div
                    className="rounded-xl border p-4 sm:p-5 space-y-4"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'rgba(16, 185, 129, 0.35)',
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h4 className="text-base font-bold" style={{ color: 'var(--ink-primary)' }}>
                          {activeScenario.kern.appTitle}
                        </h4>
                        <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
                          {activeScenario.kern.subtitle}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="tabular-nums text-xs font-semibold text-[#10B981]">
                          {completedCount}/{activeScenario.kern.checklist.length} afgerond
                        </span>
                        {completedCount > 0 && (
                          <button
                            type="button"
                            onClick={() => setCheckedIds({})}
                            aria-label="Checklist resetten"
                            className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border px-2 text-xs hover:border-[#06B6D4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
                            style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-secondary)' }}
                          >
                            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2.5" role="group" aria-label="Interactieve micro-app checklist">
                      {activeScenario.kern.checklist.map((item) => {
                        const checked = Boolean(checkedIds[item.id]);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => toggleChecklistItem(item.id)}
                            aria-pressed={checked}
                            className="min-h-[52px] w-full flex items-start gap-3 rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
                            style={{
                              backgroundColor: 'var(--bg-card)',
                              borderColor: checked ? '#10B981' : 'var(--border-subtle)',
                            }}
                          >
                            <span
                              className={`mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-md border shrink-0 transition-colors ${
                                checked ? 'bg-[#10B981] border-[#10B981] text-white' : ''
                              }`}
                              style={checked ? undefined : { borderColor: 'var(--border-subtle)' }}
                              aria-hidden="true"
                            >
                              {checked && <Check className="w-3.5 h-3.5" />}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span
                                className={`block text-sm font-semibold ${checked ? 'line-through opacity-75' : ''}`}
                                style={{ color: 'var(--ink-primary)' }}
                              >
                                {item.label}
                              </span>
                              <span className="block text-xs mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
                                {item.detail}
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
