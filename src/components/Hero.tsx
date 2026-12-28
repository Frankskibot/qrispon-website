import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ExternalLink,
  HeartHandshake,
  LayoutGrid,
  Lock,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { useTilt3D } from '../hooks/useTilt3D';
import { isSafeHttpsUrl } from '../lib/validation';
import type { UseCaseDomain, UseCasePlatform } from '../data/useCases';

export interface HeroCategorySelection {
  domain: 'Alle' | UseCaseDomain;
  platform: 'Alle' | UseCasePlatform;
}

export interface HeroProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  matchingCount: number;
  totalCount: number;
  liveCount: number;
  activeDomain: 'Alle' | UseCaseDomain;
  activePlatform: 'Alle' | UseCasePlatform;
  onSelectCategory: (selection: HeroCategorySelection) => void;
  onOpenCommandPalette: () => void;
  onRequestB2BPilot: () => void;
  onExploreTools: () => void;
}

type StudioTabId = 'live' | 'sollicitatiedossier' | 'b2b' | 'privacy';

interface StudioTabItem {
  id: StudioTabId;
  label: string;
  badge: string;
  title: string;
  summary: string;
  bullets: string[];
  metricLabel: string;
  metricValue: string;
  actionType: 'external' | 'pilot' | 'scroll';
  actionLabel: string;
  actionHref?: string;
}

const STUDIO_TABS: StudioTabItem[] = [
  {
    id: 'live',
    label: 'Opleverbewijs',
    badge: 'Live product · opleverbewijs.nl',
    title: 'Woninginspectie & juridisch opleverrapport (BW 7:224)',
    summary:
      'Direct inzetbaar op smartphone, tablet en desktop. Gratis lokaal kennismaken of als EU-cloudarchief voor verhuurders en vastgoedbeheerders.',
    bullets: [
      'Automatische PDOK kadaster- & EP-online energielabel lookup',
      'Offline-first PWA met EXIF-/GPS-stripping en SHA-256 verzegeling',
      'Gratis lokaal (€ 0), losse inspectie (€ 4,95) of B2B-jaarcontract',
    ],
    metricLabel: 'Cloudopslag',
    metricValue: 'EU Ierland (eu-west-1)',
    actionType: 'external',
    actionLabel: 'Open opleverbewijs.nl',
    actionHref: 'https://opleverbewijs.nl',
  },
  {
    id: 'sollicitatiedossier',
    label: 'Sollicitatiedossier',
    badge: 'Live product · sollicitatiedossier.nl',
    title: 'Privacy-first sollicitatie-, UWV- & Tweede Spoor-dossier',
    summary:
      '100% lokale offline PWA in 6 talen (incl. AR-RTL) en WCAG 2.2 AA/AAA toegankelijkheid. Voor sollicitanten én loopbaancoaches — zonder account of centrale database.',
    bullets: [
      'UWV 4-weken teller, >7-dagen reminder (0% AI) & A4 Tweede Spoor PDF',
      '2026 bruto-netto aanbodvergelijker, BW Boek 7 & opt-out PDOK/CBS-data',
      'Gratis basis (€ 0), Persoonlijk (€ 14 eenmalig) of Coach (€ 19/mnd excl. btw)',
    ],
    metricLabel: 'Opslag & Privacy',
    metricValue: '100% lokaal · 0% cloud-AI',
    actionType: 'external',
    actionLabel: 'Open sollicitatiedossier.nl',
    actionHref: 'https://sollicitatiedossier.nl',
  },
  {
    id: 'b2b',
    label: 'B2B & Partners',
    badge: 'Hoog-ticket B2B & B2B2C-uitrol',
    title: 'Eigen-domein platforms & 1-op-veel partnerapps',
    summary:
      'Voor vastgoedbeheerders, installateurs, uitvaartketens en gemeenten: schaalbare vaktools en whitelabel-pilots zonder zware enterprise-bloat.',
    bullets: [
      'GACS Inventarisatie, Netcongestie Hulp & portefeuille-dossiers',
      'Transparante B2B-jaarcontracten en B2B2C-distributiepartnerships',
      'Nederlandse open data (PDOK, RVO, CBS) direct gekoppeld',
    ],
    metricLabel: 'Architectuur',
    metricValue: '1 doel · Eigen .nl-domein',
    actionType: 'pilot',
    actionLabel: 'B2B / Partner-pilot aanvragen',
  },
  {
    id: 'privacy',
    label: 'Privacy & EU-Stack',
    badge: 'Privacy by Design · Cookieloos',
    title: 'Europese data-soevereiniteit als verkoopvoordeel',
    summary:
      'Geen Amerikaanse ad-tech, geen externe font-CDN’s en geen cookiebanner-frictie. Verifieerbare AVG- en SOC 2-controls vanaf de eerste regel code.',
    bullets: [
      '0 trackingcookies & 0 Google Analytics / advertentiepixels',
      'Lokaal gebundelde lettertypes (@fontsource) zonder IP-lekkage',
      'Dataminimalisatie, Postgres RLS & strikte CSP-beveiligingsheaders',
    ],
    metricLabel: 'Actieve trackers',
    metricValue: '0 trackers · 0 cookies',
    actionType: 'scroll',
    actionLabel: 'Bekijk Privacy-architectuur',
  },
];

