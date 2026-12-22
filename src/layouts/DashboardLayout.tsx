import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrandLogo } from '../components/BrandLogo';
import { ThemeSwitcher } from '../components/ThemeSwitcher';
import type { WorkspaceRole } from '../data/screens';

interface NavLinkItem {
  label: string;
  to: string;
  icon: string;
  badge?: string;
  matchPrefixes: readonly string[];
}

interface WorkspaceConfig {
  navAriaLabel: string;
  portalLabel: string;
  headerBadge: string;
  headerBadgeTone: 'neutral' | 'ticker' | 'alert';
  userLabel: string;
  userInitials?: string;
  navItems: readonly NavLinkItem[];
  switcherLinks: ReadonlyArray<{ label: string; to: string; accent?: boolean }>;
}

const WORKSPACE_CONFIGS: Record<WorkspaceRole, WorkspaceConfig> = {
  investor: {
    navAriaLabel: 'Investor workspace navigation',
    portalLabel: 'Investor Portal (Demo)',
    headerBadge: 'Demo Investor Workspace · Sample Data',
    headerBadgeTone: 'neutral',
    userLabel: 'Ananya Deshmukh (Demo)',
    userInitials: 'AD',
    navItems: [
      {
        label: 'Dashboard',
        to: '/investor',
        icon: 'dashboard',
        matchPrefixes: ['/investor', '/investor-dashboard'],
      },
      {
        label: 'Discover Companies',
        to: '/companies',
        icon: 'apartment',
        matchPrefixes: ['/companies', '/discover-companies'],
      },
      {
        label: 'Questions Feed',
        to: '/questions',
        icon: 'forum',
        matchPrefixes: ['/questions', '/questions-feed'],
      },
      {
        label: 'Investor Profile',
        to: '/investor/profile',
        icon: 'person',
        matchPrefixes: ['/investor/profile', '/investor-profile'],
      },
    ],
    switcherLinks: [
      { label: 'Public Directory →', to: '/', accent: true },
      { label: 'Company IR Portal →', to: '/company-ir' },
      { label: 'Switch Role (Auth) →', to: '/auth' },
    ],
  },
  company: {
    navAriaLabel: 'Company IR navigation',
    portalLabel: 'Company Portal (Demo)',
    headerBadge: 'NSE: MERIDIAN (Demo) · Pending Verification',
    headerBadgeTone: 'ticker',
    userLabel: 'Vikramaditya Rao · Demo IR Rep',
    navItems: [
      {
        label: 'IR Overview',
        to: '/company-ir',
        icon: 'analytics',
        matchPrefixes: ['/company-ir', '/company-rep-dashboard'],
      },
      {
        label: 'Question Queue',
        to: '/company-ir/questions',
        icon: 'inbox',
        badge: '8',
        matchPrefixes: ['/company-ir/questions', '/company-question-management'],
      },
      {
        label: 'Page Builder',
        to: '/company-ir/page-builder',
        icon: 'design_services',
        matchPrefixes: ['/company-ir/page-builder', '/company-page-builder'],
      },
      {
        label: 'Team & Onboarding',
        to: '/company-ir/team',
        icon: 'group',
        matchPrefixes: ['/company-ir/team', '/company-team-settings'],
      },
      {
        label: 'Public Profile',
        to: '/companies/tcs',
        icon: 'public',
        matchPrefixes: ['/companies/tcs', '/company-profile'],
      },
    ],
    switcherLinks: [
      { label: 'Public Directory →', to: '/', accent: true },
      { label: 'Investor Portal →', to: '/investor' },
      { label: 'Switch Role (Auth) →', to: '/auth' },
    ],
  },
  admin: {
    navAriaLabel: 'Admin navigation',
    portalLabel: 'Switch Portal (Demo)',
    headerBadge: 'Platform Compliance & Admin · Sample Data',
    headerBadgeTone: 'alert',
    userLabel: 'Trust & Governance Desk',
    navItems: [
      {
        label: 'Governance Overview',
        to: '/admin',
        icon: 'admin_panel_settings',
        matchPrefixes: ['/admin', '/admin-dashboard'],
      },
      {
        label: 'Compliance & Controls',
        to: '/admin/governance',
        icon: 'policy',
        matchPrefixes: ['/admin/governance', '/admin-governance'],
      },
      {
        label: 'Blog & Content',
        to: '/admin/blog',
        icon: 'article',
        matchPrefixes: ['/admin/blog', '/admin-blog-management'],
      },
    ],
    switcherLinks: [
      { label: 'Investor Portal →', to: '/investor', accent: true },
      { label: 'Company IR Portal →', to: '/company-ir' },
      { label: 'Public Directory →', to: '/' },
    ],
  },
};

