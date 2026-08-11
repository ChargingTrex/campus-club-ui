# TODO

Outstanding, verified-current work — not a wishlist. Checked against the
actual code before being listed here; if you're picking one of these up,
re-verify it first anyway, since this file lags reality by however long
it's been since the last update (multiple people/sessions work in this
repo concurrently).

## Accessibility (from the 2026-08-11 UX critique, P1s — deferred, not forgotten)

- **All hero cards share one identical, hardcoded accessible name.**
  `useIntroMotion.js`'s `hoverProps` sets `'aria-label': 'Replay animation'`
  on every hero's root div, with no way to tell them apart. A screen-reader
  user tabbing through the Heroes gallery hears the same label 26 times in
  a row. Fix: make the label dynamic (each hero already has a display name
  in `heroRegistry.js`) — either thread a `label`/`name` option through
  `useIntroMotion(options)`, or accept the label as a prop on `hoverProps`'s
  caller side.
- **No `role="button"` on that same hoverProps div**, so some assistive
  tech may not announce it as actionable at all. Deliberately omitted
  because several heroes (Music, the fests) nest a real `<button>` inside,
  and button-in-a-button is invalid ARIA — this isn't a bug to blindly
  patch, it needs per-hero attention (or a hook option that opts out of the
  role for the heroes that need to).
- **`GeneralFestHero` still has zero click affordance** (`src/lib/fests/GeneralFestHero.jsx:124`)
  — no `cursor-pointer`, hover, or `focus-visible` ring, unlike every other
  hero. Deferred because its `rose-600→orange-500` gradient fails WCAG 3:1
  contrast against both colors the rest of the project uses for focus rings
  (`--ds-primary-500` and `white`) — computed via real OKLCH→sRGB math, not
  guessed. Needs a different signal that doesn't depend on ring color: an
  inset shadow, a brightness/scale hover, or a dark `ring-offset` band.

## Semantic HTML

- **~20+ hero components each render their own `<h1>`.** Correct when a
  hero is the only thing on a real club page (its actual intended use) —
  wrong on the showcase's `HeroGallery`, which renders all of them on one
  page alongside `App.jsx`'s own `<h1>`, giving a screen-reader user
  navigating by heading a wall of same-level h1s with no hierarchy.
  Every fix considered so far has a real cost: `role="img"` or `inert` on
  the preview both remove the showcase's own advertised "click to replay"
  interaction for assistive tech; overriding the level from outside
  (`aria-level`) can't reach into each hero's own internals without editing
  every file; converting the preview to an iframe would isolate the
  heading outline for free but is a much bigger architectural change than
  this is worth right now. The actual right fix is probably a
  `headingLevel`/`as`-style prop convention threaded through every hero,
  defaulting to `h1` for real standalone use — an API change across ~26
  files, not a quick patch. Written up in more detail in
  `docs-internal/scholar-design-system.md`.

## Motion infrastructure (see `docs-internal/animation-improvements.md` for the full writeup)

- **No shared `motionTokens.js`.** Easing curves and spring configs are
  hand-typed per file with measurable drift (three near-identical
  "overshoot" curves, two near-identical "decelerate" curves, no shared
  name for either). Do this before the next two items — they should be
  written against it, not before it.
- **No off-screen pause for anything that loops indefinitely.** Six heroes
  (Science, Gaming, Art, Music, Dance, Oratory) and all three carousels'
  autoplay timers keep running once started, regardless of scroll
  position. In practice the "go still on scroll" rule already limits real
  exposure for heroes (any scroll past 24px stops a hero's `isPlaying`),
  but the three carousel autoplay timers have no such gate at all — three
  independent 4s intervals tick forever on `CarouselGallery`'s page for as
  long as the tab stays open.

## Minor / polish

- **"Unified accent mode" persists across reloads, the custom hex values
  typed into it don't.** `useAccentMode`'s mode choice is in localStorage;
  `ColorSchemeCustomizer`'s three hex fields are component state only. A
  visitor who sets a custom color, reloads, and still has "unified" checked
  gets the *default* unified blue back, which can read as "my change
  didn't stick."
- **Fest heroes nest a real `<button>` (`FestSound`) inside their outer
  clickable card.** No `stopPropagation` was found when last checked —
  worth confirming a click on the sound toggle doesn't also trigger the
  outer card's replay.

## Content, not code

- **Carousels section demos with placeholder "Photo 1"–"5" rectangles**
  (`src/showcase/placeholderImages.js`), right after the Heroes section
  earns real credibility with hand-authored, club-specific motion. Flagged
  in the UX critique as a specificity/trust gap, not a bug — needs real (or
  at least more convincing) sample imagery, not a code fix.
- **Footer has only a one-line MIT notice and a bare GitHub link** — no
  `npm install` snippet, no link to `CONTRIBUTING.md` (which is referenced
  from inside code comments but never surfaced on the page itself), no
  peer-dependency info. A visitor who's just finished evaluating the
  showcase has to leave it entirely to find installation instructions.
