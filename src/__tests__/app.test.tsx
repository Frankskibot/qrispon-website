import '@testing-library/jest-dom/vitest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { SITE_CONFIG } from '../config/site';
import { initQrisponAnalytics } from '../lib/qrisponAnalytics';
import { isSafeHttpsUrl, sanitizePlainText } from '../lib/validation';

describe('Qrispon Studio & Tool-Hub Alternatief', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState({}, '', '/');
    window.scrollTo = () => {};
    document.documentElement.removeAttribute('data-theme');
  });

  it('enforces 0-storage analytics (no sessionStorage/localStorage) and strips bidi/C1 controls', () => {
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');
    const getItemSpy = vi.spyOn(Storage.prototype, 'getItem');

    initQrisponAnalytics();

    expect(window.sessionStorage.length).toBe(0);
    expect(window.localStorage.length).toBe(0);
    expect(setItemSpy).not.toHaveBeenCalled();
    expect(getItemSpy).not.toHaveBeenCalled();

    setItemSpy.mockRestore();
    getItemSpy.mockRestore();

    const dirty = 'Test\u202Eevil\u2066mark\u0085ctrl\u200E';
    expect(sanitizePlainText(dirty, false)).toBe('Testevilmarkctrl');
  });

  it('enforces isSafeHttpsUrl security, 0 GA4 scripts, no cookiebanner, and zero dummy copy', () => {
    render(<App />);

    expect(screen.queryByText(/kern-simulator/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/dummy/i)).not.toBeInTheDocument();
    expect(
      screen.queryByRole('dialog', { name: /cookieverklaring & privacyvoorkeuren/i }),
    ).not.toBeInTheDocument();
    expect(document.querySelector('script[src*="googletagmanager"]')).toBeNull();

    expect(isSafeHttpsUrl('https://opleverbewijs.nl')).toBe(true);
    expect(isSafeHttpsUrl('https://sollicitatiedossier.nl')).toBe(true);
    expect(isSafeHttpsUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeHttpsUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
    expect(isSafeHttpsUrl('http://nabestaanden.nl')).toBe(false);
    expect(isSafeHttpsUrl('not-a-url')).toBe(false);
  });

  it('renders Dual-Track Hero, Trust Strip, and interactive Studio Engine Switcher', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(
      screen.getByRole('heading', {
        name: /gerichte software zonder ruis\. voor particulier én zakelijk gebruik\./i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/ontwikkeld volgens privacy by design/i),
    ).toBeInTheDocument();

    expect(screen.getByText(/100% eu-hosting \(ierland\)/i)).toBeInTheDocument();
    expect(screen.getByText(/0 cookies · 0 ad-trackers/i)).toBeInTheDocument();

    const tablist = screen.getByRole('tablist', { name: /studio engine voorbeelden/i });
    const liveTab = within(tablist).getByRole('tab', { name: /opleverbewijs/i });
    const dossierTab = within(tablist).getByRole('tab', { name: /sollicitatiedossier/i });
    const b2bTab = within(tablist).getByRole('tab', { name: /b2b & partners/i });
    const privacyTab = within(tablist).getByRole('tab', { name: /privacy & eu-stack/i });

    expect(tablist).toHaveClass('flex-wrap');
    expect(tablist).not.toHaveClass('grid-cols-3');
    for (const tab of [liveTab, dossierTab, b2bTab, privacyTab]) {
      expect(tab).toHaveClass('flex-auto', 'whitespace-nowrap', 'min-h-[44px]');
    }

    expect(liveTab).toHaveAttribute('aria-selected', 'true');
    expect(
      screen.getByRole('heading', { name: /woninginspectie & juridisch opleverrapport/i }),
    ).toBeInTheDocument();

    await user.click(dossierTab);
    expect(dossierTab).toHaveAttribute('aria-selected', 'true');
    expect(
      screen.getByRole('heading', { name: /privacy-first sollicitatie-, uwv- & tweede spoor-dossier/i }),
    ).toBeInTheDocument();
    const heroSection = document.getElementById('hero')!;
    const dossierLink = within(heroSection).getByRole('link', { name: /open sollicitatiedossier\.nl/i });
    expect(dossierLink).toHaveAttribute('href', 'https://sollicitatiedossier.nl');
    expect(dossierLink).toHaveAttribute('target', '_blank');
    expect(dossierLink).toHaveAttribute('rel', 'noopener noreferrer');

    await user.click(b2bTab);
    expect(b2bTab).toHaveAttribute('aria-selected', 'true');
    expect(
      screen.getByRole('heading', { name: /eigen-domein platforms & 1-op-veel partnerapps/i }),
    ).toBeInTheDocument();

    await user.click(privacyTab);
    expect(privacyTab).toHaveAttribute('aria-selected', 'true');
    expect(
      screen.getByRole('heading', { name: /europese data-soevereiniteit als verkoopvoordeel/i }),
    ).toBeInTheDocument();
  });

  it('toggles Editorial Light and Instrument Dark theme and persists to localStorage', async () => {
    const user = userEvent.setup();
    render(<App />);

    const toggleButton = screen.getByRole('button', { name: /schakel naar donker thema/i });
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');

    await user.click(toggleButton);

    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(window.localStorage.getItem(SITE_CONFIG.storageKeys.theme)).toBe('dark');
    expect(screen.getByRole('button', { name: /schakel naar licht thema/i })).toBeInTheDocument();
  });

  it('places Portfolio Bento (#tools) directly after Hero and before Mission & Contact', () => {
    render(<App />);

    const heroSection = document.getElementById('hero');
    const toolsSection = screen.getByRole('region', {
      name: /live producten en inzetbare eigen-domein pilots/i,
    });
    const missionSection = document.getElementById('missie');
    const contactSection = document.getElementById('contact');

    expect(heroSection).not.toBeNull();
    expect(missionSection).not.toBeNull();
    expect(contactSection).not.toBeNull();

    expect(
      heroSection!.compareDocumentPosition(toolsSection) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      toolsSection.compareDocumentPosition(missionSection!) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      missionSection!.compareDocumentPosition(contactSection!) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it('renders Wat doen wij: Privacy by Design bij Qrispon section and triggers B2B track CTA', async () => {
    const user = userEvent.setup();
    render(<App />);

    const whatWeDoSection = screen.getByRole('region', {
      name: /privacy by design bij qrispon/i,
    });
    expect(within(whatWeDoSection).getByText(/wat is privacy by design\?/i)).toBeInTheDocument();
    expect(within(whatWeDoSection).getByText(/waarom qrispon hiervoor kiest/i)).toBeInTheDocument();
    expect(
      within(whatWeDoSection).getByText(/hogere conversie zonder frictie/i),
    ).toBeInTheDocument();
    expect(
      within(whatWeDoSection).getByText(/direct vertrouwen bij b2b- en b2c-klanten/i),
    ).toBeInTheDocument();
    expect(within(whatWeDoSection).getByText(/razendsnelle laadtijden/i)).toBeInTheDocument();
    expect(
      within(whatWeDoSection).getByText(/toekomstbestendig en risicovrij/i),
    ).toBeInTheDocument();

    await user.click(
      within(whatWeDoSection).getByRole('button', { name: /ontdek jouw eigen-domein webapp/i }),
    );
    expect((screen.getByLabelText(/onderwerp \*/i) as HTMLSelectElement).value).toBe(
      'B2B-pilot of jaarcontract',
    );
  });

  it('shows honest Live product and Pilot / Op aanvraag labels and filters via Hero cleanly', async () => {
    const user = userEvent.setup();
    render(<App />);

    const heroSearch = screen.getByLabelText(/zoek een qrispon-tool/i);
    const toolsSection = screen.getByRole('region', {
      name: /live producten en inzetbare eigen-domein pilots/i,
    });

    const platformGroup = within(toolsSection).getByRole('group', { name: /filter op platform/i });
    expect(platformGroup).toHaveClass('flex-wrap');
    expect(platformGroup).not.toHaveClass('grid-cols-3');

    expect(within(toolsSection).getAllByText('Live product').length).toBe(3);
    expect(within(toolsSection).getAllByText('Pilot / Op aanvraag').length).toBe(7);

    const categoryGroup = screen.getByRole('group', { name: /snelle toolcategorieën/i });
    await user.click(within(categoryGroup).getByRole('button', { name: /zakelijk & partners/i }));
    expect(within(toolsSection).getByText('Opleverbewijs (Woninginspectie)')).toBeInTheDocument();
    expect(within(toolsSection).getByText('GACS Inventarisatie Tool')).toBeInTheDocument();
    expect(within(toolsSection).getByText('Netcongestie Hulp')).toBeInTheDocument();
    expect(within(toolsSection).queryByText('Nabestaanden App')).not.toBeInTheDocument();

    await user.click(within(categoryGroup).getByRole('button', { name: /dagelijks leven/i }));
    expect(within(toolsSection).getByText('SPLIT // DECISION')).toBeInTheDocument();
    expect(within(toolsSection).getByText('BatterijCheck NL')).toBeInTheDocument();
    expect(within(toolsSection).getByText('EVLaadcheck')).toBeInTheDocument();
    expect(within(toolsSection).getByText('2dehands Auto Koopadvies')).toBeInTheDocument();

    await user.click(within(categoryGroup).getByRole('button', { name: /maatschappelijk nut/i }));
    expect(within(toolsSection).getByText('Sollicitatiedossier.nl')).toBeInTheDocument();
    expect(within(toolsSection).getByText('GPK Navigatie')).toBeInTheDocument();
    expect(within(toolsSection).getByText('Nabestaanden App')).toBeInTheDocument();

    const specButtons = within(toolsSection).getAllByRole('button', { name: /specificaties/i });
    await user.click(specButtons[0]);
    const liveDialog = screen.getByRole('dialog', { name: 'Sollicitatiedossier.nl' });
    expect(within(liveDialog).getByText('sollicitatiedossier.nl')).toBeInTheDocument();
    const modalLiveLink = within(liveDialog).getByRole('link', { name: /open sollicitatiedossier\.nl/i });
    expect(modalLiveLink).toHaveAttribute('href', 'https://sollicitatiedossier.nl');
    expect(modalLiveLink).toHaveAttribute('target', '_blank');
    expect(modalLiveLink).toHaveAttribute('rel', 'noopener noreferrer');
    await user.click(within(liveDialog).getByRole('button', { name: /sluit detailvenster/i }));

    await user.click(within(categoryGroup).getByRole('button', { name: /alle oplossingen/i }));
    await user.type(heroSearch, 'Nabestaanden');
    expect(screen.getByText(/1 van 10 oplossingen zichtbaar · 3 live producten/i)).toBeInTheDocument();

    await user.click(
      within(toolsSection).getByRole('button', { name: /bekijk opzet & pilotmogelijkheden/i }),
    );
    const dialog = screen.getByRole('dialog', { name: 'Nabestaanden App' });
    expect(within(dialog).getByText('nabestaanden.nl')).toBeInTheDocument();
    await user.click(within(dialog).getByRole('button', { name: /sluit detailvenster/i }));

    // XSS payload in Hero search renders safely with 0 injected DOM nodes
    const xssPayload = '<script>alert(1)</script><img src=x onerror=alert(1)>';
    await user.clear(heroSearch);
    await user.type(heroSearch, xssPayload);
    expect(document.querySelector('script')).toBeNull();
    expect(document.querySelector('img[src="x"]')).toBeNull();
    expect(screen.getByText(/0 van 10 oplossingen zichtbaar/i)).toBeInTheDocument();
  });

  it('supports Dual-Track Contact Intake, validation, and local mailto/Gmail/Outlook drafts', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /maak direct e-mailconcept/i }));
    expect(screen.getByText(/vul een naam in van minimaal 2 tekens/i)).toBeInTheDocument();

    const trackGroup = screen.getByRole('group', { name: /contactroute/i });
    await user.click(within(trackGroup).getByRole('button', { name: /tool-idee of vraag/i }));
    expect((screen.getByLabelText(/onderwerp \*/i) as HTMLSelectElement).value).toBe(
      'Idee voor een micro-app',
    );

    await user.click(within(trackGroup).getByRole('button', { name: /zakelijk & b2b2c-partner/i }));
    expect((screen.getByLabelText(/onderwerp \*/i) as HTMLSelectElement).value).toBe(
      'B2B-pilot of jaarcontract',
    );

    await user.type(screen.getByLabelText(/naam \*/i), 'Sanne de Vries');
    await user.type(
      screen.getByLabelText(/beschrijving of pilot-vraag \*/i),
      'Wij willen Opleverbewijs inzetten voor 450 woningen met een B2B-jaarcontract.',
    );
    await user.click(screen.getByRole('button', { name: /maak direct e-mailconcept/i }));

    const summaryRegion = screen.getByRole('region', { name: /gegenereerde samenvatting/i });
    expect(summaryRegion).toHaveTextContent('Sanne de Vries');
    expect(summaryRegion).toHaveTextContent('Zakelijk & B2B2C-partner');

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

  it('opens Legal modals, PrivacyPage, TermsPage, and CommandPalette safely', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /eén taak per website — geen alles-in-één doolhof/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/0 trackers · cookieloos/i)).toBeInTheDocument();

    // Footer shows KvK and BTW-id
    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getAllByText(/42253807/).length).toBeGreaterThanOrEqual(2);
    expect(within(footer).getAllByText(/NL005618957B22/).length).toBeGreaterThanOrEqual(2);

    // Footer colofon legal modal shows KvK, BTW-id and factual note without placeholder
    await user.click(within(footer).getByRole('button', { name: /colofon & bedrijfsgegevens/i }));
    const colofonDialog = screen.getByRole('dialog', {
      name: /colofon & bedrijfsgegevens/i,
    });
    expect(within(colofonDialog).getByText(/NL005618957B22/)).toBeInTheDocument();
    expect(
      within(colofonDialog).queryByText(/worden vóór commerciële betaalde dienstverlening toegevoegd/i),
    ).not.toBeInTheDocument();
    await user.click(within(colofonDialog).getByRole('button', { name: /sluit venster/i }));

    // Footer cookieless legal modal
    await user.click(screen.getByRole('button', { name: /100% cookieloos & lokale opslag/i }));
    const cookiesDialog = screen.getByRole('dialog', {
      name: /100% cookieloos & 0-storage telemetrie/i,
    });
    expect(within(cookiesDialog).getByText(/geen cookiebanner nodig/i)).toBeInTheDocument();
    expect(within(cookiesDialog).getByText(/splitdecision\.nl/i)).toBeInTheDocument();
    await user.click(within(cookiesDialog).getByRole('button', { name: /sluit venster/i }));

    // PrivacyPage route + hash navigation back to home section
    await user.click(screen.getByRole('link', { name: /privacyverklaring \(avg\)/i }));
    expect(window.location.pathname).toBe('/privacyverklaring');
    expect(screen.getByRole('heading', { name: /privacyverklaring — qrispon/i })).toBeInTheDocument();
    expect(screen.getAllByText(/NL005618957B22/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Sollicitatiedossier\.nl/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/SPLIT \/\/ DECISION/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Versie 1\.5/i).length).toBeGreaterThanOrEqual(1);
    await user.click(screen.getByRole('button', { name: /open menu/i }));
    const menuFromPrivacy = screen.getByRole('navigation', { name: /hoofdnavigatie/i });
    await user.click(within(menuFromPrivacy).getByRole('link', { name: /studio & privacy/i }));
    expect(window.location.pathname).toBe('/');
    expect(document.getElementById('missie')).toBeInTheDocument();

    // TermsPage route
    await user.click(screen.getByRole('link', { name: /algemene voorwaarden/i }));
    expect(window.location.pathname).toBe('/algemene-voorwaarden');
    expect(
      screen.getByRole('heading', { name: /algemene voorwaarden — qrispon/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/42253807/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/NL005618957B22/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Sollicitatiedossier\.nl/i).length).toBeGreaterThanOrEqual(1);
    expect(
      screen.queryByText(/eventuele aanvullende wettelijke gegevens worden via het colofon gepubliceerd/i),
    ).not.toBeInTheDocument();
    await user.click(screen.getByRole('link', { name: /terug naar qrispon overzicht/i }));

    // CommandPalette
    await user.click(screen.getByRole('button', { name: /open snelle navigatie/i }));
    const palette = screen.getByRole('dialog', { name: /snelle navigatie en opdrachten/i });
    const searchInput = within(palette).getByLabelText(/zoek tool, categorie of instelling/i);
    const xssQuery = '<img src=x onerror=alert(1)>';
    await user.type(searchInput, xssQuery);
    expect(document.querySelector('img[src="x"]')).toBeNull();
    await user.keyboard('{Escape}');
    expect(
      screen.queryByRole('dialog', { name: /snelle navigatie en opdrachten/i }),
    ).not.toBeInTheDocument();
  });

  it('keeps header navigation collapsed in dropdown menu and handles mailto blur fallback', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.queryByRole('navigation', { name: /hoofdnavigatie/i })).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /open menu/i }));
    const nav = screen.getByRole('navigation', { name: /hoofdnavigatie/i });
    expect(within(nav).getByRole('link', { name: SITE_CONFIG.navItems[0].label })).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('navigation', { name: /hoofdnavigatie/i })).not.toBeInTheDocument();

    await user.type(screen.getByLabelText(/naam \*/i), 'Sanne de Vries');
    await user.type(
      screen.getByLabelText(/beschrijving of pilot-vraag \*/i),
      'Testbericht voor mailto fallback verificatie.',
    );
    await user.click(screen.getByRole('button', { name: /maak direct e-mailconcept/i }));

    const summaryRegion = screen.getByRole('region', { name: /gegenereerde samenvatting/i });
    const mailtoLink = within(summaryRegion).getByRole('link', { name: /open in e-mailprogramma/i });
    mailtoLink.addEventListener('click', (e) => e.preventDefault());

    await user.click(mailtoLink);
    await waitFor(
      () => {
        expect(
          within(summaryRegion).getByText(/uw apparaat opende geen standaard e-mailprogramma\./i),
        ).toBeInTheDocument();
      },
      { timeout: 2000 },
    );

    await user.click(screen.getByRole('button', { name: /maak direct e-mailconcept/i }));
    const refreshedLink = within(summaryRegion).getByRole('link', {
      name: /open in e-mailprogramma/i,
    });
    await user.click(refreshedLink);
    window.dispatchEvent(new Event('blur'));

    await new Promise((resolve) => setTimeout(resolve, 1000));
    expect(
      within(summaryRegion).queryByText(/uw apparaat opende geen standaard e-mailprogramma\./i),
    ).not.toBeInTheDocument();
  });
});
