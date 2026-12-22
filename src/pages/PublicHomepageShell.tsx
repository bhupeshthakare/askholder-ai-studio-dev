import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BrandLogo } from '../components/BrandLogo';
import { useTheme } from '../context/themeStore';
import { getScreenById, SCREEN_REGISTRY, type ScreenDefinition } from '../data/screens';
import { BRAND_ASSET_INVENTORY, BRAND_IDENTITY, OFFICIAL_BRAND_LOGOS } from '../lib/brandAssets';

const LAYOUT_GROUPS: ReadonlyArray<{
  title: string;
  badge: string;
  description: string;
  filter: (s: ScreenDefinition) => boolean;
}> = [
  {
    title: 'PublicLayout Routes (9 Screens)',
    badge: 'Public Discovery & Insights',
    description: 'Shared sticky top navigation, disclosure bar, mobile menu drawer, and institutional footer.',
    filter: (s) => s.layout === 'public',
  },
  {
    title: 'AuthLayout Route (1 Screen)',
    badge: 'Verified Role Portal',
    description: 'Focused onboarding and verification shell for retail, institutional, company IR, and admin roles.',
    filter: (s) => s.layout === 'auth',
  },
  {
    title: 'DashboardLayout Routes (9 Screens)',
    badge: 'Investor · Company IR · Admin',
    description: 'Role-aware persistent desktop sidebar, mobile slide-over drawer, and utility header.',
    filter: (s) => s.layout === 'dashboard',
  },
];

const CORE_PALETTE_SWATCHES = [
  { name: 'Investor Navy', hex: '#01193E', role: 'Primary brand & headings', swatchClass: 'bg-[#01193E]' },
  { name: 'Signal Amber', hex: '#F3A53D', role: 'Verification & focus accent', swatchClass: 'bg-[#F3A53D]' },
  { name: 'Slate Grey', hex: '#64676F', role: 'Tagline & metadata', swatchClass: 'bg-[#64676F]' },
  { name: 'Surface Low', hex: '#F8F9FC', role: 'Tonal container separation', swatchClass: 'bg-[#F8F9FC] border border-outline-variant' },
] as const;

