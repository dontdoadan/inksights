# INKSIGHTS Brand Source-of-Truth Changelog

## 2026-12-29 — Direction C Extra bold & round + Number style A canonical (v3.2.0)

Status: ACTIVE

- Daniel Hughes approved Direction C (22:37 GMT): full-pill three-bar logo, bar width 76 units, gap 8, radius 38, Gap 36, navy `#0D213C` / white / black, 22% avatar/favicon inset, one-bar-width clear space. Supersedes the slightly-rounded monochrome mark approved earlier on 29 December 2026.
- Number style A approved: Poppins Bold refined for display/KPI/price numbers — true 700, tabular/lining, −0.02em, £/% at 62%, decimal fraction at 78%, units at 62%.
- Website updated to match: logo assets at the existing `public/brand/logo-v3/` paths, favicon, apple-touch icon and OG image replaced with Direction C geometry; inline hero/CTA icon geometry updated; radii 8/16/24/32/40/pill (cards 32px); heading scale display 64 / H1 44 / H2 34 / H3 24 (Poppins 700, `clamp()`); pill buttons 16×32px padding, 56px minimum height; 48px touch targets; icon stroke 2.75; thicker lines/data strokes; 3px focus outline.
- Copy, offers, prices (£249 / £395 founding then £595 / £99), CTA destinations, enquiry-only audit behaviour, forms, analytics, consent and routes/redirects unchanged. No checkout re-enabled and no Stripe links added.

## 2026-12-29 — Monochrome logo approved as active brand style

Status: ACTIVE

- Daniel Hughes approved the navy `#0D213C` single-colour bold slightly-rounded logo (Gap 36 spacing, 22% avatar inset, one-bar-width clear space) as the website branding.
- White version on dark surfaces, navy on light; mint `#00E5D1` is a UI accent only, never in the logo; teal gradient logo retired from the website.
- Copy, offers, prices, CTA destinations, checkout links, analytics and forms unchanged.

## 2026-09-23 — Production website promoted to visual authority

Status: ACTIVE

- Established `https://getinksights.co.uk` and the production implementation in `dontdoadan/inksights` as the canonical visual source of truth.
- Recorded baseline production commit `068f9b1e3b1a4d277102cbc63050d4934270d507`.
- Canonicalised current production colour tokens, Poppins typography, dark/light surface model, three-bar identity and interaction language.
- Defined brand guides, Figma files, PDFs, templates and collateral as derived outputs.
- Defined conflict rule: production wins unless production is explicitly recorded as defective.
- Historical brand systems remain available for lineage but must not silently override CURRENT.

## 2026-09-24 — Official Logo Kit v3 applied to production

Status: ACTIVE

- Promoted `INKSIGHTS_Full_Logo_Kit_v3.zip` as the official logo source for production use.
- Added dedicated dark-surface, light-surface, monochrome, standard-icon and micro-icon variants under `public/brand/logo-v3/`.
- Updated header, footer, shared page heroes, CTA brand accents, homepage light/dark applications and favicon to use the new system.
- Recorded production baseline commit `d0f1461d814c95a13dba2220aab6bd98475ab67b`.
- Preserved the existing colour, typography, 70/30 surface balance, interaction system and commercial functionality.
