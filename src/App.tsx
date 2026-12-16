import React, { useEffect, useState } from 'react';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { CookieBanner } from './components/CookieBanner';
import { CoreSimulator } from './components/CoreSimulator';
import { FaqGeoSection } from './components/FaqGeoSection';
import { Footer } from './components/Footer';
import { Header, type ThemeMode } from './components/Header';
import { Hero } from './components/Hero';
import { LegalModals, type LegalModalType } from './components/LegalModals';
import { MissionValues } from './components/MissionValues';
import { UseCasesSection } from './components/UseCasesSection';
import { SITE_CONFIG } from './config/site';
import { initAnalyticsIfConsented } from './lib/analytics';
import { hasExplicitConsentChoice } from './lib/consent';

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

export const App: React.FC = () => {
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [activeScenarioId, setActiveScenarioId] = useState<string>('regelzaken-na-overlijden');
  const [cookieBannerOpen, setCookieBannerOpen] = useState<boolean>(
    () => !hasExplicitConsentChoice(),
  );
  const [activeLegalModal, setActiveLegalModal] = useState<LegalModalType>(null);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);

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
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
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
      />

      <main id="main-content" className="flex-1">
        <Hero onOpenSimulatorScenario={setActiveScenarioId} />
        <CoreSimulator
          activeScenarioId={activeScenarioId}
          onScenarioChange={setActiveScenarioId}
        />
        <UseCasesSection onTestInSimulator={setActiveScenarioId} />
        <MissionValues />
        <FaqGeoSection />
        <ContactSection />
      </main>

      <Footer
        onOpenLegalModal={(modal) => setActiveLegalModal(modal)}
        onOpenCookieSettings={() => setCookieBannerOpen(true)}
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
      />

      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onSelectScenario={setActiveScenarioId}
        onOpenCookieSettings={() => setCookieBannerOpen(true)}
        onOpenPrivacyModal={() => setActiveLegalModal('privacy')}
      />
    </div>
  );
};

export default App;
