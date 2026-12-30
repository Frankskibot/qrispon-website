import React, { useEffect } from 'react';
import {
  Activity,
  ArrowRight,
  BatteryCharging,
  Briefcase,
  Building2,
  Car,
  ExternalLink,
  Globe,
  HeartHandshake,
  Home,
  MapPin,
  PlusCircle,
  Search,
  Smartphone,
  Sparkles,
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
import { useReveal } from '../hooks/useReveal';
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
  onRequestB2BPilot: (suggestedTopic?: string) => void;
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
  briefcase: Briefcase,
  'map-pin': MapPin,
  car: Car,
  activity: Activity,
  home: Home,
  zap: Zap,
  'building-2': Building2,
  'heart-handshake': HeartHandshake,
  sparkles: Sparkles,
};

const DOMAIN_STYLE_MAP: Record<
  UseCaseDomain,
  { colorVar: string; softVar: string; borderVar: string }
> = {
  'Maatschappelijk nut': {
    colorVar: 'var(--accent-emerald)',
    softVar: 'var(--accent-emerald-soft)',
    borderVar: 'var(--accent-emerald-border)',
  },
  'Dagelijks leven': {
    colorVar: 'var(--accent-cobalt)',
    softVar: 'var(--accent-cobalt-soft)',
    borderVar: 'var(--accent-cobalt-border)',
  },
  'Zakelijk & ZZP': {
    colorVar: 'var(--accent-teal)',
    softVar: 'var(--accent-teal-soft)',
    borderVar: 'var(--accent-teal-border)',
  },
};

interface ToolCardProps {
  tool: QrisponTool;
  featured: boolean;
  onOpenDetail: (tool: QrisponTool) => void;
}

