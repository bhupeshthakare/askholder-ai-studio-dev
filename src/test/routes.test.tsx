import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { ThemeProvider } from '../context/ThemeContext';
import { SCREEN_REGISTRY } from '../data/screens';
import { AppRoutes } from '../routes/AppRouter';

describe('ASKHolder Checkpoint 1 — 19 Screen Routes, Shared Layouts & Themes', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.classList.remove('dark');
    document.documentElement.style.colorScheme = 'light';
  });

  afterEach(() => {
    cleanup();
  });

  it('registers exactly 19 unique screen definitions', () => {
    expect(SCREEN_REGISTRY).toHaveLength(19);
    const uniqueIds = new Set(SCREEN_REGISTRY.map((entry) => entry.id));
    expect(uniqueIds.size).toBe(19);
  });

  it.each(SCREEN_REGISTRY)(
    'renders screen #$order ($id) at "$routePath" inside its assigned "$layout" layout',
    (screenDef) => {
      const { container } = render(
        <ThemeProvider>
          <MemoryRouter initialEntries={[screenDef.routePath]}>
            <AppRoutes />
          </MemoryRouter>
        </ThemeProvider>,
      );

      expect(container.querySelector(`[data-screen-id="${screenDef.id}"]`)).toBeInTheDocument();
      expect(document.title).toBe(screenDef.documentTitle);

      const headings = screen.getAllByRole('heading', { level: 1 });
      expect(headings).toHaveLength(1);
      expect(headings[0]).toHaveTextContent(screenDef.heading);

      if (screenDef.layout === 'public') {
        expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toBeInTheDocument();
        expect(screen.getByRole('navigation', { name: 'Footer navigation' })).toBeInTheDocument();
      } else if (screenDef.layout === 'auth') {
        expect(screen.getByRole('link', { name: /Back to Public Overview/i })).toBeInTheDocument();
      } else if (screenDef.layout === 'dashboard') {
        const expectedAriaByRole = {
          investor: 'Investor workspace navigation',
          company: 'Company IR navigation',
          admin: 'Admin navigation',
        } as const;
        const expectedNav = expectedAriaByRole[screenDef.workspaceRole ?? 'investor'];
        expect(screen.getByRole('navigation', { name: expectedNav })).toBeInTheDocument();
      }
    },
  );

  it('supports legacy Stitch route aliases', () => {
    const aliasesToTest: Array<[string, string]> = [
      ['/public-homepage', 'public-homepage'],
      ['/discover-companies', 'discover-companies'],
      ['/auth-portal', 'auth-portal'],
      ['/investor-dashboard', 'investor-dashboard'],
      ['/company-rep-dashboard', 'company-rep-dashboard'],
      ['/admin-dashboard', 'admin-dashboard'],
      ['/insights-homepage', 'insights-homepage'],
    ];

    for (const [aliasPath, expectedId] of aliasesToTest) {
      const { container, unmount } = render(
        <ThemeProvider>
          <MemoryRouter initialEntries={[aliasPath]}>
            <AppRoutes />
          </MemoryRouter>
        </ThemeProvider>,
      );
      expect(container.querySelector(`[data-screen-id="${expectedId}"]`)).toBeInTheDocument();
      unmount();
    }
  });

  it('switches between Light, Dark, and System themes cleanly', async () => {
    const user = userEvent.setup();

    const originalMatchMedia = window.matchMedia;
    window.matchMedia = ((query: string): MediaQueryList =>
      ({
        matches: true,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }) as MediaQueryList) as typeof window.matchMedia;

    try {
      render(
        <ThemeProvider initialMode="light">
          <MemoryRouter initialEntries={['/']}>
            <AppRoutes />
          </MemoryRouter>
        </ThemeProvider>,
      );

      const lightBtn = screen.getByRole('button', { name: /Light/i });
      const darkBtn = screen.getByRole('button', { name: /Dark/i });
      const systemBtn = screen.getByRole('button', { name: /System/i });

      expect(lightBtn).toHaveAttribute('aria-pressed', 'true');
      expect(document.documentElement.classList.contains('dark')).toBe(false);

      await user.click(darkBtn);
      expect(darkBtn).toHaveAttribute('aria-pressed', 'true');
      expect(window.localStorage.getItem('askholder-theme')).toBe('dark');
      expect(document.documentElement.classList.contains('dark')).toBe(true);

      await user.click(systemBtn);
      expect(systemBtn).toHaveAttribute('aria-pressed', 'true');
      expect(window.localStorage.getItem('askholder-theme')).toBe('system');
      // Mocked system prefers-color-scheme: dark is true
      expect(document.documentElement.classList.contains('dark')).toBe(true);

      await user.click(lightBtn);
      expect(lightBtn).toHaveAttribute('aria-pressed', 'true');
      expect(document.documentElement.classList.contains('dark')).toBe(false);
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });

  it('toggles mobile navigation drawers in PublicLayout and DashboardLayout', async () => {
    const user = userEvent.setup();

    const { unmount } = render(
      <ThemeProvider>
        <MemoryRouter initialEntries={['/']}>
          <AppRoutes />
        </MemoryRouter>
      </ThemeProvider>,
    );

    const publicMobileBtn = screen.getByRole('button', { name: 'Toggle navigation menu' });
    expect(publicMobileBtn).toHaveAttribute('aria-expanded', 'false');
    await user.click(publicMobileBtn);
    expect(publicMobileBtn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('navigation', { name: 'Mobile navigation' })).toBeInTheDocument();
    unmount();

    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={['/investor']}>
          <AppRoutes />
        </MemoryRouter>
      </ThemeProvider>,
    );

    const dashMobileBtn = screen.getByRole('button', { name: 'Open workspace navigation' });
    expect(dashMobileBtn).toHaveAttribute('aria-expanded', 'false');
    await user.click(dashMobileBtn);
    expect(dashMobileBtn).toHaveAttribute('aria-expanded', 'true');
    expect(document.getElementById('dashboard-mobile-drawer')).toBeInTheDocument();
  });
});
