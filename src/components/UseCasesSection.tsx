import React, { useEffect, useState } from 'react';
import {
  Activity,
  ArrowRight,
  BatteryCharging,
  Building2,
  Car,
  ExternalLink,
  Globe,
  HeartHandshake,
  Home,
  Info,
  MapPin,
  PlusCircle,
  Search,
  Smartphone,
  X,
  Zap,
} from 'lucide-react';
import {
  type QrisponTool,
  type ToolIconName,
  type UseCaseDomain,
  type UseCasePlatform,
} from '../data/useCases';
import { isSafeHttpsUrl } from '../lib/validation';
import { useTilt3D } from '../hooks/useTilt3D';

export interface UseCasesSectionProps {
  tools: QrisponTool[];
  domainFilter: 'Alle' | UseCaseDomain;
  onDomainFilterChange: (domain: 'Alle' | UseCaseDomain) => void;
  platformFilter: 'Alle' | UseCasePlatform;
  onPlatformFilterChange: (platform: 'Alle' | UseCasePlatform) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onResetFilters: () => void;
  selectedTool: QrisponTool | null;
  onSelectTool: (tool: QrisponTool | null) => void;
  onRequestMicroApp: (suggestedTopic?: string) => void;
}

const DOMAIN_FILTERS: Array<'Alle' | UseCaseDomain> = [
  'Alle',
  'Zakelijk & ZZP',
  'Maatschappelijk nut',
  'Dagelijks leven',
];

const PLATFORM_FILTERS: Array<'Alle' | UseCasePlatform> = [
  'Alle',
  'Web',
  'Mobiel & PWA',
];

const TOOL_ICON_MAP: Record<ToolIconName, React.ComponentType<{ className?: string }>> = {
  'battery-charging': BatteryCharging,
  'map-pin': MapPin,
  car: Car,
  activity: Activity,
  home: Home,
  zap: Zap,
  'building-2': Building2,
  'heart-handshake': HeartHandshake,
};

const DOMAIN_ACCENT_MAP: Record<UseCaseDomain, { hex: string; badgeClass: string }> = {
  'Maatschappelijk nut': {
    hex: '#10B981',
    badgeClass: 'bg-[#10B981]/15 text-[#10B981]',
  },
  'Dagelijks leven': {
    hex: '#0066FF',
    badgeClass: 'bg-[#0066FF]/12 text-[#0066FF]',
  },
  'Zakelijk & ZZP': {
    hex: '#06B6D4',
    badgeClass: 'bg-[#06B6D4]/15 text-[#06B6D4]',
  },
};

interface ToolCardProps {
  tool: QrisponTool;
  onOpenDetail: (tool: QrisponTool) => void;
}

