import React, { useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { CookieBanner } from './components/CookieBanner';
import { CoreSimulator } from './components/CoreSimulator';
import { FaqGeoSection } from './components/FaqGeoSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LegalModals, type LegalModalType } from './components/LegalModals';
import { MissionValues } from './components/MissionValues';
import { UseCasesSection } from './components/UseCasesSection';
import { initAnalyticsIfConsented } from './lib/analytics';
import { hasExplicitConsentChoice } from './lib/consent';

export const App: React.FC = () => {
  const [activeScenarioId, setActiveScenarioId] = useState<string>('regelzaken-na-overlijden');
  const [cookieBannerOpen, setCookieBannerOpen] = useState<boolean>(
    () => !hasExplicitConsentChoice(),
  );
  const [activeLegalModal, setActiveLegalModal] = useState<LegalModalType>(null);

  useEffect(() => {
    initAnalyticsIfConsented();
  }, []);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--bg-page)', color: 'var(--ink-primary)' }}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[#0066FF] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Ga naar hoofdinhoud
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <Hero />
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
    </div>
  );
};

export default App;
