import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrandLogo } from '../components/BrandLogo';
import { ThemeSwitcher } from '../components/ThemeSwitcher';

export interface PublicLayoutProps {
  children: ReactNode;
}

const PUBLIC_NAV_ITEMS = [
  { label: 'Overview', to: '/', matchPrefixes: ['/', '/public-homepage'] },
  { label: 'Listed Companies', to: '/companies', matchPrefixes: ['/companies', '/discover-companies', '/company-profile'] },
  { label: 'Questions Feed', to: '/questions', matchPrefixes: ['/questions', '/questions-feed', '/question-detail'] },
  { label: 'Insights', to: '/insights', matchPrefixes: ['/insights', '/insights-homepage', '/blog-article', '/blog-category', '/blog-search'] },
  { label: 'Investor Workspace', to: '/investor', matchPrefixes: ['/investor', '/investor-dashboard', '/investor-profile'] },
] as const;

function isNavItemActive(pathname: string, prefixes: readonly string[]): boolean {
  return prefixes.some((prefix) => {
    if (prefix === '/') {
      return pathname === '/';
    }
    return pathname === prefix || pathname.startsWith(`${prefix}/`);
  });
}

export function PublicLayout({ children }: PublicLayoutProps) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      {/* Sample Data Disclosure Bar */}
      <div className="bg-surface-container-low border-b border-outline-variant py-2 px-gutter-md sm:px-gutter-lg">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <span className="inline-block w-2 h-2 rounded-full bg-secondary shrink-0" aria-hidden="true" />
            <span className="font-label text-label-sm text-on-surface-variant truncate sm:whitespace-normal">
              Sample Data Environment · Fictional NSE/BSE investor engagement records
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-sm sm:gap-gutter-md">
            <ThemeSwitcher compact />
            <Link
              to="/company-ir"
              className="font-label text-label-sm text-primary hover:underline whitespace-nowrap"
            >
              Company IR Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Shared Public Header */}
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg h-16 sm:h-20 flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-xl min-w-0">
            <Link to="/" className="flex items-center py-1 shrink-0" aria-label="ASKHolder Home">
              <BrandLogo variant="full" surface="auto" />
            </Link>
            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-lg">
              {PUBLIC_NAV_ITEMS.map((item) => {
                const active = isNavItemActive(location.pathname, item.matchPrefixes);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`font-label text-label-lg py-6 transition-colors duration-state-change whitespace-nowrap ${
                      active
                        ? 'text-on-surface font-semibold border-b-2 border-secondary'
                        : 'text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <Link
              to="/companies"
              className="hidden sm:inline-flex items-center gap-gutter-xs px-gutter-md py-2 bg-surface text-primary border border-outline-variant rounded-lg font-label text-label-lg hover:border-secondary transition-colors duration-state-change whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md text-secondary" aria-hidden="true">
                search
              </span>
              <span>Find Company</span>
            </Link>
            <Link
              to="/auth"
              className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-md sm:px-gutter-lg py-2 bg-secondary text-on-secondary rounded-lg font-label text-label-lg hover:opacity-90 transition-colors duration-state-change whitespace-nowrap"
            >
              Investor Sign In
            </Link>
            <button
              type="button"
              id="mobile-nav-btn"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="public-mobile-nav"
              aria-label="Toggle navigation menu"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-outline-variant bg-surface text-on-surface cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Responsive Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            id="public-mobile-nav"
            aria-label="Mobile navigation"
            className="md:hidden border-t border-outline-variant bg-surface px-gutter-md py-gutter-md flex flex-col gap-gutter-xs"
          >
            {PUBLIC_NAV_ITEMS.map((item) => {
              const active = isNavItemActive(location.pathname, item.matchPrefixes);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`font-label text-label-lg py-2.5 px-2 rounded transition-colors duration-state-change ${
                    active
                      ? 'text-on-surface font-semibold border-l-2 border-secondary pl-3 bg-surface-container-low'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-gutter-sm mt-gutter-xs border-t border-outline-variant flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm px-2">
                <Link to="/company-ir" className="font-label text-label-md text-primary hover:underline">
                  Company IR Portal
                </Link>
                <Link to="/admin" className="font-label text-label-md text-on-surface-variant hover:text-primary">
                  Admin Console
                </Link>
              </div>
              <Link
                to="/auth"
                className="inline-flex items-center justify-center px-gutter-md py-2.5 bg-secondary text-on-secondary rounded-lg font-label text-label-lg"
              >
                Investor Sign In
              </Link>
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 min-w-0">{children}</main>

      {/* Shared Institutional Footer */}
      <footer className="ask-footer bg-primary text-on-primary py-gutter-xl px-gutter-md sm:px-gutter-lg mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <BrandLogo variant="full" surface="dark" className="h-8" />
            <p className="font-body text-body-sm text-primary-container">
              Institutional shareholder engagement for Indian listed equities. Checkpoint 1 Shell · Sample Data.
            </p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-gutter-lg gap-y-gutter-sm">
            <Link to="/companies" className="font-label text-label-md text-on-primary hover:text-secondary">
              Companies
            </Link>
            <Link to="/questions" className="font-label text-label-md text-on-primary hover:text-secondary">
              Q&amp;A Feed
            </Link>
            <Link to="/insights" className="font-label text-label-md text-on-primary hover:text-secondary">
              Insights
            </Link>
            <Link to="/investor" className="font-label text-label-md text-on-primary hover:text-secondary">
              Investor Portal
            </Link>
            <Link to="/company-ir" className="font-label text-label-md text-on-primary hover:text-secondary">
              Company IR
            </Link>
            <Link to="/admin" className="font-label text-label-md text-on-primary hover:text-secondary">
              Admin
            </Link>
            <Link to="/auth" className="font-label text-label-md text-secondary hover:underline">
              Auth Portal
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
