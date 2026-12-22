import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '../components/BrandLogo';
import { ThemeSwitcher } from '../components/ThemeSwitcher';

export interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-surface-container-low text-on-surface font-body">
      {/* Focused Auth Header */}
      <header className="bg-surface border-b border-outline-variant py-3 px-gutter-md sm:px-gutter-lg">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-gutter-sm sm:gap-gutter-md">
          <Link to="/" className="flex items-center shrink-0" aria-label="ASKHolder Home">
            <BrandLogo variant="full" surface="auto" />
          </Link>
          <div className="flex flex-wrap items-center gap-gutter-sm sm:gap-gutter-md">
            <ThemeSwitcher compact />
            <Link
              to="/"
              className="font-label text-label-md text-primary hover:underline whitespace-nowrap"
            >
              ← Back to Public Overview
            </Link>
          </div>
        </div>
      </header>

      {/* Main Centered Auth Workspace */}
      <main className="flex-1 py-gutter-lg sm:py-gutter-xl px-gutter-md sm:px-gutter-lg flex items-center justify-center">
        <div className="max-w-5xl w-full">{children}</div>
      </main>

      {/* Auth Footer Notice */}
      <footer className="bg-surface border-t border-outline-variant py-3 px-gutter-md sm:px-gutter-lg">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-gutter-sm text-body-sm text-on-surface-variant">
          <span>ASKHolder Institutional Authentication Shell · Pre-Launch Prototype</span>
          <div className="flex items-center gap-gutter-md">
            <Link to="/companies" className="font-label text-label-sm text-primary hover:underline">
              Listed Companies
            </Link>
            <Link to="/insights" className="font-label text-label-sm text-primary hover:underline">
              Insights
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