interface CategoryCardConfig {
  id: string;
  title: string;
  subtitle: string;
  accentVar: string;
  softVar: string;
  borderVar: string;
  decorColor: string;
  icon: React.ComponentType<{ className?: string }>;
  selection: HeroCategorySelection;
  isActive: (domain: 'Alle' | UseCaseDomain, platform: 'Alle' | UseCasePlatform) => boolean;
}

const CATEGORY_CARDS: CategoryCardConfig[] = [
  {
    id: 'cat-alle',
    title: 'Alle oplossingen',
    subtitle: 'Compleet studio-overzicht',
    accentVar: 'var(--accent-cobalt)',
    softVar: 'var(--accent-cobalt-soft)',
    borderVar: 'var(--accent-cobalt-border)',
    decorColor: '#0066FF',
    icon: LayoutGrid,
    selection: { domain: 'Alle', platform: 'Alle' },
    isActive: (d, p) => d === 'Alle' && p === 'Alle',
  },
  {
    id: 'cat-zakelijk',
    title: 'Zakelijk & Partners',
    subtitle: 'Opleverbewijs, GACS & net',
    accentVar: 'var(--accent-teal)',
    softVar: 'var(--accent-teal-soft)',
    borderVar: 'var(--accent-teal-border)',
    decorColor: '#06B6D4',
    icon: Building2,
    selection: { domain: 'Zakelijk & ZZP', platform: 'Alle' },
    isActive: (d, p) => d === 'Zakelijk & ZZP' && p === 'Alle',
  },
  {
    id: 'cat-maatschappelijk',
    title: 'Maatschappelijk nut',
    subtitle: 'Sollicitatiedossier, GPK & Nabestaanden',
    accentVar: 'var(--accent-emerald)',
    softVar: 'var(--accent-emerald-soft)',
    borderVar: 'var(--accent-emerald-border)',
    decorColor: '#10B981',
    icon: HeartHandshake,
    selection: { domain: 'Maatschappelijk nut', platform: 'Alle' },
    isActive: (d, p) => d === 'Maatschappelijk nut' && p === 'Alle',
  },
  {
    id: 'cat-dagelijks',
    title: 'Dagelijks leven',
    subtitle: 'BatterijCheck, EV & auto',
    accentVar: 'var(--accent-cobalt)',
    softVar: 'var(--accent-cobalt-soft)',
    borderVar: 'var(--accent-cobalt-border)',
    decorColor: '#0066FF',
    icon: Sparkles,
    selection: { domain: 'Dagelijks leven', platform: 'Alle' },
    isActive: (d, p) => d === 'Dagelijks leven' && p === 'Alle',
  },
];

const HeroCategoryCard: React.FC<{
  card: CategoryCardConfig;
  selected: boolean;
  onSelect: () => void;
}> = ({ card, selected, onSelect }) => {
  const { ref, style, handlers } = useTilt3D<HTMLButtonElement>({
    maxDeg: 3.5,
    perspective: 960,
    hoverScale: 1.01,
  });
  const Icon = card.icon;

  return (
    <button
      ref={ref}
      type="button"
      {...handlers}
      onClick={onSelect}
      aria-pressed={selected}
      style={{
        ...style,
        backgroundColor: selected ? card.softVar : 'var(--bg-card)',
        borderColor: selected ? card.accentVar : 'var(--border-subtle)',
      }}
      className="specular-sheen relative overflow-hidden min-h-[82px] w-full rounded-2xl border p-4 text-left shadow-sm transition-colors hover:border-[var(--accent-cobalt)] card-3d"
    >
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 opacity-80"
      >
        <polygon points="12,0 40,0 40,28 24,14" fill={card.decorColor} fillOpacity="0.12" />
        <polygon points="24,0 40,0 40,14" fill={card.decorColor} fillOpacity="0.22" />
      </svg>

      <div className="flex items-start gap-3">
        <span
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl shrink-0"
          style={{ backgroundColor: card.softVar, color: card.accentVar }}
        >
          <Icon className="w-5 h-5" aria-hidden="true" />
        </span>
        <span className="min-w-0">
          <span
            className="block font-display text-sm font-bold leading-snug"
            style={{ color: 'var(--ink-primary)' }}
          >
            {card.title}
          </span>
          <span className="block text-xs mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
            {card.subtitle}
          </span>
        </span>
      </div>
    </button>
  );
};

