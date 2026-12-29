# INKSIGHTS Brand Source of Truth — CURRENT

Status: ACTIVE  
Authority: production implementation  
Canonical website: https://getinksights.co.uk  
Repository: `dontdoadan/inksights`  
Canonical branch: `main`  
Current brand baseline: Direction C v3.2.0, approved 29 December 2026 (see changelog; baseline commit is the merge commit of the Direction C website update)

## Authority rule

The production INKSIGHTS website is the authoritative visual identity.

Brand guidelines, Figma files, decks, PDFs, templates, social assets, reports and other design collateral are **derived representations** of the production implementation. Where a derived asset conflicts with the current production website, production wins unless the production implementation has been explicitly identified and recorded as a defect.

This rule prevents historic brand boards, superseded PDFs or isolated design files from silently overriding the live identity.

## Canonical implementation sources

The primary machine-readable sources are:

- `src/styles.css` — colour tokens, typography, dark/light surfaces, motion, gradients, interaction states and shared visual primitives.
- `public/brand/logo-v3/primary-dark.svg` — primary horizontal lockup for dark surfaces.
- `public/brand/logo-v3/primary-light.svg` — primary horizontal lockup for light surfaces.
- `public/brand/logo-v3/mono-white.svg` — monochrome lockup for restricted/dark contexts.
- `public/brand/logo-v3/icon-flat.svg` — standard three-bar icon.
- `public/brand/logo-v3/icon-micro.svg` — micro three-bar icon for small-format use.
- `public/favicon.svg` — current small-format mark.
- shared components under `src/components` — applied UI patterns.
- production routes under `src/routes` — real use of the system across public/product surfaces.

## Current core identity

### Colour

Dark system:
- Ink Deep — `#0A0F14`
- Ink — `#101B23`
- Ink Elevated / Slate — `#1F2937`
- INKSIGHTS Navy (logo) — `#0D213C`
- Signal Teal / Mint (UI accent only, never in logo) — `#00E5D1`
- Signal Teal Soft — `#70F4E6`
- Deep Teal — `#00B3A6`
- Cool Grey — `#94A3B8`
- Border — `#344957`
- Light / Foreground — `#F8FAFC`

Editorial light mode:
- Background — `#FFFFFF`
- Surface — `#F8FAFC`
- Raised neutral — `#EAF0F2`
- Foreground — `#0A0F14`
- Accessible Teal — `#00665F`
- Accessible Teal Dark — `#00554F`
- Muted text — `#475569`
- Border — `#D4DEE3`

### Typography

Canonical family: **Poppins**.  
Production weights: 400, 500, 600, 700.  
System fallbacks: `system-ui, sans-serif`.

Display/headings are bold, geometric and tightly tracked. Labels use tracked uppercase styling as a secondary navigation/taxonomy language.

### Identity assets

- Primary dark-surface lockup: `/brand/logo-v3/primary-dark.svg`
- Primary light-surface lockup: `/brand/logo-v3/primary-light.svg`
- Monochrome white lockup: `/brand/logo-v3/mono-white.svg`
- Canonical three-bar symbol: `/brand/logo-v3/icon-flat.svg`
- Micro symbol: `/brand/logo-v3/icon-micro.svg`
- Favicon: `/favicon.svg`

Approved 29 December 2026 by Daniel Hughes (22:37 GMT): **Direction C — Extra bold & round**, canonical version **v3.2.0**, superseding the earlier slightly-rounded monochrome mark approved the same day. The logo is a monochrome, single-colour, full-pill three-bar mark and wordmark: bar width 76 units, bar gap 8 units, corner radius 38 units (50% of bar width), bar heights 92/136/188 units, Gap 36 icon-to-wordmark spacing, 22% avatar/favicon inset, one-bar-width clear space. Navy `#0D213C` on light surfaces, white on dark, black `#0A0F14` for mono print. Mint `#00E5D1` is a UI accent only and never appears in the logo; no gradients in the logo. Asset paths under `public/brand/logo-v3/` are retained for stability; their contents are the Direction C system. Favicon and apple-touch icon use the 22%-inset avatar geometry; the OG image (`public/brand/og-logo.svg`) is the white C lockup centred on navy.

### Direction C geometry and type (v3.2.0)

- Radii: 8 / 16 / 24 / 32 / 40 / pill px; cards 32px.
- Headings: Poppins 700; web display 64px, H1 44px, H2 34px, H3 24px, fluid via `clamp()` for small screens.
- Pill buttons: 16px × 32px padding, 56px minimum height; touch targets at least 48px.
- Icon stroke 2.75; hairlines 1.5px, standard lines 2px, emphasis/data strokes 3px and up; focus outline 3px.
- Number style A (Poppins Bold refined, approved 29 December 2026): display/KPI/price numbers at true Poppins 700, tabular/lining figures, −0.02em tracking; £ and % symbols at 62% of the figure size, decimal fractions at 78%, units at 62%. Implemented as `.num-display` / `.num-sym` / `.num-frac` / `.num-unit` / `.num-table` in `src/styles.css` and the `FormattedNumber` component in `src/components/public-site.tsx`, which preserves the exact text/value it formats.

### Visual language

The active website system includes:
- dark intelligence canvas;
- approximately 70/30 dark-to-light surface balance;
- Signal Teal as focused signal/action, not blanket decoration;
- rounded geometry and large-radius panels;
- dot grids and subtle data grids;
- ambient teal/deep-teal radial fields;
- signal/radar visualisations;
- metric cards, rails and diagnostic/journey structures;
- restrained glow;
- pointer-following ambient light on capable devices;
- hover/click feedback;
- reveal motion;
- strong reduced-motion fallbacks;
- white editorial sections where clarity benefits from contrast.

These are part of the current INKSIGHTS visual identity where they appear as reusable production patterns.

## Brand-kit relationship

The Brand Kit must document and package the production system; it must not redefine it independently.

A valid derived brand kit should include:
1. canonical colour tokens and semantic states;
2. typography rules matching production;
3. current wordmark/mark masters or validated equivalents;
4. dark/light surface rules;
5. UI component examples taken from production;
6. interaction and motion rules;
7. data-visualisation and signal-language rules;
8. accessibility rules;
9. use-case templates;
10. version metadata that identifies the production commit used as the source.

## Conflict resolution

When two brand files disagree:

1. Check current production at `getinksights.co.uk`.
2. Check `src/styles.css` and the relevant production component.
3. Treat material matching production as CURRENT/DERIVED.
4. Treat useful historic material as REFERENCE.
5. Treat conflicting old systems as SUPERSEDED.
6. Do not modify production merely to make an old guide correct.

## Change control

A material production change to any of the following requires a new brand snapshot/changelog entry:
- logo or symbol;
- core colours;
- primary typography;
- light/dark ratio or surface model;
- major recurring component language;
- core interaction/motion grammar.

Routine page composition changes do not create a new brand version unless they introduce a reusable visual pattern.

## Safe-update rule

Brand reconciliation is documentation and packaging work unless a separate production defect has been identified. Do not change runtime behaviour, conversion flows, integrations, forms, analytics, payments, Supabase, authentication or deployment configuration as part of brand reconciliation alone.
