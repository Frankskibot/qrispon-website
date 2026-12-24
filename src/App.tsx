import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection, type MicroAppRequestSignal } from './components/ContactSection';
import { FaqGeoSection } from './components/FaqGeoSection';
import { Footer } from './components/Footer';
import { Header, type ThemeMode } from './components/Header';
import { Hero, type HeroCategorySelection } from './components/Hero';
import { LegalModals, type LegalModalType } from './components/LegalModals';
import { MissionValues } from './components/MissionValues';
import { PrivacyPage } from './components/PrivacyPage';
import { TermsPage } from './components/TermsPage';
import { UseCasesSection } from './components/UseCasesSection';
import { WhatWeDoSection } from './components/WhatWeDoSection';
import { SITE_CONFIG } from './config/site';
import {
  USE_CASES,
  type QrisponTool,
  type UseCaseDomain,
  type UseCasePlatform,
} from './data/useCases';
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

interface RouteSeoMeta {
  routePath: '/' | '/algemene-voorwaarden' | '/privacyverklaring';
  title: string;
  description: string;
}

function getRouteSeoMeta(normalizedPath: string): RouteSeoMeta {
  if (normalizedPath === '/algemene-voorwaarden') {
    return {
      routePath: '/algemene-voorwaarden',
      title: 'Algemene Voorwaarden — Qrispon',
      description:
        'Algemene voorwaarden van Qrispon (KvK 42253807, BTW-id NL005618957B22) voor zakelijke jaarcontracten, B2B2C-partners en particuliere tools op eigen domeinen.',
    };
  }
  if (normalizedPath === '/privacyverklaring') {
    return {
      routePath: '/privacyverklaring',
      title: 'Privacyverklaring (AVG & SOC 2) — Qrispon',
      description:
        'Privacyverklaring van Qrispon (KvK 42253807): 100% cookieloos, 0-storage EU-telemetrie in Ierland (eu-west-1), dataminimalisatie en directe AVG-rechten.',
    };
  }
  return {
    routePath: '/',
    title: 'Qrispon — Privacy-by-Design Product Studio & Tool-Hub',
    description:
      'Qrispon ontwikkelt lichte, EU-conforme webapps en zakelijke platforms op eigen domeinen. 100% cookieloos, Privacy by Design en direct inzetbaar voor bedrijven, partners en particulieren.',
  };
}