const ToolCard: React.FC<ToolCardProps> = ({ tool, onOpenDetail }) => {
  const { ref, style, handlers } = useTilt3D<HTMLDivElement>({
    maxDeg: 4,
    perspective: 960,
    hoverScale: 1.01,
  });

  const domainStyle = DOMAIN_ACCENT_MAP[tool.domain];
  const accentColor = domainStyle.hex;
  const Icon = TOOL_ICON_MAP[tool.iconName];
  const canOpenDirectly = tool.isLive && isSafeHttpsUrl(tool.toolUrl);

  return (
    <article
      ref={ref}
      {...handlers}
      style={{
        ...style,
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-subtle)',
      }}
      className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border p-5 sm:p-6 shadow-sm transition-colors hover:border-[#06B6D4] card-3d"
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <span
            className="inline-flex h-12 w-12 items-center justify-center rounded-xl shrink-0"
            style={{ backgroundColor: `${accentColor}1A`, color: accentColor }}
          >
            <Icon className="w-6 h-6" aria-hidden="true" />
          </span>

          <div className="flex flex-wrap items-center justify-end gap-1.5">
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${domainStyle.badgeClass}`}
            >
              {tool.domain}
            </span>
            <span
              className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-secondary)',
              }}
            >
              {tool.platform === 'Web' ? (
                <Globe className="w-3 h-3 text-[#06B6D4]" aria-hidden="true" />
              ) : (
                <Smartphone className="w-3 h-3 text-[#06B6D4]" aria-hidden="true" />
              )}
              <span>{tool.platform}</span>
            </span>
          </div>
        </div>

        <h3
          className="font-display text-lg font-bold tracking-tight"
          style={{ color: 'var(--ink-primary)' }}
        >
          {tool.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          {tool.shortSummary}
        </p>

        {/* Own website domain badge */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium"
            style={{
              backgroundColor: 'var(--bg-page)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            <Globe className="w-3 h-3 text-[#06B6D4]" aria-hidden="true" />
            <span>{tool.hostLabel}</span>
          </span>
          <span
            className="text-[11px] font-semibold text-[#06B6D4]"
          >
            {tool.statusLabel}
          </span>
        </div>
      </div>

      <div
        className="mt-5 pt-4 border-t flex items-center justify-between gap-2"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        {canOpenDirectly ? (
          <a
            href={tool.toolUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#0066FF] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0052CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
          >
            <span>Open tool</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onOpenDetail(tool)}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold text-[#0066FF] hover:border-[#0066FF] hover:bg-[#0066FF]/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
            style={{
              backgroundColor: 'var(--bg-page)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <span>Bekijk tool &amp; adres</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </article>
  );
};

export const UseCasesSection: React.FC<UseCasesSectionProps> = ({
  tools,
  domainFilter,
  onDomainFilterChange,
  platformFilter,
  onPlatformFilterChange,
  searchQuery,
  onSearchChange,
  onResetFilters,
  selectedTool,
  onSelectTool,
  onRequestMicroApp,
}) => {
  const [localCloseFallback, setLocalCloseFallback] = useState(false);

  useEffect(() => {
    if (!selectedTool) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onSelectTool(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedTool, onSelectTool]);

  void localCloseFallback;
  void setLocalCloseFallback;

  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      className="py-14 sm:py-20 border-t"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#06B6D4] mb-2">
            Qrispon Tool-Overzicht · Dummy-voorbeelden
          </p>
          <h2
            id="tools-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ color: 'var(--ink-primary)' }}
          >
            Losse, doelgerichte tools op hun eigen website
          </h2>
          <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            Elke applicatie krijgt een eigen domein en doet precies één ding goed. De onderstaande
            kaarten zijn <strong>dummy-voorbeelden</strong> om te laten zien wat Qrispon kan
            ontwikkelen.
          </p>
        </div>

        {/* Dummy-voorbeelden disclaimer + Micro-app request CTA */}
        <div
          role="note"
          aria-label="Toelichting dummy-voorbeelden en verzoek indienen"
          className="rounded-2xl border p-4 sm:p-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'rgba(6, 182, 212, 0.45)',
          }}
        >
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[#06B6D4] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              <strong className="font-semibold" style={{ color: 'var(--ink-primary)' }}>
                Let op: dit zijn dummy-voorbeelden.
              </strong>{' '}
              De getoonde tools en eigen <span className="font-mono">.nl</span>-domeinen (zoals{' '}
              <span className="font-mono">nabestaanden.nl</span>) zijn illustratief en nog niet live. Heeft u een concreet idee voor uw eigen situatie of
              organisatie?
            </div>
          </div>
          <button
            type="button"
            onClick={() => onRequestMicroApp()}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0066FF] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#0052CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
          >
            <PlusCircle className="w-4 h-4" aria-hidden="true" />
            <span>Micro-app aanvragen</span>
          </button>
        </div>

        {/* Filters & Synced Search */}
        <div
          className="rounded-2xl border p-4 sm:p-5 mb-8 space-y-4"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          {/* Row 1: Domain filter */}
          <div className="space-y-2">
            <p
              className="text-[11px] font-semibold uppercase tracking-wider"
              style={{ color: 'var(--ink-secondary)' }}
            >
              Domein
            </p>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2" role="group" aria-label="Filter op domein">
              {DOMAIN_FILTERS.map((domain) => {
                const active = domainFilter === domain;
                return (
                  <button
                    key={domain}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onDomainFilterChange(domain)}
                    className={`min-h-[44px] whitespace-nowrap rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] ${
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
          </div>

          {/* Row 2: Platform filter & Search input */}
          <div
            className="border-t pt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div className="space-y-2">
              <p
                className="text-[11px] font-semibold uppercase tracking-wider"
                style={{ color: 'var(--ink-secondary)' }}
              >
                Platform
              </p>
              <div className="grid grid-cols-3 sm:inline-flex gap-2" role="group" aria-label="Filter op platform">
                {PLATFORM_FILTERS.map((platform) => {
                  const active = platformFilter === platform;
                  return (
                    <button
                      key={platform}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onPlatformFilterChange(platform)}
                      className={`min-h-[44px] whitespace-nowrap rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] ${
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
            </div>

            {/* Synced Search input */}
            <div className="w-full sm:w-72 md:w-80 relative">
              <label htmlFor="usecase-search" className="sr-only">
                Zoek in tools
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
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Zoek tool..."
                className="min-h-[44px] w-full rounded-xl border pl-9 pr-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#06B6D4]"
                style={{
                  backgroundColor: 'var(--bg-page)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              />
            </div>
          </div>
        </div>

        {/* Cards grid */}
        {tools.length === 0 ? (
          <div
            className="rounded-2xl border p-8 text-center space-y-4"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <p className="text-sm font-medium" style={{ color: 'var(--ink-primary)' }}>
              Geen tools gevonden voor deze zoek- of filtercombinatie.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onResetFilters}
                className="min-h-[44px] rounded-xl bg-[#0066FF] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0052CC]"
              >
                Filters herstellen
              </button>
              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center rounded-xl border px-4 py-2 text-sm font-semibold hover:border-[#06B6D4]"
                style={{
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                Tool-idee aanvragen
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                onOpenDetail={onSelectTool}
              />
            ))}

            {/* Dedicated CTA card for requesting a custom micro-app */}
            <article
              className="flex flex-col justify-between rounded-2xl border-2 border-dashed p-5 sm:p-6 transition-colors hover:border-[#0066FF]"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'rgba(6, 182, 212, 0.5)',
              }}
            >
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#06B6D4]/15 text-[#06B6D4] mb-4">
                  <PlusCircle className="w-6 h-6" aria-hidden="true" />
                </span>
                <span className="inline-block rounded-full bg-[#0066FF]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#0066FF] mb-2">
                  Eigen verzoek
                </span>
                <h3
                  className="font-display text-lg font-bold tracking-tight"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  Mist u een micro-app?
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  Dien een verzoek in voor een eenvoudige web- of mobiele tool voor dagelijks
                  gebruik of maatschappelijk nut.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                <button
                  type="button"
                  onClick={() => onRequestMicroApp()}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] px-4 py-2 text-sm font-semibold text-[#0B192C] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
                >
                  <span>Verzoek indienen</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        )}
      </div>

      {/* Accessible Tool Detail Modal */}
      {selectedTool && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="usecase-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onSelectTool(null);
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
                  {selectedTool.domain} · {selectedTool.platform} · {selectedTool.statusLabel}
                </span>
                <h3
                  id="usecase-modal-title"
                  className="font-display text-xl font-bold mt-1"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {selectedTool.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectTool(null)}
                aria-label="Sluit detailvenster"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border hover:border-[#06B6D4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Own website address block */}
            <div
              className="rounded-xl border p-3.5 flex items-center justify-between gap-3"
              style={{
                backgroundColor: 'var(--bg-page)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="min-w-0">
                <span className="block text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                  Voorbeeldadres (dummy)
                </span>
                <span className="block font-mono text-sm font-semibold truncate" style={{ color: 'var(--ink-primary)' }}>
                  {selectedTool.hostLabel}
                </span>
              </div>
              <span className="rounded-full bg-[#06B6D4]/15 px-2.5 py-1 text-xs font-semibold text-[#06B6D4] shrink-0">
                {selectedTool.statusLabel}
              </span>
            </div>

            <div className="space-y-3">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--ink-secondary)' }}>
                  Het knelpunt
                </h4>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
                  {selectedTool.problemSolved}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: 'var(--ink-secondary)' }}>
                  Zo werkt deze losse tool
                </h4>
                <ul className="space-y-1.5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                  {selectedTool.howItWorks.map((step) => (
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
                  backgroundColor: 'var(--bg-page)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-secondary)',
                }}
              >
                Privacy-ontwerp: {selectedTool.privacyNote}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-end gap-2.5 pt-2">
              {selectedTool.isLive && isSafeHttpsUrl(selectedTool.toolUrl) ? (
                <a
                  href={selectedTool.toolUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#0066FF] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0052CC]"
                >
                  <span>Open {selectedTool.hostLabel}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    const topic = selectedTool.title;
                    onSelectTool(null);
                    onRequestMicroApp(`Verzoek op basis van dummy-voorbeeld "${topic}": `);
                  }}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#0066FF] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0052CC]"
                >
                  <span>Vraag soortgelijke micro-app aan</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => onSelectTool(null)}
                className="min-h-[44px] rounded-xl border px-4 py-2 text-sm font-semibold hover:border-[#06B6D4]"
                style={{
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                Sluiten
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
