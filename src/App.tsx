import React, { useEffect, useMemo, useState } from 'react';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection, type MicroAppRequestSignal } from './components/ContactSection';
import { CookieBanner } from './components/CookieBanner';
import { FaqGeoSection } from './components/FaqGeoSection';
import { Footer } from './components/Footer';
import { Header, type ThemeMode } from './components/Header';
import { Hero, type HeroCategorySelection } from './components/Hero';
import { LegalModals, type LegalModalType } from './components/LegalModals';
import { MissionValues } from './components/MissionValues';
import { PrivacyPage } from './components/PrivacyPage';
import { TermsPage } from './components/TermsPage';
import { UseCasesSection } from './components/UseCasesSection';
import { SITE_CONFIG } from './config/site';
import {
  USE_CASES,
  type QrisponTool,
  type UseCaseDomain,
  type UseCasePlatform,
} from './data/useCases';
import { initAnalyticsIfConsented } from './lib/analytics';
import { hasExplicitConsentChoice } from './lib/consent';
import { sanitizePlainText } from './lib/validation';

function readInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const stored = window.localStorage.getItem(SITE_CONFIG.storageKeys.theme);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
  } catch {
    // Ignore storage access errors
  }
  if (typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

function readInitialSearchQuery(): string {
  if (typeof window === 'undefined') return '';
  try {
    const params = new URLSearchParams(window.location.search);
    const rawQ = params.get('q');
    return rawQ ? sanitizePlainText(rawQ, false).slice(0, 80) : '';
  } catch {
    return '';
  }
}

function readInitialPathname(): string {
  if (typeof window === 'undefined') return '/';
  return window.location.pathname || '/';
}

export const App: React.FC = () => {
  const [pathname, setPathname] = useState<string>(readInitialPathname);
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [searchQuery, setSearchQuery] = useState<string>(readInitialSearchQuery);
  const [domainFilter, setDomainFilter] = useState<'Alle' | UseCaseDomain>('Alle');
  const [platformFilter, setPlatformFilter] = useState<'Alle' | UseCasePlatform>('Alle');
  const [selectedTool, setSelectedTool] = useState<QrisponTool | null>(null);
  const [cookieBannerOpen, setCookieBannerOpen] = useState<boolean>(
    () => !hasExplicitConsentChoice(),
  );
  const [activeLegalModal, setActiveLegalModal] = useState<LegalModalType>(null);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);
  const [microAppRequestSignal, setMicroAppRequestSignal] =
    useState<MicroAppRequestSignal | null>(null);

  useEffect(() => {
    initAnalyticsIfConsented();
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', theme);
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute('content', theme === 'dark' ? '#0B192C' : '#F8FAFC');
      }
    }
    try {
      window.localStorage.setItem(SITE_CONFIG.storageKeys.theme, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    const handlePopState = () => {
      setPathname(window.location.pathname || '/');
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('keydown', handleGlobalKeyDown);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const navigateTo = (nextPath: string, hash?: string) => {
    if (typeof window !== 'undefined') {
      const targetUrl = hash ? `${nextPath}${hash}` : nextPath;
      window.history.pushState({}, '', targetUrl);
      setPathname(nextPath);
      if (!hash && typeof window.scrollTo === 'function') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const normalizedPath = pathname.replace(/\/+$/, '');
  const isTermsPage = normalizedPath === '/algemene-voorwaarden';
  const isPrivacyPage = normalizedPath === '/privacyverklaring';

  const filteredTools = useMemo(() => {
    const cleanQuery = sanitizePlainText(searchQuery, false).slice(0, 80).toLowerCase();
    return USE_CASES.filter((tool) => {
      if (domainFilter !== 'Alle' && tool.domain !== domainFilter) return false;
      if (platformFilter !== 'Alle' && tool.platform !== platformFilter) return false;
      if (!cleanQuery) return true;
      return (
        tool.title.toLowerCase().includes(cleanQuery) ||
        tool.shortSummary.toLowerCase().includes(cleanQuery) ||
        tool.domain.toLowerCase().includes(cleanQuery) ||
        tool.hostLabel.toLowerCase().includes(cleanQuery)
      );
    });
  }, [domainFilter, platformFilter, searchQuery]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleSelectHeroCategory = (selection: HeroCategorySelection) => {
    setDomainFilter(selection.domain);
    setPlatformFilter(selection.platform);
  };

  const handleResetFilters = () => {
    setDomainFilter('Alle');
    setPlatformFilter('Alle');
    setSearchQuery('');
  };

  const handleRequestMicroApp = (suggestedTopic?: string) => {
    setMicroAppRequestSignal({
      id: Date.now(),
      topic: suggestedTopic,
    });
    const contactEl = document.getElementById('contact');
    if (contactEl && typeof contactEl.scrollIntoView === 'function') {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  const handleNavItemClick = (itemId: string) => {
    if (isTermsPage || isPrivacyPage) {
      navigateTo('/');
    }
    if (itemId === 'tools') {
      setDomainFilter('Alle');
      setPlatformFilter('Alle');
    } else if (itemId === 'zakelijk') {
      setDomainFilter('Zakelijk & ZZP');
      setPlatformFilter('Alle');
    } else if (itemId === 'maatschappelijk') {
      setDomainFilter('Maatschappelijk nut');
      setPlatformFilter('Alle');
    } else if (itemId === 'dagelijks') {
      setDomainFilter('Dagelijks leven');
      setPlatformFilter('Alle');
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: 'var(--bg-page)', color: 'var(--ink-primary)' }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[#0066FF] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Ga naar hoofdinhoud
      </a>

      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onNavItemClick={handleNavItemClick}
        onLogoClick={() => navigateTo('/')}
      />

      <main id="main-content" className="flex-1">
        {isTermsPage ? (
          <TermsPage
            onBackToHome={() => navigateTo('/')}
            onNavigatePrivacy={() => navigateTo('/privacyverklaring')}
          />
        ) : isPrivacyPage ? (
          <PrivacyPage
            onBackToHome={() => navigateTo('/')}
            onNavigateTerms={() => navigateTo('/algemene-voorwaarden')}
          />
        ) : (
          <>
            <Hero
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              matchingCount={filteredTools.length}
              totalCount={USE_CASES.length}
              activeDomain={domainFilter}
              activePlatform={platformFilter}
              onSelectCategory={handleSelectHeroCategory}
              onOpenCommandPalette={() => setCommandPaletteOpen(true)}
              onRequestMicroApp={() => handleRequestMicroApp()}
            />
            <MissionValues />
            <FaqGeoSection />
            <ContactSection requestSignal={microAppRequestSignal} />
            <UseCasesSection
              tools={filteredTools}
              domainFilter={domainFilter}
              onDomainFilterChange={setDomainFilter}
              platformFilter={platformFilter}
              onPlatformFilterChange={setPlatformFilter}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onResetFilters={handleResetFilters}
              selectedTool={selectedTool}
              onSelectTool={setSelectedTool}
              onRequestMicroApp={handleRequestMicroApp}
            />
          </>
        )}
      </main>

      <Footer
        onOpenLegalModal={(modal) => setActiveLegalModal(modal)}
        onOpenCookieSettings={() => setCookieBannerOpen(true)}
        onNavigateTerms={() => navigateTo('/algemene-voorwaarden')}
        onNavigatePrivacy={() => navigateTo('/privacyverklaring')}
        onNavigateHomeHref={(href) => {
          if (isTermsPage || isPrivacyPage) {
            navigateTo('/', href);
          }
        }}
      />

      <CookieBanner
        isOpen={cookieBannerOpen}
        onClose={() => setCookieBannerOpen(false)}
        onOpenCookiePolicy={() => setActiveLegalModal('cookies')}
      />

      <LegalModals
        activeModal={activeLegalModal}
        onClose={() => setActiveLegalModal(null)}
        onOpenCookieSettings={() => setCookieBannerOpen(true)}
        onNavigatePrivacy={() => navigateTo('/privacyverklaring')}
      />

      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onSelectTool={(tool) => setSelectedTool(tool)}
        onSelectDomainFilter={(domain) => {
          setDomainFilter(domain);
          setPlatformFilter('Alle');
        }}
        onOpenCookieSettings={() => setCookieBannerOpen(true)}
        onOpenPrivacyModal={() => setActiveLegalModal('privacy')}
      />
    </div>
  );
};

export default App;
