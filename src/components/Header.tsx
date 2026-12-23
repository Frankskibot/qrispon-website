import React, { useEffect, useRef, useState } from 'react';
import { Download, Menu, Moon, Search, Share, Sun, Wifi, WifiOff, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { QrisponLogo } from './QrisponLogo';

export type ThemeMode = 'light' | 'dark';

export interface HeaderProps {
  theme?: ThemeMode;
  onToggleTheme?: () => void;
  onOpenCommandPalette?: () => void;
  onNavItemClick?: (itemId: string, href: string) => void;
  onLogoClick?: () => void;
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

const THEME_STORAGE_KEY = SITE_CONFIG.storageKeys.theme;

function readInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return 'light';
}

function applyThemeToDocument(theme: ThemeMode): void {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-theme', theme);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', theme === 'dark' ? '#07111F' : '#F8FAFC');
  }
}

function detectIosSafari(): boolean {
  if (typeof navigator === 'undefined' || typeof window === 'undefined') return false;
  const ua = navigator.userAgent;
  const isIos = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isStandalone =
    window.matchMedia?.('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true;
  return isIos && !isStandalone;
}

const NAV_LINKS = SITE_CONFIG.navItems;

export const Header: React.FC<HeaderProps> = ({
  theme: controlledTheme,
  onToggleTheme,
  onOpenCommandPalette,
  onNavItemClick,
  onLogoClick,
}) => {
  const [internalTheme, setInternalTheme] = useState<ThemeMode>(readInitialTheme);
  const theme = controlledTheme ?? internalTheme;
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isIosInstallable, setIsIosInstallable] = useState<boolean>(false);
  const [showIosModal, setShowIosModal] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    applyThemeToDocument(theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    setIsIosInstallable(detectIosSafari());

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    const handleAppInstalled = () => {
      setInstallPrompt(null);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  useEffect(() => {
    if (!showIosModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowIosModal(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showIosModal]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onPointerDown = (e: PointerEvent | MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen]);

  const toggleTheme = () => {
    if (onToggleTheme) {
      onToggleTheme();
      return;
    }
    setInternalTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleInstallClick = async () => {
    if (installPrompt) {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setInstallPrompt(null);
      }
      return;
    }
    if (isIosInstallable) {
      setShowIosModal(true);
    }
  };

  const hasInstallCta = Boolean(installPrompt || isIosInstallable);

  return (
    <>
      <header
        className="no-print sticky top-0 z-40 border-b backdrop-blur-md pt-[env(safe-area-inset-top)]"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--bg-page) 90%, transparent)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex min-h-[68px] items-center justify-between gap-3">
            <a
              href="/"
              onClick={(e) => {
                if (onLogoClick) {
                  e.preventDefault();
                  setMenuOpen(false);
                  onLogoClick();
                }
              }}
              aria-label="Qrispon startpagina"
              className="inline-flex min-h-[44px] items-center rounded-lg pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cobalt)]"
            >
              <QrisponLogo size="md" />
            </a>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {onOpenCommandPalette && (
                <button
                  type="button"
                  onClick={onOpenCommandPalette}
                  aria-label="Open snelle navigatie (Ctrl+K)"
                  className={`${
                    hasInstallCta ? 'hidden sm:inline-flex' : 'inline-flex'
                  } min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-xl border px-2.5 sm:px-3 py-2 text-xs font-medium transition-colors hover:border-[var(--accent-cobalt)]`}
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  <Search className="w-3.5 h-3.5" style={{ color: 'var(--accent-teal)' }} aria-hidden="true" />
                  <span className="hidden md:inline">Zoek</span>
                  <kbd
                    className="hidden sm:inline rounded border px-1.5 py-0.5 font-mono text-[11px] font-semibold"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    ⌘K
                  </kbd>
                </button>
              )}

              <span
                role="status"
                aria-live="polite"
                className="hidden sm:inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold"
                style={
                  isOnline
                    ? {
                        backgroundColor: 'var(--accent-emerald-soft)',
                        borderColor: 'var(--accent-emerald-border)',
                        color: 'var(--accent-emerald)',
                      }
                    : {
                        backgroundColor: 'var(--accent-amber-soft)',
                        borderColor: 'var(--accent-amber)',
                        color: 'var(--accent-amber)',
                      }
                }
              >
                {isOnline ? (
                  <>
                    <Wifi className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Online</span>
                  </>
                ) : (
                  <>
                    <WifiOff className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Offline</span>
                  </>
                )}
              </span>

              {hasInstallCta && (
                <button
                  type="button"
                  onClick={handleInstallClick}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#0052CC] px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#003D99] transition-colors"
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Installeer</span>
                  <span className="hidden sm:inline">app</span>
                </button>
              )}

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Schakel naar licht thema' : 'Schakel naar donker thema'}
                aria-pressed={theme === 'dark'}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border transition-colors hover:border-[var(--accent-cobalt)]"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4" style={{ color: 'var(--accent-teal)' }} aria-hidden="true" />
                ) : (
                  <Moon className="w-4 h-4" style={{ color: 'var(--accent-cobalt)' }} aria-hidden="true" />
                )}
              </button>

              <div ref={menuRef} className="relative">
                <button
                  ref={menuButtonRef}
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-expanded={menuOpen}
                  aria-controls="header-dropdown-menu"
                  aria-label={menuOpen ? 'Sluit menu' : 'Open menu'}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-xl border px-3 py-2 transition-colors hover:border-[var(--accent-cobalt)]"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--ink-primary)',
                  }}
                >
                  {menuOpen ? (
                    <X className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Menu className="w-5 h-5" aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline text-sm font-semibold">Menu</span>
                </button>

                {menuOpen && (
                  <nav
                    id="header-dropdown-menu"
                    aria-label="Hoofdnavigatie"
                    className="absolute right-0 top-full z-50 mt-2 w-72 sm:w-80 rounded-2xl border p-2 opacity-100 shadow-2xl"
                    style={{
                      backgroundColor: theme === 'dark' ? '#11233B' : '#FFFFFF',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <p
                      className="px-3 pt-1.5 pb-1 text-[11px] font-semibold uppercase tracking-wider"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      Navigatie
                    </p>
                    <div className="space-y-1">
                      {NAV_LINKS.map((link) => (
                        <a
                          key={link.href + link.id}
                          href={link.href}
                          onClick={(e) => {
                            if (onNavItemClick) {
                              e.preventDefault();
                              onNavItemClick(link.id, link.href);
                            }
                            setMenuOpen(false);
                          }}
                          className="flex min-h-[44px] items-center rounded-xl px-3 py-2 text-sm font-medium transition-colors hover:bg-[var(--accent-cobalt-soft)]"
                          style={{ color: 'var(--ink-primary)' }}
                        >
                          {link.label}
                        </a>
                      ))}
                      {onOpenCommandPalette && (
                        <button
                          type="button"
                          onClick={() => {
                            setMenuOpen(false);
                            onOpenCommandPalette();
                          }}
                          className="sm:hidden flex min-h-[44px] w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-left transition-colors hover:bg-[var(--accent-cobalt-soft)]"
                          style={{ color: 'var(--accent-cobalt)' }}
                        >
                          <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Snelle navigatie &amp; zoeken</span>
                        </button>
                      )}
                    </div>
                    <div
                      className="mt-2 border-t pt-2 px-3 pb-1 flex items-center gap-2 text-xs font-semibold sm:hidden"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    >
                      {isOnline ? (
                        <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--accent-emerald)' }}>
                          <Wifi className="w-3.5 h-3.5" aria-hidden="true" /> Verbonden (online)
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--accent-amber)' }}>
                          <WifiOff className="w-3.5 h-3.5" aria-hidden="true" /> Offline modus actief
                        </span>
                      )}
                    </div>
                  </nav>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {showIosModal && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/55"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowIosModal(false);
          }}
        >
          <div
            className="w-full max-w-md rounded-2xl border p-5 shadow-xl space-y-4"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex items-start justify-between gap-3">
              <h2
                id="ios-install-title"
                className="font-display text-lg font-bold"
                style={{ color: 'var(--ink-primary)' }}
              >
                Zet Qrispon op je beginscherm
              </h2>
              <button
                type="button"
                onClick={() => setShowIosModal(false)}
                aria-label="Sluit instructie"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <ol className="space-y-2.5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
              <li className="flex items-center gap-2">
                <Share className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-cobalt)' }} aria-hidden="true" />
                <span>1. Tik onderin Safari op het deel-icoon.</span>
              </li>
              <li>2. Kies <strong>Zet op beginscherm</strong>.</li>
              <li>3. Tik rechtsboven op <strong>Voeg toe</strong>.</li>
            </ol>
            <button
              type="button"
              onClick={() => setShowIosModal(false)}
              className="w-full min-h-[44px] rounded-xl bg-[#0052CC] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#003D99]"
            >
              Begrepen
            </button>
          </div>
        </div>
      )}
    </>
  );
};
