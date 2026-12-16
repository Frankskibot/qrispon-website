import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Compass,
  Cookie,
  Globe,
  Layers,
  Moon,
  Search,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';
import { USE_CASES, type QrisponTool, type UseCaseDomain } from '../data/useCases';
import { SITE_CONFIG } from '../config/site';
import { isSafeHttpsUrl, sanitizePlainText } from '../lib/validation';

export interface CommandItem {
  id: string;
  group: 'Tools' | 'Categorieën' | 'Navigatie' | 'Voorkeuren & Juridisch';
  label: string;
  hint: string;
  icon: React.ComponentType<{ className?: string }>;
  onSelect: () => void;
}

export interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onSelectTool: (tool: QrisponTool) => void;
  onSelectDomainFilter: (domain: 'Alle' | UseCaseDomain) => void;
  onOpenCookieSettings: () => void;
  onOpenPrivacyModal: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
  onSelectTool,
  onSelectDomainFilter,
  onOpenCookieSettings,
  onOpenPrivacyModal,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const allItems = useMemo<CommandItem[]>(() => {
    const toolCommands: CommandItem[] = USE_CASES.map((tool) => ({
      id: `tool-${tool.id}`,
      group: 'Tools',
      label: tool.title,
      hint: tool.hostLabel,
      icon: Globe,
      onSelect: () => {
        onClose();
        if (tool.isLive && isSafeHttpsUrl(tool.toolUrl)) {
          window.open(tool.toolUrl, '_blank', 'noopener,noreferrer');
          return;
        }
        onSelectTool(tool);
      },
    }));

    const categoryCommands: CommandItem[] = (
      ['Alle', 'Zakelijk & ZZP', 'Maatschappelijk nut', 'Dagelijks leven'] as const
    ).map((domain) => ({
      id: `cat-${domain}`,
      group: 'Categorieën',
      label: domain === 'Alle' ? 'Toon alle Qrispon-tools' : `Filter: ${domain}`,
      hint: 'Tool-overzicht',
      icon: Layers,
      onSelect: () => {
        onClose();
        onSelectDomainFilter(domain);
        const toolsEl = document.getElementById('tools');
        if (toolsEl && typeof toolsEl.scrollIntoView === 'function') {
          toolsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      },
    }));

    const navCommands: CommandItem[] = SITE_CONFIG.navItems.map((nav) => ({
      id: `nav-${nav.id}`,
      group: 'Navigatie',
      label: `Ga naar ${nav.label}`,
      hint: nav.href,
      icon: Compass,
      onSelect: () => {
        onClose();
        const target = document.getElementById(nav.href.replace('#', ''));
        if (target && typeof target.scrollIntoView === 'function') {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      },
    }));

    const prefCommands: CommandItem[] = [
      {
        id: 'pref-theme',
        group: 'Voorkeuren & Juridisch',
        label: theme === 'dark' ? 'Schakel naar licht thema' : 'Schakel naar donker thema',
        hint: 'Weergave',
        icon: theme === 'dark' ? Sun : Moon,
        onSelect: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'pref-cookies',
        group: 'Voorkeuren & Juridisch',
        label: 'Cookie-instellingen aanpassen',
        hint: 'AVG & Telecommunicatiewet',
        icon: Cookie,
        onSelect: () => {
          onClose();
          onOpenCookieSettings();
        },
      },
      {
        id: 'pref-privacy',
        group: 'Voorkeuren & Juridisch',
        label: 'Privacyverklaring bekijken',
        hint: 'AVG art. 13/14',
        icon: ShieldCheck,
        onSelect: () => {
          onClose();
          onOpenPrivacyModal();
        },
      },
    ];

    return [...toolCommands, ...categoryCommands, ...navCommands, ...prefCommands];
  }, [
    theme,
    onClose,
    onSelectTool,
    onSelectDomainFilter,
    onToggleTheme,
    onOpenCookieSettings,
    onOpenPrivacyModal,
  ]);

  const cleanQuery = sanitizePlainText(query, false).slice(0, 80);

  const filteredItems = useMemo(() => {
    const q = cleanQuery.toLowerCase();
    if (!q) return allItems;
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [allItems, cleanQuery]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [isOpen]);

  useEffect(() => {
    if (activeIndex >= filteredItems.length) {
      setActiveIndex(0);
    }
  }, [filteredItems.length, activeIndex]);

  if (!isOpen) {
    return null;
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      return;
    }
    if (filteredItems.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const selected = filteredItems[activeIndex];
      selected?.onSelect();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Snelle navigatie en opdrachten"
      onKeyDown={handleKeyDown}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-w-xl rounded-2xl border shadow-2xl overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div
          className="h-1 w-full"
          style={{
            background: 'linear-gradient(90deg, #06B6D4 0%, #0066FF 50%, #10B981 100%)',
          }}
          aria-hidden="true"
        />

        <div
          className="flex items-center gap-3 px-4 py-3 border-b"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <Search className="w-4 h-4 shrink-0 text-[#06B6D4]" aria-hidden="true" />
          <label htmlFor="command-palette-search" className="sr-only">
            Zoek tool, categorie of instelling
          </label>
          <input
            ref={inputRef}
            id="command-palette-search"
            type="text"
            maxLength={80}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Zoek een Qrispon-tool, categorie of instelling..."
            className="min-h-[40px] flex-1 bg-transparent text-sm focus:outline-none"
            style={{ color: 'var(--ink-primary)' }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Sluit opdrachtenvenster"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border hover:border-[#06B6D4]"
            style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2" role="listbox" aria-label="Opdrachten">
          {filteredItems.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm" style={{ color: 'var(--ink-secondary)' }}>
              Geen opdrachten gevonden voor &ldquo;{cleanQuery}&rdquo;.
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.onSelect}
                  className="min-h-[46px] w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors"
                  style={{
                    backgroundColor: isSelected ? 'rgba(0, 102, 255, 0.1)' : 'transparent',
                    color: 'var(--ink-primary)',
                  }}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#0066FF]' : 'text-[#06B6D4]'}`}
                    />
                    <span className="truncate text-sm font-medium">{item.label}</span>
                  </span>
                  <span className="flex items-center gap-2 shrink-0">
                    <span className="text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                      {item.hint}
                    </span>
                    {isSelected && <ArrowRight className="w-3.5 h-3.5 text-[#0066FF]" aria-hidden="true" />}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-t text-[11px]"
          style={{
            backgroundColor: 'var(--bg-page)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--ink-muted)',
          }}
        >
          <span>↑↓ navigeer · Enter open · Esc sluit</span>
          <span className="font-mono">Qrispon Tool-Hub</span>
        </div>
      </div>
    </div>
  );
};