function isSidebarItemActive(pathname: string, item: NavLinkItem): boolean {
  if (item.to === '/investor' || item.to === '/company-ir' || item.to === '/admin') {
    return item.matchPrefixes.some((prefix) => pathname === prefix);
  }
  return item.matchPrefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

export interface DashboardLayoutProps {
  workspace: WorkspaceRole;
  children: ReactNode;
}

export function DashboardLayout({ workspace, children }: DashboardLayoutProps) {
  const location = useLocation();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const config = WORKSPACE_CONFIGS[workspace];

  useEffect(() => {
    setMobileDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileDrawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileDrawerOpen]);

  const badgeClass =
    config.headerBadgeTone === 'alert'
      ? 'bg-error-container text-on-error-container'
      : config.headerBadgeTone === 'ticker'
        ? 'bg-primary-container text-on-primary-container font-mono text-mono-sm'
        : 'bg-surface-container text-on-surface-variant';

  const sidebarContent = (
    <>
      <div className="flex flex-col gap-gutter-xl">
        <div className="flex items-center justify-between gap-gutter-sm">
          <Link to="/" className="block py-1" aria-label="ASKHolder Home">
            <BrandLogo variant="full" surface="dark" className="h-8" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(false)}
            aria-label="Close workspace navigation"
            className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded text-on-primary hover:bg-on-primary/15 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <nav aria-label={config.navAriaLabel} className="flex flex-col gap-gutter-xs">
          {config.navItems.map((item) => {
            const active = isSidebarItemActive(location.pathname, item);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center justify-between gap-gutter-sm px-3 py-2.5 rounded font-label text-label-lg transition-colors duration-state-change ${
                  active
                    ? 'bg-on-primary/15 text-on-primary border-l-[3px] border-secondary'
                    : 'text-primary-container hover:bg-on-primary/10 hover:text-on-primary'
                }`}
              >
                <span className="flex items-center gap-gutter-sm min-w-0">
                  <span
                    className={`material-symbols-outlined text-title-md shrink-0 ${
                      active ? 'text-secondary' : ''
                    }`}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge && (
                  <span className="px-2 py-0.5 rounded-full bg-secondary text-on-secondary font-label text-label-sm tabular-nums shrink-0">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="pt-gutter-md border-t border-on-primary/15 flex flex-col gap-gutter-xs">
        <span className="font-label text-label-sm text-primary-container">{config.portalLabel}</span>
        {config.switcherLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`font-label text-label-md hover:underline ${
              link.accent ? 'text-secondary' : 'text-primary-container'
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </>
  );

  return (
    <div className="min-h-screen flex bg-surface-container-low text-on-surface font-body">
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:flex w-64 min-h-screen ask-sidebar bg-primary text-on-primary flex-col justify-between p-gutter-lg shrink-0">
        {sidebarContent}
      </aside>

      {/* Mobile Workspace Navigation Drawer */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <button
            type="button"
            aria-label="Dismiss navigation overlay"
            onClick={() => setMobileDrawerOpen(false)}
            className="fixed inset-0 bg-black/50 cursor-pointer"
          />
          <aside
            id="dashboard-mobile-drawer"
            aria-label={config.navAriaLabel}
            className="relative z-50 w-72 max-w-[85vw] min-h-screen ask-sidebar bg-primary text-on-primary flex flex-col justify-between p-gutter-lg overflow-y-auto"
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Workspace Column */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-surface border-b border-outline-variant min-h-16 py-2 px-gutter-md sm:px-gutter-lg flex flex-wrap items-center justify-between gap-gutter-sm sm:gap-gutter-md">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              aria-expanded={mobileDrawerOpen}
              aria-controls="dashboard-mobile-drawer"
              aria-label="Open workspace navigation"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-outline-variant bg-surface text-on-surface shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                menu
              </span>
            </button>
            <Link to="/" className="lg:hidden shrink-0" aria-label="ASKHolder Home">
              <BrandLogo variant="mark" />
            </Link>
            <span
              className={`font-label text-label-sm px-2.5 py-1 rounded-full truncate max-w-[230px] sm:max-w-none ${badgeClass}`}
            >
              {config.headerBadge}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm sm:gap-gutter-md">
            <ThemeSwitcher compact />
            <div className="hidden sm:flex items-center gap-gutter-sm">
              {config.userInitials && (
                <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-md shrink-0">
                  {config.userInitials}
                </div>
              )}
              <span className="font-label text-label-md text-on-surface whitespace-nowrap">
                {config.userLabel}
              </span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-gutter-md sm:p-gutter-lg max-w-7xl w-full mx-auto min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
