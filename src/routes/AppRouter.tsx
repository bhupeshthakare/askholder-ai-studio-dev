import type { ReactNode } from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { SCREEN_REGISTRY, type ScreenDefinition } from '../data/screens';
import { AuthLayout } from '../layouts/AuthLayout';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { PublicLayout } from '../layouts/PublicLayout';
import { PublicHomepageShell } from '../pages/PublicHomepageShell';
import { ScreenShellPage } from '../pages/ScreenShellPage';

function wrapWithLayout(screen: ScreenDefinition, content: ReactNode): ReactNode {
  if (screen.layout === 'auth') {
    return <AuthLayout>{content}</AuthLayout>;
  }
  if (screen.layout === 'dashboard') {
    return (
      <DashboardLayout workspace={screen.workspaceRole ?? 'investor'}>
        {content}
      </DashboardLayout>
    );
  }
  return <PublicLayout>{content}</PublicLayout>;
}

function renderScreenElement(screen: ScreenDefinition): ReactNode {
  const content =
    screen.id === 'public-homepage' ? (
      <PublicHomepageShell />
    ) : (
      <ScreenShellPage screen={screen} />
    );

  return wrapWithLayout(screen, content);
}

function NotFoundPage() {
  return (
    <PublicLayout>
      <div className="max-w-3xl mx-auto py-section px-gutter-md sm:px-gutter-lg">
        <div className="bg-surface border border-outline-variant rounded-xl p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
          <span className="font-mono text-mono-sm px-2.5 py-1 rounded bg-error-container text-on-error-container">
            404 · Route Not Found
          </span>
          <h1 className="font-headline text-headline-lg text-on-surface">
            Screen Route Not Registered
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            The requested route does not match any of the 19 registered ASKHolder screens.
          </p>
          <Link
            to="/"
            className="px-gutter-lg py-2.5 bg-secondary text-on-secondary rounded-lg font-label text-label-lg hover:opacity-90"
          >
            Return to Public Homepage
          </Link>
        </div>
      </div>
    </PublicLayout>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      {SCREEN_REGISTRY.flatMap((screen) => {
        const paths = [screen.routePath, ...screen.aliases];
        return paths.map((routePath) => (
          <Route
            key={`${screen.id}:${routePath}`}
            path={routePath}
            element={renderScreenElement(screen)}
          />
        ));
      })}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