function upsertMetaTag(
  attributeName: 'name' | 'property',
  attributeValue: string,
  content: string,
): void {
  if (typeof document === 'undefined' || !document.head) return;
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attributeName}="${attributeValue}"]`,
  );
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attributeName, attributeValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLinkTag(
  rel: string,
  href: string,
  hreflang?: string,
): void {
  if (typeof document === 'undefined' || !document.head) return;
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) {
      el.setAttribute('hreflang', hreflang);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export const App: React.FC = () => {
  const [pathname, setPathname] = useState<string>(readInitialPathname);
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [searchQuery, setSearchQuery] = useState<string>(readInitialSearchQuery);
  const [domainFilter, setDomainFilter] = useState<'Alle' | UseCaseDomain>('Alle');
  const [platformFilter, setPlatformFilter] = useState<'Alle' | UseCasePlatform>('Alle');
  const [selectedTool, setSelectedTool] = useState<QrisponTool | null>(null);
  const [activeLegalModal, setActiveLegalModal] = useState<LegalModalType>(null);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);
  const [microAppRequestSignal, setMicroAppRequestSignal] =
    useState<MicroAppRequestSignal | null>(null);
  const pendingHashRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', theme);
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute('content', theme === 'dark' ? '#07111F' : '#F8FAFC');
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
      if (hash) {
        pendingHashRef.current = hash;
      } else {
        pendingHashRef.current = null;
      }
      setPathname(nextPath);
      if (!hash && typeof window.scrollTo === 'function') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const normalizedPath = pathname.replace(/\/+$/, '');
  const isTermsPage = normalizedPath === '/algemene-voorwaarden';
  const isPrivacyPage = normalizedPath === '/privacyverklaring';

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const seo = getRouteSeoMeta(normalizedPath);
    const hostname =
      typeof window !== 'undefined' ? window.location.hostname.toLowerCase() : '';
    const selfOrigin =
      hostname === 'www.qrispon.com' || hostname === 'qrispon.com'
        ? SITE_CONFIG.domains.com
        : SITE_CONFIG.domains.nl;
    const canonicalUrl = `${selfOrigin}${seo.routePath}`;
    const nlUrl = `${SITE_CONFIG.domains.nl}${seo.routePath}`;
    const comUrl = `${SITE_CONFIG.domains.com}${seo.routePath}`;

    document.title = seo.title;
    upsertMetaTag('name', 'description', seo.description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:title', seo.title);
    upsertMetaTag('property', 'og:description', seo.description);
    upsertMetaTag('name', 'twitter:title', seo.title);
    upsertMetaTag('name', 'twitter:description', seo.description);
    upsertLinkTag('canonical', canonicalUrl);
    upsertLinkTag('alternate', nlUrl, 'nl-NL');
    upsertLinkTag('alternate', comUrl, 'x-default');
  }, [normalizedPath]);

  useEffect(() => {
    if (isTermsPage || isPrivacyPage || !pendingHashRef.current) return;
    const targetId = pendingHashRef.current.replace(/^#/, '');
    pendingHashRef.current = null;
    if (!targetId) return;
    const target = document.getElementById(targetId);
    if (target && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [isTermsPage, isPrivacyPage, pathname]);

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

  const liveCount = useMemo(
    () => USE_CASES.filter((tool) => tool.isLive).length,
    [],
  );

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

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRequestB2BPilot = (suggestedTopic?: string) => {
    setMicroAppRequestSignal({
      id: Date.now(),
      track: 'Zakelijk & B2B2C-partner',
      topic: suggestedTopic,
    });
    scrollToSection('contact');
  };

  const handleRequestMicroApp = (suggestedTopic?: string) => {
    setMicroAppRequestSignal({
      id: Date.now(),
      track: 'Tool-idee of vraag',
      topic: suggestedTopic,
    });
    scrollToSection('contact');
  };

  const handleNavItemClick = (itemId: string, href: string) => {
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

    if (isTermsPage || isPrivacyPage) {
      navigateTo('/', href);
      return;
    }

    const targetId = href.replace(/^#/, '');
    if (targetId) {
      scrollToSection(targetId);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: 'var(--bg-page)', color: 'var(--ink-primary)' }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[#0052CC] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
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
              liveCount={liveCount}
              activeDomain={domainFilter}
              activePlatform={platformFilter}
              onSelectCategory={handleSelectHeroCategory}
              onOpenCommandPalette={() => setCommandPaletteOpen(true)}
              onRequestB2BPilot={() => handleRequestB2BPilot()}
              onExploreTools={() => scrollToSection('tools')}
            />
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
              onRequestB2BPilot={handleRequestB2BPilot}
              onRequestMicroApp={handleRequestMicroApp}
            />
            <WhatWeDoSection onRequestB2BPilot={handleRequestB2BPilot} />
            <MissionValues />
            <FaqGeoSection />
            <ContactSection requestSignal={microAppRequestSignal} />
          </>
        )}
      </main>

      <Footer
        onOpenLegalModal={(modal) => setActiveLegalModal(modal)}
        onNavigateTerms={() => navigateTo('/algemene-voorwaarden')}
        onNavigatePrivacy={() => navigateTo('/privacyverklaring')}
        onNavigateHomeHref={(href) => {
          if (isTermsPage || isPrivacyPage) {
            navigateTo('/', href);
          } else {
            const targetId = href.replace(/^#/, '');
            if (targetId) scrollToSection(targetId);
          }
        }}
      />

      <LegalModals
        activeModal={activeLegalModal}
        onClose={() => setActiveLegalModal(null)}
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
        onOpenPrivacyModal={() => setActiveLegalModal('privacy')}
      />
    </div>
  );
};

export default App;
