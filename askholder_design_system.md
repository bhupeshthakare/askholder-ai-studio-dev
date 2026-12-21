---
name: "ASKHolder Institutional Design System"
description: "An institutional-grade fintech design system for ASKHolder, India's investor engagement platform connecting retail and institutional shareholders with publicly listed companies."
---

## Overview

ASKHolder ("Your Voice. Their Answers.") is an institutional-quality Indian investor engagement platform. The design system conveys authority, regulatory clarity, and editorial restraint. It avoids retail trading tropes—no candlesticks, bulls, coins, or decorative gradients—in favor of crisp typographic hierarchy, generous whitespace, hairline structural borders, and disciplined use of Investor Navy (`#01193E`) and Signal Amber (`#F3A53D`).

The visual style blends **Corporate Modernism** with **Editorial Minimalism**: pure white surfaces for primary reading and disclosures, subtle cool-slate container tiers (`#F8F9FC`, `#EEF0FA`) for structural separation, and high-contrast Manrope typography with `tabular-nums` for financial figures, shareholding counts, and NSE/BSE identifiers.

## Colors

The palette preserves ASKHolder's official brand identity verbatim while providing contrast-compliant semantic roles and tonal surfaces for dense financial Q&A, company profiles, and governance workflows.

- **Investor Navy (`#01193E`):** Core brand identity, primary actions, active navigation, and primary headings.
- **Signal Amber (`#F3A53D`):** Reserved sparingly for official verification highlights, speech-bubble accents, and high-priority status indicators. Never used as a decorative flood.
- **Slate Grey (`#64676F`):** Brand tagline, metadata labels, and secondary structural cues.
- **Pure White (`#FFFFFF`):** Primary reading surface and reverse-space on navy headers.

```yaml
colors:
  investor-navy: "#01193E"
  signal-amber: "#F3A53D"
  slate-grey: "#64676F"
  pure-white: "#FFFFFF"
  primary: "#01193E"
  on-primary: "#FFFFFF"
  primary-container: "#D8E2FF"
  on-primary-container: "#01193E"
  secondary: "#F3A53D"
  on-secondary: "#2B1700"
  secondary-container: "#FFEEDF"
  on-secondary-container: "#472A00"
  surface: "#FFFFFF"
  surface-dim: "#EEF0FA"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F8F9FC"
  surface-container: "#EEF0FA"
  surface-container-high: "#E0E2EB"
  on-surface: "#01193E"
  on-surface-variant: "#44474E"
  outline: "#64676F"
  outline-variant: "#E0E2EB"
  success: "#006D30"
  on-success: "#FFFFFF"
  success-container: "#C5FFCA"
  on-success-container: "#00210A"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD6"
  on-error-container: "#410002"
  info: "#0039B5"
  on-info: "#FFFFFF"
  info-container: "#DCE1FF"
  on-info-container: "#001551"
```

## Typography

**Manrope** is the sole primary typeface across all display, heading, body, and UI label roles, matching ASKHolder's official brand guidelines. **Source Code Pro** is paired strictly for monospace financial identifiers (NSE/BSE ticker symbols, ISIN codes, and filing reference IDs).

- Headings use **ExtraBold (800)** or **Bold (700)** with tight tracking.
- Body copy uses **Regular (400)** and **Medium (500)** at 1.5 line height for comfortable long-form reading of investor questions and official company responses.
- Brand taglines use **Medium (500)** uppercase with `0.22em` letter spacing.

```yaml
typography:
  display-lg:
    fontFamily: "Manrope"
    fontSize: 44px
    fontWeight: 800
    lineHeight: 52px
    letterSpacing: -0.8px
  display-lg-mobile:
    fontFamily: "Manrope"
    fontSize: 30px
    fontWeight: 800
    lineHeight: 36px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Manrope"
    fontSize: 36px
    fontWeight: 800
    lineHeight: 42px
    letterSpacing: -0.6px
  display-md-mobile:
    fontFamily: "Manrope"
    fontSize: 26px
    fontWeight: 800
    lineHeight: 32px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Manrope"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Manrope"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Manrope"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Manrope"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Manrope"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Manrope"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Manrope"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Manrope"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Manrope"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Manrope"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.4px
  tagline:
    fontFamily: "Manrope"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 2.4px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

Desktop screens use a **1280px max-width structured grid** with a persistent 240px navigation rail on authenticated dashboards and a clean top navigation bar on public discovery pages. Mobile screens (`390px`) collapse multi-column grids to single-column stacks with a sticky top header and a bottom navigation dock.

All spacing follows a strict **4px/8px base rhythm**. Component-internal padding stays compact (`12px`–`20px`) while section-level gaps (`24px`–`48px`) provide generous breathing room.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

ASKHolder uses **low-contrast hairline borders and tonal surface stepping** rather than heavy drop shadows. Primary cards sit on `surface` (`#FFFFFF`) framed by a 1px `outline-variant` (`#E0E2EB`) border, while secondary panels and official response callouts step onto `surface-container-low` (`#F8F9FC`) or `surface-container` (`#EEF0FA`). Modals and dropdowns use a subtle, crisp navy-tinted shadow (`0 8px 24px rgba(1, 25, 62, 0.08)`).

## Shapes

Corners are crisp and architectural—moderately rounded to feel modern and approachable without looking playful.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 10px
  lg: 12px
  xl: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is restrained, immediate, and functional. Hover states, upvote toggles, and tab switches resolve within `120ms`. Drawers, modals, and expandable official responses decelerate smoothly over `220ms`. Nothing loops or bounces.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Authoritative, transparent, and constructive. Copy reads like an institutional investor relations desk—never hype-driven or colloquial.
- **Capitalisation:** Sentence case for headings, buttons, and table headers; uppercase with wide tracking strictly for the brand tagline (`YOUR VOICE. THEIR ANSWERS.`) and compact ticker/exchange tags (`NSE: TCS`, `BSE: 532540`).
- **Action Labels:** Specific verb phrases (`Submit Question`, `Upvote (142)`, `Publish Official Response`, `Verify Representative`), never generic `OK` or `Submit`.
- **Verification & Distinction:** Always pair verification status with an explicit icon and label—`Verified Company Representative` (Investor Navy + Signal Amber check) vs. `Institutional Investor` / `Retail Shareholder`, and `Official Company Response` (framed container with filing timestamp) vs. `Community Discussion`.
- **Numbers & Dates:** Indian numbering system (`₹1,42,500 Cr`, `2.4L views`) and `DD MMM YYYY` timestamps (`14 Dec 2026`) with `tabular-nums`. All demo data is clearly marked as `Sample Data`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Alert** → `@components/alert.html` — `alert-info`
- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
