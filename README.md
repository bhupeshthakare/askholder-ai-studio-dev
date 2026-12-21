# ASKHolder — Complete Stitch Prototype Package

This package combines the latest supplied 19-screen Stitch export with the **full original ASKHolder Brand Kit**.

## Exact file inventory
- `screens/`: 19 HTML screens, each in its own route folder.
- `images/brand/`: all 31 files from `ASKHolder_Brand_Kit.zip` (logos, wordmarks, marks, app icons, favicons, brand guide and specifications).
- Root support files: `index.html`, `README.md`, `QA_REPORT.md`, `askholder_design_system.md`, `ASSET_MANIFEST.md`, and `ORGANIZATION_AUDIT.json`.
- Total: **56 files** (19 screen HTML + 31 full brand-kit files + 6 root support files).

## Screen routes
1. `screens/public-homepage/PublicHomepage.html`
2. `screens/discover-companies/DiscoverCompanies.html`
3. `screens/company-profile/CompanyProfile.html`
4. `screens/questions-feed/QuestionsFeed.html`
5. `screens/question-detail/QuestionDetail.html`
6. `screens/investor-dashboard/InvestorDashboard.html`
7. `screens/investor-profile/InvestorProfile.html`
8. `screens/company-rep-dashboard/CompanyRepDashboard.html`
9. `screens/company-question-management/CompanyQuestionManagement.html`
10. `screens/admin-dashboard/AdminDashboard.html`
11. `screens/company-team-settings/CompanyTeamSettings.html`
12. `screens/auth-portal/AuthPortal.html`
13. `screens/company-page-builder/CompanyPageBuilder.html`
14. `screens/admin-governance/AdminGovernance.html`
15. `screens/insights-homepage/InsightsHomepage.html`
16. `screens/blog-article/BlogArticleDetail.html`
17. `screens/blog-category/BlogCategoryListing.html`
18. `screens/blog-search/BlogSearchResults.html`
19. `screens/admin-blog-management/AdminBlogManagement.html`

## About the images
The Stitch screen export does not include a separate folder of 19 pages' screenshots or content-photo assets. In the supplied HTML, visible logo/avatar illustration artwork is embedded inline as SVG data URIs. The separate `images/brand/` directory contains the full 31-file official brand kit supplied separately: 27 visual identity assets (PNG, SVG, JPG, ICO, WebP) plus 4 documentation/specification files.

Do not treat alternate logo lockups, wordmarks, favicons, and app icons as 27 distinct page illustrations; they are brand identity variants.

## Open the static preview
Open `index.html` in a browser. It redirects to the Public Homepage. For best behaviour, serve the folder using a local static HTTP server. External font/CDN references require internet access.

## Important limitations
This is a static HTML prototype, not a production React application. Authentication, database persistence, company publishing, collective question participation, notifications, moderation, and CMS persistence require backend implementation and testing.
