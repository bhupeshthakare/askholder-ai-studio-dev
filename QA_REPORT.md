# ASKHolder — Stitch export QA report

**Source inspected:** `stitch_askholder_investor_engagement_platform.zip`  
**Audit type:** Static source/package audit of the exported HTML and JavaScript (not a live browser test of the Stitch workspace).  
**Screens found:** 19 HTML screens + 1 design-system Markdown file.

## Executive result

The export is a substantial **high-fidelity UI prototype**. Its HTML is well-structured enough to serve as a design handoff, and the extracted inline JavaScript passes syntax checks. The official navy/amber palette, black-and-white dark-mode tokens, skeleton styling, page-state panels and reduced-motion CSS are present across the exported screens.

However, this ZIP is **not yet a working web application**. It contains independent HTML documents rather than a connected React/Vite project or full-stack implementation. There is no Firebase/Supabase client, API endpoint, `fetch`, `XMLHttpRequest`, WebSocket, database schema, authentication provider or server-side authorization in the export. Most feature behaviours are client-side demonstrations.

## What passed in the static audit

| Check | Result |
|---|---|
| HTML screens | 19 found |
| Screen titles | Present on all 19 |
| H1 headings | Present on all 19; one per screen |
| Viewport metadata | Present on all 19 |
| Inline JavaScript syntax | No syntax errors found (JSON-LD checked separately) |
| JSON-LD structured data | 1 block found; valid JSON |
| Image alt text | No missing `alt` attributes found |
| Duplicate element IDs | None found within individual screens |
| Dark-mode CSS | Present on all 19 |
| Skeleton/loading CSS | Present on all 19 |
| Smooth-scroll CSS | Present on all 19 |
| Reduced-motion handling | Present on all 19 |
| Same-page hash links | No broken fragment targets found |
| Theme persistence | Uses `localStorage` for theme preference |
| Featured article in Insights HTML | Present in the exported `insights_homepage/code.html` |
| Insights search logic | Search submit and client-side filtering logic are present in the relevant exported scripts |

A single accessibility improvement was made in this preview package: the follow-up-question text field on the Question Details screen now has an explicit accessible name.

## Issues found

### P1 — The original ZIP's folder structure does not match its internal links

The source ZIP stores every screen as `<underscore_screen_name>/code.html`, while the HTML links point to route-style paths such as `../public-homepage/PublicHomepage.html` and `../blog-search/BlogSearchResults.html`.

There are **309 internal anchor/form references** across the screens. The route destinations are recognisable, but those destinations do not exist at the paths used in the raw ZIP. This means the raw extracted files are not a coherent, navigable static website.

**Fix applied in the companion preview ZIP:** the 19 screens have been placed into the route folders and filenames already referenced by the HTML. A root `index.html` opens the public homepage. The team-settings URL is an alias to the existing Company Onboarding, Team & Analytics screen because no distinct team-settings screen was exported.

### P1 — No production backend or real authentication

The export contains no Firebase or Supabase integration, API calls, database schema, server endpoints or auth state listener. The login/verification, user-role flows, company representative verification, Admin access restrictions, MFA, and permissions are visual/prototype flows only.

**Implication:** Hiding the Admin link in the interface is not security. A real application must enforce role checks and data access in server-side rules/API policies before launch.

### P1 — Company answers and collective questions are prototype-only

The company response form prevents normal submission and updates the UI to a demo status such as `Published (Demo Preview)`. Investor join/upvote/follow actions change page text/counters locally. No persistent shared question record, unique investor count, duplicate detection service, company notification or response distribution exists in this export.

### P1 — Company Page Builder is not connected to a real publishing workflow

The builder and preview UI exist, but company branding approvals, image storage, authorised representative checks, moderation and publishing are not backed by persistent storage or server-side validation.

### P1 — Blog CMS is not connected to a content database

The Admin Blog Management screen contains workflow statuses and buttons. Several actions explicitly display demo/local-session messages, such as saving a draft locally in the prototype session, publishing a demo article and scheduling a demo publication. No CMS API, database, media storage, scheduler or SEO publishing integration exists.

### P2 — External CDN dependencies

All 19 pages load Tailwind CSS from `cdn.tailwindcss.com` and fonts/icons from Google Fonts. The HTML also embeds SVG data URIs for the logo/graphic assets. The preview therefore needs an internet connection for the expected styling and fonts; it is not fully self-contained/offline.

### P2 — Reusable component library is not included

The design-system Markdown references a `components/` folder with component sticker-sheet files, but the ZIP does not contain that folder. Each screen includes its own copy of the design tokens and page scripts, so shared components are not yet packaged as reusable source files.

### P2 — One accessibility gap

The follow-up question/comment text input on the Question Details screen lacked an explicit label/ARIA name. This is fixed in the companion route-corrected preview package.

### P2 — SEO canonical URLs need production confirmation

The blog exports include canonical URLs under `https://askholder.in/insights...`. Confirm that the domain and final URL structure are owned, deployed and correct before public launch. Do not publish these canonical references against a placeholder or undeployed domain.

## Insights-specific review

- The featured article section **is present** in the exported Insights Homepage HTML. If it did not appear in Stitch's visual preview, that is a Stitch canvas/prototype rendering discrepancy to check in the live project; the HTML export includes a `FEATURED` hero and article headline.
- Clicking or focusing the search input itself does not have a navigation handler. The search form submits only when the search button/Enter is used and a non-empty query is provided.
- The homepage search submits to the Blog Search Results route with the query parameter.
- The Blog Search Results screen contains client-side filtering over a small set of preloaded sample article cards. It is not a live CMS/database search.
- The search route works in the companion static preview because route-compatible paths have been added; it does not work directly from the raw ZIP folder structure.

## Theme and brand review

The exported CSS contains:

- Primary navy `#01193E`.
- Amber `#F3A53D`.
- Slate `#64676F`.
- Light surfaces and white.
- Dark theme surfaces mapping to black `#000000`, charcoal `#151515`, white text and amber accent.

No purple/violet theme tokens were found in the shared design-system palette. The light theme does use very pale cool blue-grey surface tokens; these are neutral structural surfaces rather than purple accent elements.

## Recommended build order after design freeze

1. Create one integrated application project (React/Next/Vite or another supported app scaffold) rather than deploying 19 standalone HTML files as the production site.
2. Implement authentication and server-side role-based access before exposing investor, company or admin workspaces.
3. Implement the database model for users, companies, company memberships, questions, question participants, upvotes, responses, response revisions, follows, notifications and moderation events.
4. Implement exact-duplicate and suggested semantic-duplicate workflows, with moderator approval and an audit trail.
5. Implement company response drafting, internal approvals, publishing, notification fan-out and public response history.
6. Implement company-page branding storage, review/approval and platform-controlled templates.
7. Implement the blog CMS with persistent drafts, editorial approval, publication scheduling, SEO fields and revision history.
8. Implement compliance readiness records, grievance routing, consent/privacy workflows and security/audit logging with legal review of applicability.
9. Run real browser tests on desktop and mobile against the connected application, including accessibility, performance and security tests.

## Deliverables

- `ASKHolder_Static_Preview_RouteFixed.zip`: a navigation-friendly static preview with route paths matching the exported links.
- This report: findings and implementation recommendations.

**Important:** The companion ZIP repairs the static preview's navigation packaging. It does not turn the prototype into a production-ready or backend-connected application.
