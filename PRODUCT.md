# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Developers/webmasters at a college or university who are building or
maintaining their own club-and-event wiki or site (typically Docusaurus-based,
following this library's origin project) and want to drop in pre-built,
animated hero components instead of designing motion from scratch. They
evaluate the library via the live showcase — including its "try your own
colors" customizer — before adopting it into their own site.

## Product Purpose

Gives any college/university club-and-event wiki a ready-made set of
animated hero components, carousels, and shared UI primitives, so a school
doesn't need in-house motion-design work to get a polished, activity-specific
hero per club. Extracted from a real production Docusaurus wiki
(Sai University's) into a standalone, MIT-licensed package so other schools
running a similar site can reuse it directly.

## Positioning

Purpose-built for the college/club-wiki use case — specifically the
Docusaurus-style club-and-event wiki this was extracted from — not a generic
icon/animation library retrofitted to fit. Two things a competitor can't
copy just by shipping more icons:

- **Per-club motion**: each of the 23 heroes is built around that club's
  actual activity (a growing stem, orbiting electrons, a filling shelf), not
  a shared spinning-icon template re-skinned per club.
- **Shared systems, not 23 one-offs**: one playback rule (`useIntroMotion` —
  animate on arrival, go still on interaction, replay on click,
  reduced-motion respected) and one accent system (`useClubAccent` — per-club
  color by default, one-variable "unified mode" swap) that every hero and any
  future hero plugs into, rather than each component reinventing its own
  lifecycle/color logic.

## Operating Context

- Installed via `npm install github:ChargingTrex/campus-club-ui` (not yet on
  the npm registry) into a React + Tailwind site; peer deps are `react`,
  `react-dom`, `framer-motion`, `lucide-react`.
- Components are plain `.jsx`/`.js` files under `src/lib/` — copy-paste-able
  individually, not tied to this repo's own build step.
- This repo is two things at once: `src/lib/` (what consumers install) and
  `src/App.jsx` + `src/showcase/` (the live showcase site, not installed by
  consumers) — a change to one does not necessarily belong in the other.
- `tokens.css` (`--ds-*` design tokens + the `--club-accent` bridge) and
  `carousels.css` (BEM-style classes for the three carousel components,
  which need a fixed-height positioned ancestor Tailwind utilities alone
  don't guarantee) are the two deliberate exceptions to "use Tailwind
  utilities, not custom CSS."
- Originally built for, and still meant to serve, Docusaurus-based
  college/club wikis specifically — this repo's own showcase runs on Vite,
  but the components carry no Docusaurus/Infima dependency (confirmed: the
  accent bridge was deliberately decoupled from Infima's `--ifm-*` tokens
  during extraction — see `docs-internal/scholar-design-system.md`).

## Capabilities and Constraints

- 18 club heroes + 3 fest heroes + Library + Archives = 23 total animated
  hero components, 3 photo carousels (Fade/Coverflow/Stack), a `ClubContact`
  card, `Book`/`Shelf` SVG primitives, and a 3-state `ThemeToggle`.
- Every hero must call `useIntroMotion()` itself (no reinventing play/pause/
  replay per hero) and, if it has a per-club accent, `useClubAccent(slug)`
  with the slug registered in `clubAccents.js`.
- Heroes render at their natural ~560px+ width; they are not designed to
  adapt their own layout to a narrow container (the showcase scales them
  down via CSS transform instead).
- No hardcoded Sai-University-specific copy in library components — club/
  event text comes in via props with sensible defaults, so the library stays
  usable by any college.
- `npm run build` must succeed and `npm run lint` (oxlint) must pass before
  any change ships; there is no test suite yet, verification is manual via
  `npm run dev`.
- MIT licensed, deliberately permissive so any college can adopt without
  restriction.

## Brand Commitments

- Name: **campus-club-ui**. License: MIT (keep copyright notice).
- Design system name **"Scholar"** — brand blue primary (`#3b6af5`), warm
  orange secondary (`#f77f0e`), "Emerald Ivy" accent (`#218a5e`); typography
  has four fixed roles (display/heading/body/mono — Playfair Display /
  Spectral / Inter / JetBrains Mono) that must not substitute for one
  another. Full provenance in `docs-internal/scholar-design-system.md`.
- Live showcase at https://chargingtrex.github.io/campus-club-ui/ is the
  canonical demonstration surface and is itself evidence the library works
  in production.

## Evidence on Hand

- Live showcase (URL above) renders every component for real, plus a
  color-scheme customizer — this is real running evidence, not a mockup.
- Source project: `ChargingTrex/collage-wiki-SAIU-archive` (private) — the
  Docusaurus wiki this was extracted from. Distilled design-system
  provenance, known open issues, and one confirmed unfixed contrast bug
  (`EntrepreneurshipHero`, WCAG AA) are recorded in
  `docs-internal/scholar-design-system.md`; re-fetch from that repo if this
  drifts, it is not committed there.
- No testimonials, adoption metrics, or case studies exist yet — do not
  fabricate any; this library has not been confirmed adopted by a second
  school yet.

## Product Principles

1. **Bespoke per club, shared under the hood.** Every hero's *visual concept*
   is unique to that club's real activity; every hero's *lifecycle and color
   behavior* comes from the same two hooks. Never let a new hero reinvent
   playback or accent logic to get a one-off effect.
2. **Portable, not framework-locked.** Nothing in `src/lib/` may depend on
   Docusaurus/Infima specifically, even though that's the origin and primary
   target use case — tokens and hooks must keep working in any React +
   Tailwind site.
3. **Generic-college by default.** No hardcoded institution name or copy in
   a shipped component; club/event specifics are props with sensible
   defaults.
4. **The showcase is a sales surface, not just a demo.** It must let a
   prospective adopter try their own school's colors before committing, and
   every registered hero must actually appear in it.
5. **Accessible by the same bar the source wiki already held itself to.**
   WCAG AA contrast (4.5:1 normal text / 3:1 large text) is binding, not
   aspirational — carried over from a real audit in the source project, with
   one known unfixed violation tracked in
   `docs-internal/scholar-design-system.md`.

## Accessibility & Inclusion

WCAG AA is a binding constraint (confirmed): minimum 4.5:1 contrast for
normal text, 3:1 for large text, `prefers-reduced-motion` respected by every
animated component (already implemented via `useIntroMotion` /
`useCarouselAutoplay`). Known open violation: `EntrepreneurshipHero.jsx`
lines 53/74/108/129 still color fixed-dark-card fills with
`var(--club-accent)` instead of `accent.dark`, dropping light-mode contrast
as low as ~1.77:1–2.98:1 (see `docs-internal/scholar-design-system.md` for
detail) — flagged as follow-up work, not yet fixed.
