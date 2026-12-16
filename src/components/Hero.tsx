import React from 'react';
import {
  Building2,
  HeartHandshake,
  LayoutGrid,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useTilt3D } from '../hooks/useTilt3D';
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
  activeDomain: 'Alle' | UseCaseDomain;
  activePlatform: 'Alle' | UseCasePlatform;
  onSelectCategory: (selection: HeroCategorySelection) => void;
  onOpenCommandPalette: () => void;
  onRequestMicroApp: () => void;
}

interface CategoryCardConfig {
  id: string;
  title: string;
  subtitle: string;
  accentColor: string;
  icon: React.ComponentType<{ className?: string }>;
  selection: HeroCategorySelection;
  isActive: (domain: 'Alle' | UseCaseDomain, platform: 'Alle' | UseCasePlatform) => boolean;
}

const CATEGORY_CARDS: CategoryCardConfig[] = [
  {
    id: 'cat-alle',
    title: 'Alle tools',
    subtitle: 'Compleet overzicht',
    accentColor: '#0066FF',
    icon: LayoutGrid,
    selection: { domain: 'Alle', platform: 'Alle' },
    isActive: (d, p) => d === 'Alle' && p === 'Alle',
  },
  {
    id: 'cat-zakelijk',
    title: 'Zakelijk & ZZP',
    subtitle: 'Woninginspectie, GACS & net',
    accentColor: '#06B6D4',
    icon: Building2,
    selection: { domain: 'Zakelijk & ZZP', platform: 'Alle' },
    isActive: (d, p) => d === 'Zakelijk & ZZP' && p === 'Alle',
  },
  {
    id: 'cat-maatschappelijk',
    title: 'Maatschappelijk nut',
    subtitle: 'GPK Navigatie & Nabestaanden',
    accentColor: '#10B981',
    icon: HeartHandshake,
    selection: { domain: 'Maatschappelijk nut', platform: 'Alle' },
    isActive: (d, p) => d === 'Maatschappelijk nut' && p === 'Alle',
  },
  {
    id: 'cat-dagelijks',
    title: 'Dagelijks leven',
    subtitle: 'BatterijCheck, EV & auto',
    accentColor: '#0066FF',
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
    maxDeg: 4,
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
        backgroundColor: selected ? 'rgba(0, 102, 255, 0.08)' : 'var(--bg-card)',
        borderColor: selected ? card.accentColor : 'var(--border-subtle)',
      }}
      className="relative overflow-hidden min-h-[84px] w-full rounded-2xl border p-4 text-left shadow-sm transition-colors hover:border-[#06B6D4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] card-3d"
    >
      <svg
        width="44"
        height="44"
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 opacity-85"
      >
        <polygon points="14,0 44,0 44,30 28,16" fill={card.accentColor} fillOpacity="0.14" />
        <polygon points="28,0 44,0 44,16" fill={card.accentColor} fillOpacity="0.26" />
      </svg>

      <div className="flex items-start gap-3">
        <span
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl shrink-0"
          style={{ backgroundColor: `${card.accentColor}1A`, color: card.accentColor }}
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
  activeDomain,
  activePlatform,
  onSelectCategory,
  onOpenCommandPalette,
  onRequestMicroApp,
}) => {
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
      className="relative overflow-hidden pt-12 pb-14 sm:pt-16 sm:pb-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <div
          className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide mb-5"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--ink-secondary)',
          }}
        >
          <span className="h-2 w-2 rounded-full bg-[#10B981]" aria-hidden="true" />
          <span>Eenvoudige apps, direct doelgericht · Centrale tool-hub</span>
        </div>

        <h1
          id="hero-heading"
          className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12] max-w-3xl mx-auto"
          style={{ color: 'var(--ink-primary)' }}
        >
          Eenvoudige Tools om uw{' '}
          <span className="text-[#0066FF]">dagelijkse zaken</span>{' '}
          <span className="text-[#06B6D4]">eenvoudiger</span> te maken
        </h1>

        <p
          className="mt-4 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto"
          style={{ color: 'var(--ink-secondary)' }}
        >
          Elke Qrispon-tool draait op een eigen, lichte website of applicatie voor één concrete taak.
          Zoek direct in het overzicht of kies een categorie om naar de juiste tool te gaan.
        </p>

        {/* Master Search Bar (TinyWow-style Command Center) */}
        <div className="mt-8 max-w-2xl mx-auto">
          <div
            className="flex items-center gap-2 rounded-2xl border p-2 shadow-sm focus-within:border-[#0066FF] focus-within:ring-2 focus-within:ring-[#0066FF]/15"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <Search
              className="w-5 h-5 ml-2.5 shrink-0 text-[#06B6D4]"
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
              placeholder="Zoek een tool (bijv. nabestaanden, mantelzorg, budget)..."
              className="min-h-[44px] flex-1 bg-transparent px-2 text-sm sm:text-base focus:outline-none"
              style={{ color: 'var(--ink-primary)' }}
            />

            {searchQuery.trim().length > 0 && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Wis zoekopdracht"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl hover:bg-[#06B6D4]/10"
                style={{ color: 'var(--ink-secondary)' }}
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open snelle opdrachten (Ctrl+K)"
              className="hidden sm:inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold hover:border-[#06B6D4]"
              style={{
                backgroundColor: 'var(--bg-page)',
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
            className="mt-2.5 text-xs font-medium tabular-nums"
            style={{ color: 'var(--ink-muted)' }}
          >
            {matchingCount} van {totalCount} dummy-voorbeelden gevonden ·{' '}
            <button
              type="button"
              onClick={onRequestMicroApp}
              className="font-semibold text-[#0066FF] underline underline-offset-2 hover:opacity-80"
            >
              Verzoek voor een nieuwe micro-app indienen
            </button>
          </p>
        </div>

        {/* TinyWow-style Category Cards */}
        <div
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-left"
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
