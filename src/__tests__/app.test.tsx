import '@testing-library/jest-dom/vitest';
import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { SITE_CONFIG } from '../config/site';

describe('Qrispon Website', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    document.querySelectorAll('script[data-qrispon-ga4="true"]').forEach((el) => el.remove());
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

    const banner = screen.getByRole('dialog', { name: /cookies en privacyvoorkeuren/i });
    expect(banner).toBeInTheDocument();

    // Open preferences: Analytics must be OFF by default
    await user.click(within(banner).getByRole('button', { name: /voorkeuren aanpassen/i }));
    const analyticsCheckbox = within(banner).getByLabelText(/privacyvriendelijke statistieken/i);
    expect(analyticsCheckbox).not.toBeChecked();

    // Close preferences to verify equal-prominence accept/reject buttons
    await user.click(within(banner).getByRole('button', { name: /verberg voorkeuren/i }));
    const onlyNecessaryBtn = within(banner).getByRole('button', { name: /alleen noodzakelijk/i });
    const acceptAllBtn = within(banner).getByRole('button', { name: /alles accepteren/i });
    expect(onlyNecessaryBtn).toBeInTheDocument();
    expect(acceptAllBtn).toBeInTheDocument();

    await user.click(onlyNecessaryBtn);
    expect(screen.queryByRole('dialog', { name: /cookies en privacyvoorkeuren/i })).not.toBeInTheDocument();
    const stored = JSON.parse(window.localStorage.getItem(SITE_CONFIG.storageKeys.consent) ?? '{}');
    expect(stored.analytics).toBe(false);
    expect(document.querySelector('script[data-qrispon-ga4="true"]')).toBeNull();

    // Re-open from footer and opt-in
    await user.click(screen.getByRole('button', { name: /cookie-instellingen aanpassen/i }));
    const reopened = screen.getByRole('dialog', { name: /cookies en privacyvoorkeuren/i });
    await user.click(within(reopened).getByRole('button', { name: /alles accepteren/i }));

    const storedAfterAccept = JSON.parse(
      window.localStorage.getItem(SITE_CONFIG.storageKeys.consent) ?? '{}',
    );
    expect(storedAfterAccept.analytics).toBe(true);
  });

  it('runs Kern-Simulator presets, 3-step switch, checklist, and renders XSS payload safely as text', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Switch preset
    await user.click(screen.getByRole('button', { name: /mantelzorg-overdracht/i }));
    expect(screen.getByText(/zorgmoment-overdracht/i)).toBeInTheDocument();

    // Toggle a checklist item in Step 3
    const simulatorSection = screen.getByRole('region', {
      name: /zie hoe qrispon een druk probleem ontballast/i,
    });
    const firstCheck = within(simulatorSection).getByRole('button', {
      name: /ochtendmedicatie en ontbijt bevestigen/i,
    });
    await user.click(firstCheck);
    expect(firstCheck).toHaveAttribute('aria-pressed', 'true');
    expect(within(simulatorSection).getByText(/1\/3 afgerond/i)).toBeInTheDocument();

    // Switch between steps 1 and 2
    await user.click(screen.getByRole('tab', { name: /1\. de drukte vandaag/i }));
    expect(screen.getByText(/lange groepsapps waarin belangrijke zorgdetails verdwijnen/i)).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /2\. ontballasten/i }));
    expect(screen.getByText(/gedeelde overdrachtskaart zonder sociaal-media-ruis/i)).toBeInTheDocument();

    // Test validation & XSS-safe rendering on custom input
    const input = screen.getByLabelText(/of omschrijf je eigen situatie/i);
    await user.type(input, 'ab');
    await user.click(screen.getByRole('button', { name: /^ontballast$/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/minimaal 3 tekens/i);

    const xssPayload = '<script>alert(1)</script><img src=x onerror=alert(1)>';
    await user.clear(input);
    await user.type(input, xssPayload);
    await user.click(screen.getByRole('button', { name: /^ontballast$/i }));

    // Must render as literal text, never as injected DOM elements
    expect(document.querySelector('script')).toBeNull();
    expect(document.querySelector('img[src="x"]')).toBeNull();
    expect(screen.getByRole('heading', { name: xssPayload })).toBeInTheDocument();
  });

  it('filters UseCases by domain, platform, and search and opens detail modal', async () => {
    const user = userEvent.setup();
    render(<App />);

    const useCasesSection = screen.getByRole('region', {
      name: /doelgerichte micro-apps voor mens en samenleving/i,
    });

    await user.click(within(useCasesSection).getByRole('button', { name: 'Dagelijks leven' }));
    expect(within(useCasesSection).getByText('Rustige Budgetcheck')).toBeInTheDocument();
    expect(within(useCasesSection).queryByText('Nabestaanden-gids')).not.toBeInTheDocument();

    await user.click(within(useCasesSection).getByRole('button', { name: 'Alle', pressed: false }));
    const searchInput = within(useCasesSection).getByLabelText(/zoek in toepassingen/i);
    await user.type(searchInput, 'Nabestaanden');
    expect(within(useCasesSection).getByText('Nabestaanden-gids')).toBeInTheDocument();

    // Open detail modal and test in simulator
    await user.click(within(useCasesSection).getByRole('button', { name: /bekijk details/i }));
    const dialog = screen.getByRole('dialog', { name: 'Nabestaanden-gids' });
    expect(dialog).toBeInTheDocument();
    await user.click(within(dialog).getByRole('button', { name: /test in kern-simulator/i }));
    expect(screen.queryByRole('dialog', { name: 'Nabestaanden-gids' })).not.toBeInTheDocument();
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
    const mailtoLink = within(summaryRegion).getByRole('link', { name: /open in e-mailprogramma/i });
    expect(mailtoLink.getAttribute('href')).toMatch(/^mailto:contact@qrispon\.nl\?subject=/);
  });

  it('opens and closes Legal modals from the footer', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /privacyverklaring \(avg\)/i }));
    const privacyDialog = screen.getByRole('dialog', { name: /privacyverklaring \(avg\)/i });
    expect(within(privacyDialog).getByText(/autoriteit persoonsgegevens/i)).toBeInTheDocument();
    await user.click(within(privacyDialog).getByRole('button', { name: /sluit venster/i }));
    expect(screen.queryByRole('dialog', { name: /privacyverklaring \(avg\)/i })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /toegankelijkheidsverklaring/i }));
    expect(screen.getByRole('dialog', { name: /toegankelijkheidsverklaring/i })).toBeInTheDocument();
  });

  it('opens CommandPalette via Ctrl+K or header button, filters safely, and closes on Escape', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Open via header button
    await user.click(screen.getByRole('button', { name: /open snelle navigatie/i }));
    const palette = screen.getByRole('dialog', { name: /snelle navigatie en opdrachten/i });
    expect(palette).toBeInTheDocument();

    // Filter with XSS payload -> safely rendered as text
    const searchInput = within(palette).getByLabelText(/zoek sectie, simulator of instelling/i);
    const xssQuery = '<img src=x onerror=alert(1)>';
    await user.type(searchInput, xssQuery);
    expect(document.querySelector('img[src="x"]')).toBeNull();
    expect(
      within(palette).getByText((content) => content.includes(xssQuery)),
    ).toBeInTheDocument();

    // Escape closes it
    await user.keyboard('{Escape}');
    expect(
      screen.queryByRole('dialog', { name: /snelle navigatie en opdrachten/i }),
    ).not.toBeInTheDocument();

    // Ctrl+K re-opens it
    await user.keyboard('{Control>}k{/Control}');
    expect(
      screen.getByRole('dialog', { name: /snelle navigatie en opdrachten/i }),
    ).toBeInTheDocument();
  });

  it('supports interactive 3D Hero Studio App-Window tabs, checklist, and Bento Grid', async () => {
    const user = userEvent.setup();
    render(<App />);

    const heroPreview = screen.getByRole('region', {
      name: /interactieve qrispon studio app-voorvertoning/i,
    });
    expect(within(heroPreview).getByText(/1\/3 afgerond/i)).toBeInTheDocument();

    // Switch mini-app tab to Mantelzorg-overdracht and toggle an action
    await user.click(within(heroPreview).getByRole('tab', { name: 'Mantelzorg-overdracht' }));
    const actionBtn = within(heroPreview).getByRole('button', {
      name: /ochtendmedicatie bevestigen/i,
    });
    await user.click(actionBtn);
    expect(actionBtn).toHaveAttribute('aria-pressed', 'true');
    expect(within(heroPreview).getByText(/1\/3 afgerond/i)).toBeInTheDocument();

    // Open in Kern-Simulator
    await user.click(
      within(heroPreview).getByRole('button', { name: /open volledig in kern-simulator/i }),
    );
    expect(screen.getByText(/zorgmoment-overdracht/i)).toBeInTheDocument();

    // Verify Bento Grid cards
    expect(
      screen.getByRole('heading', { name: /eenvoud voorop — van 18 schermen naar 3 acties/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/0 trackers actief/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /offline-first pwa/i })).toBeInTheDocument();
  });
});
