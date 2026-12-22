import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/themeStore';
import { SCREEN_REGISTRY, type ScreenDefinition } from '../data/screens';

export interface ScreenShellPageProps {
  screen: ScreenDefinition;
}

export function ScreenShellPage({ screen }: ScreenShellPageProps) {
  const { mode, resolvedTheme } = useTheme();
  const [skeletonMode, setSkeletonMode] = useState(false);

  useEffect(() => {
    document.title = screen.documentTitle;
  }, [screen.documentTitle]);

  const siblingScreens = SCREEN_REGISTRY.filter(
    (item) =>
      item.id !== screen.id &&
      item.layout === screen.layout &&
      (screen.layout !== 'dashboard' || item.workspaceRole === screen.workspaceRole),
  ).slice(0, 4);

  return (
    <div
      data-screen-id={screen.id}
      className="max-w-7xl mx-auto py-gutter-lg px-gutter-md sm:px-gutter-lg flex flex-col gap-gutter-lg"
    >
      {/* Breadcrumb & Shell State Controls */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 font-label text-label-md text-on-surface-variant"
        >
          <Link to="/" className="font-semibold text-on-surface hover:text-primary hover:underline">
            ASKHolder
          </Link>
          <span>/</span>
          <span className="capitalize">{screen.workspaceRole ?? screen.layout}</span>
          <span>/</span>
          <span className="text-on-surface">{screen.name}</span>
        </nav>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
            {screen.statusBadge}
          </span>
          <button
            type="button"
            onClick={() => setSkeletonMode((prev) => !prev)}
            aria-pressed={skeletonMode}
            className="px-2.5 py-1 rounded bg-surface border border-outline-variant font-label text-label-sm text-primary hover:border-secondary cursor-pointer"
          >
            {skeletonMode ? 'Loaded View' : 'Skeleton View'}
          </button>
        </div>
      </div>

      {/* Primary Screen Heading Card */}
      <section className="bg-surface border border-outline-variant rounded-xl p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <span className="font-mono text-mono-sm px-2.5 py-0.5 rounded bg-primary-container text-on-primary-container">
            Route: {screen.routePath}
          </span>
          <span className="font-mono text-mono-sm px-2.5 py-0.5 rounded bg-surface-container text-on-surface-variant">
            Layout: {screen.layout}
            {screen.workspaceRole ? ` (${screen.workspaceRole})` : ''}
          </span>
          <span className="font-mono text-mono-sm px-2.5 py-0.5 rounded bg-surface-container text-on-surface-variant">
            Theme: {mode} ({resolvedTheme})
          </span>
        </div>

        <h1 className="font-headline text-headline-lg text-on-surface text-balance">{screen.heading}</h1>
        <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
          {screen.subtitle}
        </p>

        <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
          <a
            href={screen.originalHtmlPath}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-gutter-md py-2 bg-secondary text-on-secondary rounded-lg font-label text-label-lg hover:opacity-90"
          >
            <span>Open Preserved Stitch HTML</span>
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              open_in_new
            </span>
          </a>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-gutter-md py-2 bg-surface border border-outline-variant rounded-lg font-label text-label-lg text-primary hover:border-secondary"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              grid_view
            </span>
            <span>All 19 Screen Routes</span>
          </Link>
        </div>
      </section>

      {/* Checkpoint 1 Shell Modules */}
      <section className="bg-surface border border-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-sm">
          <div>
            <h2 className="font-title text-title-md text-on-surface">
              Checkpoint 1 Shell Structure &amp; Planned Screen Modules
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">{screen.summary}</p>
          </div>
          <span className="font-mono text-mono-sm text-on-surface-variant">
            Screen #{String(screen.order).padStart(2, '0')} / 19
          </span>
        </div>

        {skeletonMode ? (
          <div role="status" aria-label="Loading screen modules" className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {screen.keyModules.map((mod) => (
              <div
                key={mod}
                className="p-gutter-md rounded-lg bg-surface-container-low border border-outline-variant flex flex-col gap-2"
              >
                <div className="ask-skel h-4 w-2/3" />
                <div className="ask-skel h-3 w-full" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {screen.keyModules.map((mod, idx) => (
              <div
                key={mod}
                className="p-gutter-md rounded-lg bg-surface-container-low border border-outline-variant flex items-start justify-between gap-gutter-sm"
              >
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant">
                    Module {idx + 1}
                  </span>
                  <p className="font-title text-title-md text-on-surface mt-0.5">{mod}</p>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-surface border border-outline-variant font-label text-label-sm text-on-surface-variant shrink-0">
                  Shell Ready
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Sibling Route Navigation */}
      {siblingScreens.length > 0 && (
        <section className="bg-surface border border-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
          <h2 className="font-title text-title-md text-on-surface">Related Routes in This Layout</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            {siblingScreens.map((sibling) => (
              <Link
                key={sibling.id}
                to={sibling.routePath}
                className="p-gutter-md rounded-lg bg-surface-container-low border border-outline-variant hover:border-secondary transition-colors duration-state-change flex flex-col gap-1"
              >
                <span className="font-mono text-mono-sm text-on-surface-variant">{sibling.routePath}</span>
                <span className="font-label text-label-lg text-primary">{sibling.name}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