export function PublicHomepageShell() {
  const navigate = useNavigate();
  const { mode, resolvedTheme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSkeletonPreview, setShowSkeletonPreview] = useState(false);
  const [showAllAssets, setShowAllAssets] = useState(false);

  const screen = getScreenById('public-homepage');

  useEffect(() => {
    document.title = screen?.documentTitle ?? 'ASKHolder — Your Voice. Their Answers.';
  }, [screen]);

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    navigate(trimmed ? `/companies?q=${encodeURIComponent(trimmed)}` : '/companies');
  };

  return (
    <div data-screen-id="public-homepage">
      {/* Hero & Foundation Overview */}
      <section className="bg-surface border-b border-outline-variant py-gutter-xl sm:py-section px-gutter-md sm:px-gutter-lg">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg min-w-0">
            <div className="inline-flex items-center gap-gutter-sm w-fit pb-1.5 border-b-2 border-secondary">
              <span className="font-headline text-headline-sm text-primary uppercase tracking-widest">
                {BRAND_IDENTITY.tagline}
              </span>
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              {screen?.heading ?? 'Structured Shareholder Dialogue with Indian Listed Companies'}
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              ASKHolder Checkpoint 1 Foundation &amp; Design System Shell: React 19, TypeScript, Vite, Express, Tailwind CSS v4 tokens,
              Light/Dark/System themes, official brand assets, and all 19 registered screen routes.
            </p>

            <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-gutter-sm max-w-xl">
              <div className="relative flex-1 flex items-center min-w-0">
                <span
                  className="material-symbols-outlined text-title-md text-secondary absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by company, NSE/BSE ticker, or ISIN (e.g. TCS)"
                  aria-label="Search listed companies"
                  className="w-full pl-11 pr-4 py-3 bg-surface-container-low text-on-surface border border-outline-variant rounded-lg font-body text-body-md placeholder:text-outline"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center px-gutter-lg py-3 bg-secondary text-on-secondary rounded-lg font-label text-label-lg hover:opacity-90 transition-colors duration-state-change whitespace-nowrap cursor-pointer"
              >
                Explore Directory
              </button>
            </form>
          </div>

          {/* Checkpoint 1 Foundation Diagnostics Card */}
          <div className="lg:col-span-5 bg-surface-container-low border border-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <div>
                <h2 className="font-title text-title-md text-on-surface">Checkpoint 1 Shell Status</h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Theme: <span className="font-semibold text-on-surface">{mode}</span> (resolved: {resolvedTheme})
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                React + Vite + TS
              </span>
            </div>

            <div className="grid grid-cols-2 gap-gutter-md">
              <div className="bg-surface border border-outline-variant rounded-lg p-gutter-md flex flex-col gap-1">
                <span className="font-label text-label-sm text-on-surface-variant">Registered Screens</span>
                <span className="font-headline text-headline-lg text-on-surface tabular-nums">
                  {SCREEN_REGISTRY.length}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">HTML originals preserved</span>
              </div>
              <div className="bg-surface border border-outline-variant rounded-lg p-gutter-md flex flex-col gap-1">
                <span className="font-label text-label-sm text-on-surface-variant">Brand Kit Assets</span>
                <span className="font-headline text-headline-lg text-on-surface tabular-nums">
                  {BRAND_ASSET_INVENTORY.length}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">27 visual · 4 specs</span>
              </div>
              <div className="bg-surface border border-outline-variant rounded-lg p-gutter-md flex flex-col gap-1">
                <span className="font-label text-label-sm text-on-surface-variant">Shared Layouts</span>
                <span className="font-headline text-headline-lg text-on-surface tabular-nums">3</span>
                <span className="font-body text-body-sm text-on-surface-variant">Public · Auth · Dashboard</span>
              </div>
              <div className="bg-surface border border-outline-variant rounded-lg p-gutter-md flex flex-col gap-1">
                <span className="font-label text-label-sm text-on-surface-variant">Backend Status</span>
                <span className="font-headline text-headline-sm text-on-surface mt-1">Shell Only</span>
                <span className="font-body text-body-sm text-on-surface-variant">No Supabase wired yet</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-1">
              <Link
                to="/questions"
                className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:underline"
              >
                <span>Open Questions Feed</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
              <a
                href={screen?.originalHtmlPath ?? '/screens/public-homepage/PublicHomepage.html'}
                target="_blank"
                rel="noreferrer"
                className="font-label text-label-sm text-on-surface-variant hover:text-primary hover:underline"
              >
                View Original Stitch HTML ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Design Tokens & Brand Identity Preview */}
      <section className="py-gutter-xl sm:py-section px-gutter-md sm:px-gutter-lg bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md">
            <div>
              <h2 className="font-headline text-headline-lg text-on-surface">
                ASKHolder Institutional Design System &amp; Brand Assets
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Tailwind CSS v4 tokens, Manrope &amp; Source Code Pro typography, monochrome dark mode, and official logo variants.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowSkeletonPreview((prev) => !prev)}
              aria-pressed={showSkeletonPreview}
              className="px-gutter-md py-2 bg-surface border border-outline-variant rounded-lg font-label text-label-md text-primary hover:border-secondary cursor-pointer"
            >
              {showSkeletonPreview ? 'Show Loaded Tokens' : 'Preview Skeleton State'}
            </button>
          </div>

          {showSkeletonPreview ? (
            <div role="status" aria-label="Design system skeleton preview" className="grid grid-cols-1 md:grid-cols-4 gap-gutter-md">
              {[1, 2, 3, 4].map((idx) => (
                <div key={idx} className="bg-surface border border-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
                  <div className="ask-skel h-14 w-full" />
                  <div className="ask-skel h-4 w-2/3" />
                  <div className="ask-skel h-3 w-1/2" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
              {CORE_PALETTE_SWATCHES.map((swatch) => (
                <div
                  key={swatch.name}
                  className="bg-surface border border-outline-variant rounded-lg p-gutter-md flex items-center gap-gutter-md"
                >
                  <div className={`w-12 h-12 rounded-lg shrink-0 ${swatch.swatchClass}`} aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-title text-title-md text-on-surface">{swatch.name}</p>
                    <p className="font-mono text-mono-sm text-on-surface-variant">{swatch.hex}</p>
                    <p className="font-body text-body-sm text-on-surface-variant truncate">{swatch.role}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Brand Asset Showcase Strip */}
          <div className="bg-surface border border-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <div>
                <h3 className="font-title text-title-md text-on-surface">
                  Official Brand Lockups ({BRAND_ASSET_INVENTORY.length} Files Verified)
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Served directly from <code className="font-mono text-mono-sm">/images/brand/</code> without altering original assets.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAllAssets((prev) => !prev)}
                className="px-gutter-md py-1.5 bg-surface-container-low border border-outline-variant rounded-lg font-label text-label-md text-primary hover:border-secondary cursor-pointer"
              >
                {showAllAssets ? 'Hide Full 31-Asset Inventory' : 'Inspect All 31 Brand Assets'}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
              <div className="p-gutter-md rounded-lg bg-[#FFFFFF] border border-outline-variant flex flex-col gap-2">
                <span className="font-label text-label-sm text-[#64676F]">Primary Light Lockup</span>
                <img
                  src={OFFICIAL_BRAND_LOGOS.primaryLight}
                  alt="ASKHolder Primary Light Logo"
                  className="h-10 w-auto object-contain object-left"
                />
              </div>
              <div className="p-gutter-md rounded-lg bg-[#01193E] border border-[#01193E] flex flex-col gap-2">
                <span className="font-label text-label-sm text-[#D8E2FF]">Reversed Navy / Dark Lockup</span>
                <BrandLogo variant="full" surface="dark" className="h-10 object-left" />
              </div>
              <div className="p-gutter-md rounded-lg bg-surface-container-low border border-outline-variant flex items-center justify-between gap-gutter-md">
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant">Standalone ASK Mark</span>
                  <p className="font-body text-body-sm text-on-surface-variant mt-0.5">Used under 160px widths</p>
                </div>
                <img
                  src={OFFICIAL_BRAND_LOGOS.mark}
                  alt="ASKHolder Standalone Mark"
                  className="h-10 w-10 object-contain shrink-0"
                />
              </div>
            </div>

            {showAllAssets && (
              <div className="overflow-x-auto border-t border-outline-variant pt-gutter-md">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-surface-container-low border-b border-outline-variant">
                    <tr>
                      <th scope="col" className="px-3 py-2 font-label text-label-sm text-on-surface-variant">#</th>
                      <th scope="col" className="px-3 py-2 font-label text-label-sm text-on-surface-variant">Filename</th>
                      <th scope="col" className="px-3 py-2 font-label text-label-sm text-on-surface-variant">Category</th>
                      <th scope="col" className="px-3 py-2 font-label text-label-sm text-on-surface-variant">Format</th>
                      <th scope="col" className="px-3 py-2 font-label text-label-sm text-on-surface-variant">Usage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant">
                    {BRAND_ASSET_INVENTORY.map((asset, index) => (
                      <tr key={asset.filename}>
                        <td className="px-3 py-2 font-mono text-mono-sm text-on-surface-variant tabular-nums">
                          {index + 1}
                        </td>
                        <td className="px-3 py-2 font-mono text-mono-sm text-primary">
                          <a href={asset.publicPath} target="_blank" rel="noreferrer" className="hover:underline">
                            {asset.filename}
                          </a>
                        </td>
                        <td className="px-3 py-2 font-label text-label-sm text-on-surface-variant">{asset.category}</td>
                        <td className="px-3 py-2 font-mono text-mono-sm uppercase text-on-surface-variant">{asset.format}</td>
                        <td className="px-3 py-2 font-body text-body-sm text-on-surface-variant">{asset.usage}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* All 19 Registered Screen Routes Directory */}
      <section className="py-gutter-xl sm:py-section px-gutter-md sm:px-gutter-lg bg-surface">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-xl">
          <div>
            <h2 className="font-headline text-headline-lg text-on-surface">
              Registered Application Routes (All {SCREEN_REGISTRY.length} Screens)
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Every Stitch screen is wired into React Router inside its target shared layout while preserving the original HTML files under{' '}
              <code className="font-mono text-mono-sm">/screens/</code>.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-xl">
            {LAYOUT_GROUPS.map((group) => {
              const items = SCREEN_REGISTRY.filter(group.filter);
              return (
                <div key={group.title} className="flex flex-col gap-gutter-md">
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-sm">
                    <div>
                      <h3 className="font-headline text-headline-sm text-on-surface">{group.title}</h3>
                      <p className="font-body text-body-sm text-on-surface-variant">{group.description}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant font-label text-label-sm">
                      {group.badge}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="bg-surface-container-low border border-outline-variant rounded-lg p-gutter-md flex flex-col justify-between gap-gutter-md hover:border-secondary transition-colors duration-state-change"
                      >
                        <div className="flex flex-col gap-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-mono-sm text-on-surface-variant">
                              #{String(item.order).padStart(2, '0')} · {item.routePath}
                            </span>
                            {item.workspaceRole && (
                              <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-label text-label-sm capitalize">
                                {item.workspaceRole}
                              </span>
                            )}
                          </div>
                          <h4 className="font-title text-title-md text-on-surface">{item.name}</h4>
                          <p className="font-body text-body-sm text-on-surface-variant">{item.summary}</p>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-2 border-t border-outline-variant">
                          <Link
                            to={item.routePath}
                            className="inline-flex items-center gap-1 font-label text-label-md text-primary hover:underline"
                          >
                            <span>Open Route</span>
                            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                              arrow_forward
                            </span>
                          </Link>
                          <a
                            href={item.originalHtmlPath}
                            target="_blank"
                            rel="noreferrer"
                            className="font-label text-label-sm text-on-surface-variant hover:text-primary hover:underline"
                          >
                            Original HTML ↗
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
