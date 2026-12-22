import '@testing-library/jest-dom/vitest';
import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { SITE_CONFIG } from '../config/site';
import { isSafeHttpsUrl } from '../lib/validation';

describe('Qrispon Tool-Hub Website', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState({}, '', '/');
    window.scrollTo = () => {};
    document.documentElement.removeAttribute('data-theme');
    document.querySelectorAll('script[data-qrispon-ga4="true"]').forEach((el) => el.remove());
  });

  it('does not render any Kern-Simulator and enforces isSafeHttpsUrl security', () => {
    render(<App />);

    expect(screen.queryByText(/kern-simulator/i)).not.toBeInTheDocument();

    expect(isSafeHttpsUrl('https://nabestaanden.nl')).toBe(true);
    expect(isSafeHttpsUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeHttpsUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
    expect(isSafeHttpsUrl('http://nabestaanden.nl')).toBe(false);
    expect(isSafeHttpsUrl('not-a-url')).toBe(false);
  });

  it('toggles Light and Dark theme and persists to localStorage', async () => {
    const user = userEvent.setup();
    render(<App />);

    const toggleButton = screen.getByRole('button', { name: /schakel naar donker thema/i });
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');

    await user.click(toggleButton);

    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(window.localStorage.getItem(SITE_CONFIG.storageKeys.theme)).toBe('dark');
    expect(screen.getByRole('button', { name: /schakel naar licht thema/i })).toBeInTheDocument();
  });

  it('enforces default-denied cookie consent, equal buttons, and re-open from footer', async () => {
    const user = userEvent.setup();
    render(<App />);

    const banner = screen.getByRole('dialog', { name: /cookieverklaring & privacyvoorkeuren/i });
    expect(banner).toBeInTheDocument();
    expect(banner).toHaveAttribute('aria-modal', 'true');

    await user.click(within(banner).getByRole('button', { name: /voorkeuren aanpassen/i }));
    const analyticsCheckbox = within(banner).getByLabelText(/privacyvriendelijke statistieken/i);
    expect(analyticsCheckbox).not.toBeChecked();

    await user.click(within(banner).getByRole('button', { name: /verberg voorkeuren/i }));
    const onlyNecessaryBtn = within(banner).getByRole('button', { name: /alleen noodzakelijk/i });
    const acceptAllBtn = within(banner).getByRole('button', { name: /alles accepteren/i });
    expect(onlyNecessaryBtn).toBeInTheDocument();
    expect(acceptAllBtn).toBeInTheDocument();

    await user.click(onlyNecessaryBtn);
    expect(screen.queryByRole('dialog', { name: /cookieverklaring & privacyvoorkeuren/i })).not.toBeInTheDocument();
    const stored = JSON.parse(window.localStorage.getItem(SITE_CONFIG.storageKeys.consent) ?? '{}');
    expect(stored.analytics).toBe(false);
    expect(document.querySelector('script[data-qrispon-ga4="true"]')).toBeNull();

    await user.click(screen.getByRole('button', { name: /cookie-instellingen aanpassen/i }));
    const reopened = screen.getByRole('dialog', { name: /cookieverklaring & privacyvoorkeuren/i });
    await user.click(within(reopened).getByRole('button', { name: /alles accepteren/i }));

    const storedAfterAccept = JSON.parse(
      window.localStorage.getItem(SITE_CONFIG.storageKeys.consent) ?? '{}',
    );
    expect(storedAfterAccept.analytics).toBe(true);
  });

  it('filters tools in real time via Hero master search & category cards and renders XSS safely', async () => {
    const user = userEvent.setup();
    render(<App />);

    const heroSearch = screen.getByLabelText(/zoek een qrispon-tool/i);
    const toolsSection = screen.getByRole('region', {
      name: /losse, doelgerichte tools op hun eigen website/i,
    });

    // Click Hero category card "Zakelijk & ZZP" (Woninginspectie, GACS & net)
    const categoryGroup = screen.getByRole('group', { name: /snelle toolcategorieën/i });
    await user.click(within(categoryGroup).getByRole('button', { name: /zakelijk & zzp/i }));
    expect(within(toolsSection).getByText('Netcongestie Hulp')).toBeInTheDocument();
    expect(within(toolsSection).getByText('SchouwDossier.nl (Woninginspectie)')).toBeInTheDocument();
    expect(within(toolsSection).getByText('GACS Inventarisatie Tool')).toBeInTheDocument();
    expect(within(toolsSection).queryByText('Nabestaanden App')).not.toBeInTheDocument();

    // Click Hero category card "Dagelijks leven" (BatterijCheck, EV & auto)
    await user.click(within(categoryGroup).getByRole('button', { name: /dagelijks leven/i }));
    expect(within(toolsSection).getByText('BatterijCheck NL')).toBeInTheDocument();
    expect(within(toolsSection).getByText('2dehands Auto Koopadvies')).toBeInTheDocument();
    expect(within(toolsSection).getByText('EVLaadcheck')).toBeInTheDocument();
    expect(within(toolsSection).queryByText('Nabestaanden App')).not.toBeInTheDocument();

    // Click Hero category card "Maatschappelijk nut" (GPK Navigatie & Nabestaanden)
    await user.click(within(categoryGroup).getByRole('button', { name: /maatschappelijk nut/i }));
    expect(within(toolsSection).getByText('GPK Navigatie')).toBeInTheDocument();
    expect(within(toolsSection).getByText('Nabestaanden App')).toBeInTheDocument();

    // Reset via "Alle tools" category card and search for Nabestaanden
    await user.click(within(categoryGroup).getByRole('button', { name: /alle tools/i }));
    await user.type(heroSearch, 'Nabestaanden');
    expect(screen.getByText(/1 van 8 dummy-voorbeelden gevonden/i)).toBeInTheDocument();
    expect(within(toolsSection).getByText('Nabestaanden App')).toBeInTheDocument();

    // Open tool detail modal and verify separate domain badge
    await user.click(within(toolsSection).getByRole('button', { name: /bekijk tool & adres/i }));
    const dialog = screen.getByRole('dialog', { name: 'Nabestaanden App' });
    expect(within(dialog).getByText('nabestaanden.nl')).toBeInTheDocument();
    await user.click(within(dialog).getByRole('button', { name: /sluit detailvenster/i }));

    // XSS payload in Hero search renders safely with 0 injected DOM nodes
    const xssPayload = '<script>alert(1)</script><img src=x onerror=alert(1)>';
    await user.clear(heroSearch);
    await user.type(heroSearch, xssPayload);
    expect(document.querySelector('script')).toBeNull();
    expect(document.querySelector('img[src="x"]')).toBeNull();
    expect(screen.getByText(/0 van 8 dummy-voorbeelden gevonden/i)).toBeInTheDocument();
  });

  it('validates Contact form and generates local copyable summary & mailto draft', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /maak samenvatting & e-mailconcept/i }));
    expect(screen.getByText(/vul een naam in van minimaal 2 tekens/i)).toBeInTheDocument();

    await user.type(screen.getByLabelText(/naam \*/i), 'Sanne de Vries');
    await user.type(
      screen.getByLabelText(/beschrijving of idee \*/i),
      'Een rustige app om vrijwilligersdiensten in het buurthuis te verdelen.',
    );
    await user.click(screen.getByRole('checkbox', { name: /ik begrijp dat dit formulier lokaal/i }));
    await user.click(screen.getByRole('button', { name: /maak samenvatting & e-mailconcept/i }));

    const summaryRegion = screen.getByRole('region', { name: /gegenereerde samenvatting/i });
    expect(summaryRegion).toHaveTextContent('Sanne de Vries');
    expect(summaryRegion).toHaveTextContent(/gewenst domein/i);
    const mailtoLink = within(summaryRegion).getByRole('link', { name: /open in e-mailprogramma/i });
    expect(mailtoLink.getAttribute('href')).toMatch(/^mailto:contact@qrispon\.nl\?subject=/);

    const gmailLink = within(summaryRegion).getByRole('link', { name: /open in gmail/i });
    expect(gmailLink.getAttribute('href')).toMatch(
      /^https:\/\/mail\.google\.com\/mail\/\?view=cm&fs=1&to=contact%40qrispon\.nl/,
    );
    expect(gmailLink).toHaveAttribute('target', '_blank');
    expect(gmailLink).toHaveAttribute('rel', 'noopener noreferrer');

    const outlookLink = within(summaryRegion).getByRole('link', { name: /open in outlook web/i });
    expect(outlookLink.getAttribute('href')).toMatch(
      /^https:\/\/outlook\.live\.com\/mail\/0\/deeplink\/compose\?to=contact%40qrispon\.nl/,
    );
    expect(outlookLink).toHaveAttribute('target', '_blank');
    expect(outlookLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('clearly labels dummy examples and supports requesting a new micro-app', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByText(/let op: dit zijn dummy-voorbeelden\./i)).toBeInTheDocument();
    expect(screen.getAllByText(/dummy-voorbeeld/i).length).toBeGreaterThanOrEqual(8);
    expect(screen.getByRole('heading', { name: /mist u een micro-app\?/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /micro-app aanvragen/i }));
    const categorySelect = screen.getByLabelText(/onderwerp \*/i) as HTMLSelectElement;
    expect(categorySelect.value).toBe('Idee voor een micro-app');
    expect(screen.getByLabelText(/gewenst domein/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/gewenst platform/i)).toBeInTheDocument();
  });

  it('opens and closes Legal modals and verifies Studio Bento Grid', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /taak per website — geen alles-in-één doolhof/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/0 trackers actief/i)).toBeInTheDocument();
    expect(screen.queryByText(/offline-first pwa/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/100% lokaal op apparaat/i)).not.toBeInTheDocument();

    // Verify FAQ mentions both particulieren and zakelijke gebruikers
    await user.click(screen.getByRole('button', { name: /voor wie zijn de tools van qrispon bedoeld/i }));
    expect(screen.getAllByText(/zowel particulieren/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/zakelijke gebruikers/i).length).toBeGreaterThanOrEqual(1);

    await user.click(screen.getByRole('link', { name: /privacyverklaring \(avg\)/i }));
    expect(window.location.pathname).toBe('/privacyverklaring');
    expect(
      screen.getByRole('heading', { name: /privacyverklaring — qrispon/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/autoriteit persoonsgegevens/i)).toBeInTheDocument();
    await user.click(screen.getByRole('link', { name: /terug naar qrispon overzicht/i }));
    expect(window.location.pathname).toBe('/');

    await user.click(screen.getByRole('button', { name: /toegankelijkheidsverklaring/i }));
    expect(screen.getByRole('dialog', { name: /toegankelijkheidsverklaring/i })).toBeInTheDocument();
    await user.click(
      within(screen.getByRole('dialog', { name: /toegankelijkheidsverklaring/i })).getByRole(
        'button',
        { name: /sluit venster/i },
      ),
    );

    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getAllByText(/42253807/).length).toBeGreaterThanOrEqual(1);

    await user.click(screen.getByRole('button', { name: /colofon & bedrijfsgegevens/i }));
    const colofonDialog = screen.getByRole('dialog', { name: /colofon & bedrijfsgegevens/i });
    expect(within(colofonDialog).getAllByText(/42253807/).length).toBeGreaterThanOrEqual(1);
    expect(within(colofonDialog).getAllByText(/qrispon/i).length).toBeGreaterThanOrEqual(1);
  });

  it('opens CommandPalette via Ctrl+K or header button, filters safely, and closes on Escape', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /open snelle navigatie/i }));
    const palette = screen.getByRole('dialog', { name: /snelle navigatie en opdrachten/i });
    expect(palette).toBeInTheDocument();

    const searchInput = within(palette).getByLabelText(/zoek tool, categorie of instelling/i);
    const xssQuery = '<img src=x onerror=alert(1)>';
    await user.type(searchInput, xssQuery);
    expect(document.querySelector('img[src="x"]')).toBeNull();
    expect(
      within(palette).getByText((content) => content.includes(xssQuery)),
    ).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(
      screen.queryByRole('dialog', { name: /snelle navigatie en opdrachten/i }),
    ).not.toBeInTheDocument();

    await user.keyboard('{Control>}k{/Control}');
    expect(
      screen.getByRole('dialog', { name: /snelle navigatie en opdrachten/i }),
    ).toBeInTheDocument();
  });

  it('navigates to /algemene-voorwaarden from footer, shows liability exclusions, and returns home', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('link', { name: /algemene voorwaarden/i }));
    expect(window.location.pathname).toBe('/algemene-voorwaarden');
    expect(
      screen.getByRole('heading', { name: /algemene voorwaarden — qrispon/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /artikel 5 — uitsluiting en beperking van aansprakelijkheid/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/zakelijk & zzp \(b2b\)/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/consumenten \(b2c\)/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/versie 1\.1/i)).toBeInTheDocument();
    expect(screen.getByText(/gratis basisdeel zonder tegenprestatie/i)).toBeInTheDocument();
    expect(screen.getByText(/art\. 7:50af lid 4 bw/i)).toBeInTheDocument();
    expect(screen.getByText(/€ 500,-/i)).toBeInTheDocument();
    expect(screen.getByText(/richtlijn \(eu\) 2024\/2853/i)).toBeInTheDocument();
    expect(screen.getByText(/ingebrekestelling & verzuim/i)).toBeInTheDocument();
    expect(screen.getByText(/nietigheid & conversie/i)).toBeInTheDocument();
    expect(screen.getByText(/wet van dam/i)).toBeInTheDocument();
    expect(screen.getByText(/art\. 7:50ak bw/i)).toBeInTheDocument();
    expect(screen.getAllByText(/verwerkersovereenkomst/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/30 dagen/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/24 maanden/i)).toBeInTheDocument();
    expect(screen.getAllByText(/42253807/).length).toBeGreaterThanOrEqual(1);

    await user.click(screen.getByRole('link', { name: /terug naar qrispon overzicht/i }));
    expect(window.location.pathname).toBe('/');

    await user.click(screen.getByRole('link', { name: /algemene voorwaarden/i }));
    expect(window.location.pathname).toBe('/algemene-voorwaarden');
    const logoLink = screen.getByRole('link', { name: /qrispon startpagina/i });
    expect(logoLink).toHaveAttribute('href', '/');
    await user.click(logoLink);
    expect(window.location.pathname).toBe('/');
  });

  it('keeps header navigation collapsed in a right-aligned dropdown menu and closes on Escape or link click', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.queryByRole('navigation', { name: /hoofdnavigatie/i })).not.toBeInTheDocument();

    const menuButton = screen.getByRole('button', { name: /open menu/i });
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');

    await user.click(menuButton);

    const nav = screen.getByRole('navigation', { name: /hoofdnavigatie/i });
    expect(nav).toHaveAttribute('id', 'header-dropdown-menu');
    expect(nav.style.backgroundColor).toBe('rgb(255, 255, 255)');
    expect(screen.getByRole('button', { name: /sluit menu/i })).toHaveAttribute('aria-expanded', 'true');

    const firstItem = SITE_CONFIG.navItems[0];
    expect(within(nav).getByRole('link', { name: firstItem.label })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('navigation', { name: /hoofdnavigatie/i })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /open menu/i }));
    const reopenedNav = screen.getByRole('navigation', { name: /hoofdnavigatie/i });
    await user.click(within(reopenedNav).getByRole('link', { name: firstItem.label }));
    expect(screen.queryByRole('navigation', { name: /hoofdnavigatie/i })).not.toBeInTheDocument();
  });

  it('places the tools section at the bottom of main above the footer', () => {
    render(<App />);

    const contactSection = document.getElementById('contact');
    const toolsSection = screen.getByRole('region', {
      name: /losse, doelgerichte tools op hun eigen website/i,
    });
    const footer = screen.getByRole('contentinfo');

    expect(contactSection).not.toBeNull();
    expect(
      contactSection!.compareDocumentPosition(toolsSection) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      toolsSection.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it('shows inline fallback notice when mailto does not open an app, and hides it if window blurs', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText(/naam \*/i), 'Sanne de Vries');
    await user.type(
      screen.getByLabelText(/beschrijving of idee \*/i),
      'Een rustige app om vrijwilligersdiensten in het buurthuis te verdelen.',
    );
    await user.click(screen.getByRole('checkbox', { name: /ik begrijp dat dit formulier lokaal/i }));
    await user.click(screen.getByRole('button', { name: /maak samenvatting & e-mailconcept/i }));

    const summaryRegion = screen.getByRole('region', { name: /gegenereerde samenvatting/i });
    const mailtoLink = within(summaryRegion).getByRole('link', { name: /open in e-mailprogramma/i });
    // Prevent jsdom navigation warning on mailto: while letting React onClick run
    mailtoLink.addEventListener('click', (e) => e.preventDefault());

    // Case 1: Window stays focused -> fallback notice appears after ~850ms
    await user.click(mailtoLink);
    await waitFor(
      () => {
        expect(
          within(summaryRegion).getByText(/uw apparaat opende geen standaard e-mailprogramma\./i),
        ).toBeInTheDocument();
      },
      { timeout: 2000 },
    );
    expect(
      within(summaryRegion).getByRole('button', { name: /kopieer e-mailadres/i }),
    ).toBeInTheDocument();

    // Case 2: Re-submit to reset state, click mailto, and fire window blur -> fallback notice stays hidden
    await user.click(screen.getByRole('button', { name: /maak samenvatting & e-mailconcept/i }));
    expect(
      within(summaryRegion).queryByText(/uw apparaat opende geen standaard e-mailprogramma\./i),
    ).not.toBeInTheDocument();

    const refreshedMailtoLink = within(summaryRegion).getByRole('link', {
      name: /open in e-mailprogramma/i,
    });
    await user.click(refreshedMailtoLink);
    window.dispatchEvent(new Event('blur'));

    await new Promise((resolve) => setTimeout(resolve, 1000));
    expect(
      within(summaryRegion).queryByText(/uw apparaat opende geen standaard e-mailprogramma\./i),
    ).not.toBeInTheDocument();
  }, 10_000);
});