export const Hero: React.FC<HeroProps> = ({
  searchQuery,
  onSearchChange,
  matchingCount,
  totalCount,
  liveCount,
  activeDomain,
  activePlatform,
  onSelectCategory,
  onOpenCommandPalette,
  onRequestB2BPilot,
  onExploreTools,
}) => {
  const [activeTab, setActiveTab] = useState<StudioTabId>('live');
  const { ref: engineRef, style: engineStyle, handlers: engineHandlers } = useTilt3D<HTMLDivElement>({
    maxDeg: 2.5,
    perspective: 1100,
    hoverScale: 1.004,
  });

  const currentTab = STUDIO_TABS.find((t) => t.id === activeTab) ?? STUDIO_TABS[0];

  const handleCategoryClick = (selection: HeroCategorySelection) => {
    onSelectCategory(selection);
    const toolsEl = document.getElementById('tools');
    if (toolsEl && typeof toolsEl.scrollIntoView === 'function') {
      toolsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden studio-grid-bg pt-10 pb-12 sm:pt-14 sm:pb-16"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, transparent 0%, var(--bg-page) 85%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Dual-Track Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Value Proposition, Dual-Track CTAs & Master Search */}
          <div className="lg:col-span-7 space-y-5">
            <div
              className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-secondary)',
              }}
            >
              <span className="h-2 w-2 rounded-full bg-[#10B981]" aria-hidden="true" />
              <span>
                EU Privacy-by-Design Studio · 100% Cookieloos · KvK {SITE_CONFIG.contact.kvkNumber} · BTW {SITE_CONFIG.contact.vatNumber}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold tracking-tight leading-[1.1]"
              style={{ color: 'var(--ink-primary)' }}
            >
              Gerichte software zonder ruis.{' '}
              <span style={{ color: 'var(--accent-cobalt)' }}>Voor particulier</span>{' '}
              én <span style={{ color: 'var(--accent-teal)' }}>zakelijk gebruik.</span>
            </h1>

            <p
              className="text-base sm:text-lg leading-relaxed max-w-[60ch]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              Bij Qrispon bouwen we lichte, EU-conforme webapps die vanaf de eerste regel code zijn
              ontwikkeld volgens Privacy by Design. Of het nu gaat om hoog-ticket B2B-contracten,
              B2B2C-partnerschappen of consumententools: geen irritante cookie-walls of verplichte
              portals, maar direct toegankelijke software die je zakelijke doelen versnelt.
            </p>

            {/* Dual-Track Primary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onRequestB2BPilot}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#0052CC] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#003D99] transition-colors"
              >
                <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Zakelijk &amp; Partner-pilot</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreTools}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-colors hover:border-[var(--accent-cobalt)]"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink-primary)',
                }}
              >
                <span>Ontdek portfolio &amp; tools</span>
              </button>
            </div>

            {/* Master Search Bar */}
            <div className="pt-1 max-w-xl">
              <div
                className="flex items-center gap-2 rounded-2xl border p-1.5 shadow-sm focus-within:border-[var(--accent-cobalt)] focus-within:ring-2 focus-within:ring-[var(--accent-cobalt-soft)]"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <Search
                  className="w-5 h-5 ml-2.5 shrink-0"
                  style={{ color: 'var(--accent-teal)' }}
                  aria-hidden="true"
                />
                <label htmlFor="hero-master-search" className="sr-only">
                  Zoek een Qrispon-tool
                </label>
                <input
                  id="hero-master-search"
                  type="search"
                  maxLength={80}
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Zoek oplossing (bijv. Opleverbewijs, Sollicitatiedossier, GACS, netcongestie)..."
                  className="min-h-[44px] flex-1 bg-transparent px-2 text-sm focus:outline-none"
                  style={{ color: 'var(--ink-primary)' }}
                />

                {searchQuery.trim().length > 0 && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Wis zoekopdracht"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl hover:bg-[var(--accent-cobalt-soft)]"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={onOpenCommandPalette}
                  aria-label="Open snelle opdrachten (Ctrl+K)"
                  className="hidden sm:inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold hover:border-[var(--accent-cobalt)]"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  <kbd className="font-mono" style={{ color: 'var(--ink-primary)' }}>
                    ⌘K
                  </kbd>
                </button>
              </div>

              <p
                aria-live="polite"
                className="mt-2 text-xs font-medium tabular-nums"
                style={{ color: 'var(--ink-muted)' }}
              >
                {matchingCount} van {totalCount} oplossingen zichtbaar · {liveCount}{' '}
                {liveCount === 1 ? 'live product' : 'live producten'} direct te openen
              </p>
            </div>
          </div>

          {/* Right Column: Interactive "Studio Engine" Switcher (CLS = 0) */}
          <div className="lg:col-span-5">
            <div
              ref={engineRef}
              {...engineHandlers}
              style={{
                ...engineStyle,
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-strong)',
                boxShadow: 'var(--shadow-card)',
              }}
              className="specular-sheen rounded-2xl border p-4 sm:p-5 min-h-[372px] flex flex-col justify-between card-3d"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className="text-[11px] font-bold uppercase tracking-wider"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    Qrispon Studio Engine
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                    style={{
                      backgroundColor: 'var(--accent-emerald-soft)',
                      color: 'var(--accent-emerald)',
                    }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
                    <span>EU-only</span>
                  </span>
                </div>

                {/* Switcher Tabs */}
                <div
                  role="tablist"
                  aria-label="Studio Engine voorbeelden"
                  className="flex flex-wrap gap-1 rounded-xl p-1 border mb-4"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  {STUDIO_TABS.map((tab) => {
                    const selected = tab.id === activeTab;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        aria-controls={`studio-panel-${tab.id}`}
                        id={`studio-tab-${tab.id}`}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex-auto inline-flex min-h-[44px] max-w-full items-center justify-center rounded-lg px-2.5 py-2 text-center text-xs font-semibold leading-tight whitespace-nowrap transition-colors ${
                          selected ? 'bg-[#0052CC] text-white shadow-xs' : 'hover:opacity-80'
                        }`}
                        style={
                          selected
                            ? undefined
                            : {
                                color: 'var(--ink-secondary)',
                              }
                        }
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Active TabPanel (fixed min-h prevents layout shift) */}
                <div
                  role="tabpanel"
                  id={`studio-panel-${currentTab.id}`}
                  aria-labelledby={`studio-tab-${currentTab.id}`}
                  className="space-y-3 min-h-[196px]"
                >
                  <p
                    className="text-xs font-bold uppercase tracking-wider"
                    style={{ color: 'var(--accent-teal)' }}
                  >
                    {currentTab.badge}
                  </p>
                  <h2
                    className="font-display text-lg font-bold leading-snug"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {currentTab.title}
                  </h2>
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {currentTab.summary}
                  </p>
                  <ul className="space-y-1.5 pt-1">
                    {currentTab.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-xs"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        <CheckCircle2
                          className="w-3.5 h-3.5 shrink-0 mt-0.5"
                          style={{ color: 'var(--accent-emerald)' }}
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div
                className="mt-4 pt-3.5 border-t flex flex-wrap items-center justify-between gap-3"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="min-w-0">
                  <span className="block text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                    {currentTab.metricLabel}
                  </span>
                  <span
                    className="block text-xs font-bold tabular-nums leading-snug"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {currentTab.metricValue}
                  </span>
                </div>

                {currentTab.actionType === 'external' &&
                currentTab.actionHref &&
                isSafeHttpsUrl(currentTab.actionHref) ? (
                  <a
                    href={currentTab.actionHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl bg-[#0052CC] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#003D99] transition-colors"
                  >
                    <span>{currentTab.actionLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : currentTab.actionType === 'pilot' ? (
                  <button
                    type="button"
                    onClick={onRequestB2BPilot}
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl bg-[#0052CC] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#003D99] transition-colors"
                  >
                    <span>{currentTab.actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                ) : (
                  <a
                    href="#missie"
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold hover:border-[var(--accent-cobalt)]"
                    style={{
                      borderColor: 'var(--border-strong)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <span>{currentTab.actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Above-the-fold Privacy-by-Design Trust Strip */}
        <div
          aria-label="Privacy-by-Design garanties"
          className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 rounded-2xl border p-3.5 sm:p-4"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex items-center gap-2.5 px-1">
            <Server className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-cobalt)' }} aria-hidden="true" />
            <span className="text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
              100% EU-hosting (Ierland)
            </span>
          </div>
          <div className="flex items-center gap-2.5 px-1">
            <ShieldCheck className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
            <span className="text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
              0 cookies · 0 ad-trackers
            </span>
          </div>
          <div className="flex items-center gap-2.5 px-1">
            <Lock className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-teal)' }} aria-hidden="true" />
            <span className="text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
              Self-hosted assets &amp; fonts
            </span>
          </div>
          <div className="flex items-center gap-2.5 px-1">
            <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-cobalt)' }} aria-hidden="true" />
            <span className="text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
              AVG, NIS2-ready &amp; WCAG AA
            </span>
          </div>
        </div>

        {/* Quick Category Switchers */}
        <div
          className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-left"
          role="group"
          aria-label="Snelle toolcategorieën"
        >
          {CATEGORY_CARDS.map((card) => (
            <HeroCategoryCard
              key={card.id}
              card={card}
              selected={card.isActive(activeDomain, activePlatform)}
              onSelect={() => handleCategoryClick(card.selection)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