const ToolCard: React.FC<ToolCardProps> = ({ tool, featured, onOpenDetail }) => {
  const { ref, style, handlers } = useTilt3D<HTMLDivElement>({
    maxDeg: 3.5,
    perspective: 960,
    hoverScale: 1.008,
  });

  const domainStyle = DOMAIN_STYLE_MAP[tool.domain];
  const Icon = TOOL_ICON_MAP[tool.iconName];
  const canOpenDirectly = tool.isLive && isSafeHttpsUrl(tool.toolUrl);

  return (
    <article
      ref={ref}
      {...handlers}
      style={{
        ...style,
        backgroundColor: 'var(--bg-card)',
        borderColor: tool.isLive ? 'var(--accent-emerald-border)' : 'var(--border-subtle)',
        boxShadow: 'var(--shadow-card)',
      }}
      className={`${
        featured ? 'md:col-span-2' : ''
      } specular-sheen group relative overflow-hidden flex flex-col justify-between rounded-2xl border p-5 sm:p-6 transition-colors hover:border-[var(--accent-cobalt)] card-3d`}
    >
      <div>
        <div className="flex flex-wrap items-start justify-between gap-2.5 mb-4">
          <div className="flex items-center gap-2.5 shrink-0">
            <span
              className="inline-flex h-12 w-12 items-center justify-center rounded-xl shrink-0"
              style={{ backgroundColor: domainStyle.softVar, color: domainStyle.colorVar }}
            >
              <Icon className="w-6 h-6" aria-hidden="true" />
            </span>

            {tool.isLive && (
              <span
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-bold"
                style={{
                  backgroundColor: 'var(--accent-emerald-soft)',
                  borderColor: 'var(--accent-emerald-border)',
                  color: 'var(--accent-emerald)',
                }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] shrink-0" aria-hidden="true" />
                <span>{tool.statusLabel}</span>
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-1.5">
            <span
              className="inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
              style={{ backgroundColor: domainStyle.softVar, color: domainStyle.colorVar }}
            >
              {tool.domain}
            </span>
            <span
              className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-[11px] font-medium"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-secondary)',
              }}
            >
              {tool.platform === 'Web' ? (
                <Globe className="w-3 h-3 shrink-0" style={{ color: 'var(--accent-teal)' }} aria-hidden="true" />
              ) : (
                <Smartphone className="w-3 h-3 shrink-0" style={{ color: 'var(--accent-teal)' }} aria-hidden="true" />
              )}
              <span>{tool.platform}</span>
            </span>
          </div>
        </div>

        <h3
          className="font-display text-lg sm:text-xl font-bold tracking-tight"
          style={{ color: 'var(--ink-primary)' }}
        >
          {tool.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          {tool.shortSummary}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            <Globe className="w-3 h-3" style={{ color: 'var(--accent-teal)' }} aria-hidden="true" />
            <span>{tool.hostLabel}</span>
          </span>
          {!tool.isLive && (
            <span
              className="rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
              style={{
                backgroundColor: 'var(--accent-teal-soft)',
                borderColor: 'var(--accent-teal-border)',
                color: 'var(--accent-teal)',
              }}
            >
              {tool.statusLabel}
            </span>
          )}
          <span className="text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
            {tool.commercialModel}
          </span>
        </div>
      </div>

      <div
        className={`mt-5 pt-4 border-t flex flex-col ${
          featured ? 'sm:flex-row sm:items-center' : ''
        } items-stretch gap-2`}
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        {canOpenDirectly ? (
          <>
            <a
              href={tool.toolUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] min-w-0 flex-1 items-center justify-center gap-2 rounded-xl bg-[#0052CC] px-4 py-2 text-center text-sm font-semibold text-white hover:bg-[#003D99] transition-colors"
            >
              <span className="truncate">Open {tool.hostLabel}</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onOpenDetail(tool)}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl border px-4 py-2 text-sm font-semibold hover:border-[var(--accent-cobalt)]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
            >
              Specificaties
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => onOpenDetail(tool)}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border px-4 py-2 text-center text-sm font-semibold leading-snug hover:border-[var(--accent-cobalt)] hover:bg-[var(--accent-cobalt-soft)] transition-colors"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--accent-cobalt)',
            }}
          >
            <span>Bekijk opzet &amp; pilotmogelijkheden</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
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
  onRequestB2BPilot,
  onRequestMicroApp,
}) => {
  const { ref: sectionRef, revealClass } = useReveal<HTMLDivElement>();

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

  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      className="py-12 sm:py-16 border-t"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div ref={sectionRef} className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${revealClass}`}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div className="max-w-2xl">
            <p
              className="text-xs font-bold uppercase tracking-wider mb-2"
              style={{ color: 'var(--accent-teal)' }}
            >
              Portfolio &amp; Oplossingen
            </p>
            <h2
              id="tools-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
              style={{ color: 'var(--ink-primary)' }}
            >
              Live producten en inzetbare eigen-domein pilots
            </h2>
            <p className="mt-2.5 text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Elke applicatie draait los op een eigen domein met heldere focus. Live producten
              opent u direct; pilot-concepten zijn klaar voor zakelijke uitrol of maatwerk.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onRequestB2BPilot()}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0052CC] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#003D99] transition-colors"
          >
            <PlusCircle className="w-4 h-4" aria-hidden="true" />
            <span>Pilot of eigen micro-app aanvragen</span>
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
          <div className="space-y-2">
            <p
              className="text-[11px] font-semibold uppercase tracking-wider"
              style={{ color: 'var(--ink-muted)' }}
            >
              Doelgroep &amp; Domein
            </p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter op domein">
              {DOMAIN_FILTERS.map((domain) => {
                const active = domainFilter === domain;
                return (
                  <button
                    key={domain}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onDomainFilterChange(domain)}
                    className={`inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                      active ? 'bg-[#0052CC] text-white border-[#0052CC]' : 'hover:border-[var(--accent-cobalt)]'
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
                    {domain}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="border-t pt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div className="space-y-2">
              <p
                className="text-[11px] font-semibold uppercase tracking-wider"
                style={{ color: 'var(--ink-muted)' }}
              >
                Platform
              </p>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter op platform">
                {PLATFORM_FILTERS.map((platform) => {
                  const active = platformFilter === platform;
                  return (
                    <button
                      key={platform}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onPlatformFilterChange(platform)}
                      className={`inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                        active ? 'bg-[#0E7490] text-white border-[#0E7490]' : 'hover:border-[var(--accent-cobalt)]'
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
                      {platform}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="w-full sm:w-72 md:w-80 relative">
              <label htmlFor="usecase-search" className="sr-only">
                Zoek in tools
              </label>
              <Search
                className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: 'var(--ink-muted)' }}
                aria-hidden="true"
              />
              <input
                id="usecase-search"
                type="search"
                maxLength={80}
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Zoek tool of domein..."
                className="min-h-[44px] w-full rounded-xl border pl-9 pr-3 py-2 text-sm"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              />
            </div>
          </div>
        </div>

        {/* Portfolio Bento Grid */}
        {tools.length === 0 ? (
          <div
            className="rounded-2xl border p-8 text-center space-y-4"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <p className="text-sm font-medium" style={{ color: 'var(--ink-primary)' }}>
              Geen oplossingen gevonden voor deze zoek- of filtercombinatie.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onResetFilters}
                className="min-h-[44px] rounded-xl bg-[#0052CC] px-4 py-2 text-sm font-semibold text-white hover:bg-[#003D99]"
              >
                Filters herstellen
              </button>
              <button
                type="button"
                onClick={() => onRequestMicroApp()}
                className="inline-flex min-h-[44px] items-center rounded-xl border px-4 py-2 text-sm font-semibold hover:border-[var(--accent-cobalt)]"
                style={{
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                Eigen tool-idee voorstellen
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool, index) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                featured={
                  tool.isLive &&
                  index === 0 &&
                  tools.filter((t) => t.isLive).length === 1 &&
                  tools.length > 2
                }
                onOpenDetail={onSelectTool}
              />
            ))}

            {/* Dedicated CTA Bento Card */}
            <article
              className="lg:col-span-3 flex flex-col lg:flex-row lg:items-center lg:justify-between lg:gap-6 rounded-2xl border-2 border-dashed p-5 sm:p-6 transition-colors hover:border-[var(--accent-cobalt)]"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--accent-teal-border)',
              }}
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:gap-5 min-w-0">
                <span
                  className="inline-flex h-12 w-12 items-center justify-center rounded-xl mb-4 lg:mb-0 shrink-0"
                  style={{ backgroundColor: 'var(--accent-teal-soft)', color: 'var(--accent-teal)' }}
                >
                  <PlusCircle className="w-6 h-6" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span
                    className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold mb-2"
                    style={{ backgroundColor: 'var(--accent-cobalt-soft)', color: 'var(--accent-cobalt)' }}
                  >
                    Maatwerk &amp; B2B2C
                  </span>
                  <h3
                    className="font-display text-lg font-bold tracking-tight"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    Eigen app of partner-uitrol?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    Lanceer een eigen Privacy-by-Design micro-app of B2B2C-portaal op een apart
                    domein zonder advertentietrackers.
                  </p>
                </div>
              </div>
              <div className="mt-5 pt-4 border-t lg:mt-0 lg:pt-0 lg:border-t-0 lg:shrink-0 flex flex-col gap-2" style={{ borderColor: 'var(--border-subtle)' }}>
                <button
                  type="button"
                  onClick={() => onRequestB2BPilot()}
                  className="inline-flex min-h-[44px] w-full lg:w-auto items-center justify-center gap-2 rounded-xl bg-[#047857] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95 transition-opacity"
                >
                  <span>B2B / Partner-pilot bespreken</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        )}
      </div>

      {/* Accessible Detail Modal */}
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
                <span className="text-xs font-semibold" style={{ color: 'var(--accent-teal)' }}>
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
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border hover:border-[var(--accent-cobalt)]"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div
              className="rounded-xl border p-3.5 flex items-center justify-between gap-3"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="min-w-0">
                <span
                  className="block text-[11px] font-bold uppercase tracking-wider"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  Eigen webadres
                </span>
                <span className="block font-mono text-sm font-semibold truncate" style={{ color: 'var(--ink-primary)' }}>
                  {selectedTool.hostLabel}
                </span>
              </div>
              <span
                className="rounded-full px-2.5 py-1 text-xs font-semibold shrink-0"
                style={
                  selectedTool.isLive
                    ? { backgroundColor: 'var(--accent-emerald-soft)', color: 'var(--accent-emerald)' }
                    : { backgroundColor: 'var(--accent-teal-soft)', color: 'var(--accent-teal)' }
                }
              >
                {selectedTool.statusLabel}
              </span>
            </div>

            <div className="space-y-3">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--ink-muted)' }}>
                  Het knelpunt
                </h4>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
                  {selectedTool.problemSolved}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: 'var(--ink-muted)' }}>
                  Zo werkt deze losse applicatie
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
                  backgroundColor: 'var(--bg-surface)',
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
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#0052CC] px-5 py-2 text-sm font-semibold text-white hover:bg-[#003D99]"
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
                    onRequestB2BPilot(`Pilot-aanvraag voor "${topic}": `);
                  }}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#0052CC] px-5 py-2 text-sm font-semibold text-white hover:bg-[#003D99]"
                >
                  <span>Pilot of inzet aanvragen</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => onSelectTool(null)}
                className="min-h-[44px] rounded-xl border px-4 py-2 text-sm font-semibold hover:border-[var(--accent-cobalt)]"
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
