import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Globe, Search, Smartphone, X } from 'lucide-react';
import {
  USE_CASES,
  type UseCaseDomain,
  type UseCaseItem,
  type UseCasePlatform,
} from '../data/useCases';
import { sanitizePlainText } from '../lib/validation';
import { useTilt3D } from '../hooks/useTilt3D';

export interface UseCasesSectionProps {
  onTestInSimulator: (scenarioId: string) => void;
}

const DOMAIN_FILTERS: Array<'Alle' | UseCaseDomain> = [
  'Alle',
  'Dagelijks leven',
  'Maatschappelijk nut',
];

const PLATFORM_FILTERS: Array<'Alle' | UseCasePlatform> = [
  'Alle',
  'Web',
  'Mobiel & PWA',
];

interface UseCaseCardProps {
  item: UseCaseItem;
  onOpenDetail: (item: UseCaseItem) => void;
}

const UseCaseCard: React.FC<UseCaseCardProps> = ({ item, onOpenDetail }) => {
  const { ref, style, handlers } = useTilt3D<HTMLDivElement>({
    maxDeg: 4,
    perspective: 960,
    hoverScale: 1.01,
  });

  const isCivic = item.domain === 'Maatschappelijk nut';

  return (
    <article
      ref={ref}
      {...handlers}
      style={{
        ...style,
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-subtle)',
      }}
      className="group relative flex flex-col justify-between rounded-2xl border p-5 sm:p-6 shadow-sm transition-colors hover:border-[#06B6D4]"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              isCivic
                ? 'bg-[#10B981]/15 text-[#10B981]'
                : 'bg-[#0066FF]/12 text-[#0066FF]'
            }`}
          >
            {item.domain}
          </span>
          <span
            className="inline-flex items-center gap-1 text-xs font-medium"
            style={{ color: 'var(--ink-secondary)' }}
          >
            {item.platform === 'Web' ? (
              <Globe className="w-3.5 h-3.5 text-[#06B6D4]" aria-hidden="true" />
            ) : (
              <Smartphone className="w-3.5 h-3.5 text-[#06B6D4]" aria-hidden="true" />
            )}
            <span>{item.platform}</span>
          </span>
        </div>

        <h3
          className="font-display text-lg font-bold tracking-tight"
          style={{ color: 'var(--ink-primary)' }}
        >
          {item.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          {item.shortSummary}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t flex items-center justify-between gap-3" style={{ borderColor: 'var(--border-subtle)' }}>
        <span className="text-xs font-medium" style={{ color: 'var(--ink-secondary)' }}>
          {item.statusLabel}
        </span>
        <button
          type="button"
          onClick={() => onOpenDetail(item)}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-[#0066FF] hover:bg-[#0066FF]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
        >
          <span>Bekijk details</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
};

export const UseCasesSection: React.FC<UseCasesSectionProps> = ({ onTestInSimulator }) => {
  const [domainFilter, setDomainFilter] = useState<'Alle' | UseCaseDomain>('Alle');
  const [platformFilter, setPlatformFilter] = useState<'Alle' | UseCasePlatform>('Alle');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCase, setSelectedCase] = useState<UseCaseItem | null>(null);

  useEffect(() => {
    if (!selectedCase) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCase(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCase]);

  const filteredCases = useMemo(() => {
    const cleanQuery = sanitizePlainText(searchTerm, false).slice(0, 80).toLowerCase();
    return USE_CASES.filter((item) => {
      if (domainFilter !== 'Alle' && item.domain !== domainFilter) return false;
      if (platformFilter !== 'Alle' && item.platform !== platformFilter) return false;
      if (!cleanQuery) return true;
      return (
        item.title.toLowerCase().includes(cleanQuery) ||
        item.shortSummary.toLowerCase().includes(cleanQuery) ||
        item.domain.toLowerCase().includes(cleanQuery)
      );
    });
  }, [domainFilter, platformFilter, searchTerm]);

  const handleTestInSimulator = (item: UseCaseItem) => {
    setSelectedCase(null);
    onTestInSimulator(item.simulatorScenarioId);
    const simEl = document.getElementById('simulator');
    if (simEl && typeof simEl.scrollIntoView === 'function') {
      simEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="toepassingen"
      aria-labelledby="usecases-heading"
      className="py-16 sm:py-24 border-t"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#06B6D4] mb-2">
            Toepassingen &amp; Concepten
          </p>
          <h2
            id="usecases-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ color: 'var(--ink-primary)' }}
          >
            Doelgerichte micro-apps voor mens en samenleving
          </h2>
          <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            Filter op domein, platform of trefwoord. Elk voorbeeld laat zien hoe Qrispon complexe
            handelingen terugbrengt tot één overzichtelijke taak.
          </p>
        </div>

        {/* Filters & Safe Search */}
        <div
          className="rounded-2xl border p-4 sm:p-5 mb-8 space-y-4"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Domain pills */}
            <div className="md:col-span-5 flex flex-wrap gap-2" role="group" aria-label="Filter op domein">
              {DOMAIN_FILTERS.map((domain) => {
                const active = domainFilter === domain;
                return (
                  <button
                    key={domain}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDomainFilter(domain)}
                    className={`min-h-[44px] rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] ${
                      active ? 'bg-[#0066FF] text-white border-[#0066FF]' : 'hover:border-[#06B6D4]'
                    }`}
                    style={
                      active
                        ? undefined
                        : {
                            backgroundColor: 'var(--bg-page)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--ink-primary)',
                          }
                    }
                  >
                    {domain}
                  </button>
                );
              })}
            </div>

            {/* Platform pills */}
            <div className="md:col-span-4 flex flex-wrap gap-2" role="group" aria-label="Filter op platform">
              {PLATFORM_FILTERS.map((platform) => {
                const active = platformFilter === platform;
                return (
                  <button
                    key={platform}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPlatformFilter(platform)}
                    className={`min-h-[44px] rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] ${
                      active ? 'bg-[#06B6D4] text-[#0B192C] border-[#06B6D4]' : 'hover:border-[#06B6D4]'
                    }`}
                    style={
                      active
                        ? undefined
                        : {
                            backgroundColor: 'var(--bg-page)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--ink-primary)',
                          }
                    }
                  >
                    {platform}
                  </button>
                );
              })}
            </div>

            {/* Search input */}
            <div className="md:col-span-3 relative">
              <label htmlFor="usecase-search" className="sr-only">
                Zoek in toepassingen
              </label>
              <Search
                className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: 'var(--ink-secondary)' }}
                aria-hidden="true"
              />
              <input
                id="usecase-search"
                type="search"
                maxLength={80}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Zoek toepassing..."
                className="min-h-[44px] w-full rounded-xl border pl-9 pr-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#06B6D4]"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              />
            </div>
          </div>
        </div>

        {/* Cards grid */}
        {filteredCases.length === 0 ? (
          <div
            className="rounded-2xl border p-8 text-center"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <p className="text-sm font-medium" style={{ color: 'var(--ink-primary)' }}>
              Geen toepassingen gevonden voor deze filtercombinatie.
            </p>
            <button
              type="button"
              onClick={() => {
                setDomainFilter('Alle');
                setPlatformFilter('Alle');
                setSearchTerm('');
              }}
              className="mt-4 min-h-[44px] rounded-xl bg-[#0066FF] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0052CC]"
            >
              Filters herstellen
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCases.map((item) => (
              <UseCaseCard
                key={item.id}
                item={item}
                onOpenDetail={setSelectedCase}
              />
            ))}
          </div>
        )}
      </div>

      {/* Accessible Detail Modal */}
      {selectedCase && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="usecase-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedCase(null);
          }}
        >
          <div
            className="w-full max-w-lg rounded-2xl border p-6 shadow-xl space-y-5 max-h-[90vh] overflow-y-auto"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-[#06B6D4]">
                  {selectedCase.domain} · {selectedCase.platform}
                </span>
                <h3
                  id="usecase-modal-title"
                  className="font-display text-xl font-bold mt-1"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {selectedCase.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                aria-label="Sluit detailvenster"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border hover:border-[#06B6D4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--ink-secondary)' }}>
                  Het knelpunt
                </h4>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
                  {selectedCase.problemSolved}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: 'var(--ink-secondary)' }}>
                  Zo werkt de Qrispon-aanpak
                </h4>
                <ul className="space-y-1.5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                  {selectedCase.howItWorks.map((step) => (
                    <li key={step} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#10B981] shrink-0" aria-hidden="true" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="rounded-xl border p-3 text-xs font-medium"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-secondary)',
                }}
              >
                Privacy-ontwerp: {selectedCase.privacyNote}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                className="min-h-[44px] rounded-xl border px-4 py-2 text-sm font-semibold hover:border-[#06B6D4]"
                style={{
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                Sluiten
              </button>
              <button
                type="button"
                onClick={() => handleTestInSimulator(selectedCase)}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#0066FF] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0052CC]"
              >
                <span>Test in Kern-Simulator</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
