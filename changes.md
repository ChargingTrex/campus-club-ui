# Changes

Running log of notable changes to this repo, newest first. Not a formal
semver changelog (this isn't published to npm yet) — a plain record of what
changed and why, in enough detail that "why is this different now" doesn't
require digging through commit history.

---

## 2026-08-11 — Three new club heroes: Chess, Pugwash, Sports

**Base commit**: `63c0019`. Adds `ChessHero.jsx`, `PugwashHero.jsx`, and
`SportsHero.jsx` under `src/lib/clubs/`, wired into `heroRegistry.js` and
`clubAccents.js` (Slate/Olive/Gold), with counts updated in `App.jsx` and
`README.md` (18 → 21 club heroes, 23 → 26 total). `docs-internal/HEROS.md`
gained matching entries for all three, in the same voice/detail level as
the original 18.

- **Chess Club** — a real short game: a pawn opens, a knight travels a true
  two-segment L to capture an enemy pawn, then delivers check and the king
  topples. **Caught and fixed a real bug during review**: the king's first
  placement was a (2,2) offset from the knight's landing square, which is a
  diagonal jump, not a legal knight move (valid offsets are (1,2)/(2,1))
  — so the "check" wasn't actually check. Verified by computing the offset
  directly rather than eyeballing the board; moved the king to a genuine
  (1,2) relationship.
- **Sports Society** — went through two structurally different designs
  before landing on the current one. First built as a one-shot, build-once
  relay through four sports (football → cricket → pickleball → shuttlecock)
  using a single traveling group with crossfading children. Rebuilt at the
  requester's direction into a **continuously looping** 3-beat cycle
  (football kick → cricket-ball stump hit → shuttlecock flight → stage
  resets → repeats), dropping pickleball — joining Science's orbiting
  electrons and Turingites' Game of Life as this library's third
  continuous-loop exception to the usual play-once-and-hold rule. Along the
  way, fixed a real visual bug: the knocked-over stump was rotating through
  its two neighbors and reading as a crossed "H"; switched which stump
  falls (and which direction) so it topples clear of the others.
- **Pugwash Society** — also iterated twice on request. First paired the
  peace sign with a mushroom cloud (grounded in the club's real namesake:
  the Pugwash Conferences on Science and World Affairs were founded in 1957
  specifically to campaign against nuclear weapons); the first cloud
  version read as a tree, so it was rebuilt with a flared base ring, rising
  "smoke" rays, and an overhanging cap to match a reference mushroom-cloud
  pictogram. Removed entirely at the requester's final direction — the
  hero is now just the peace sign, centered and drawing itself alone.
- **Verification**: no `chromium-cli` or Playwright config existed in this
  repo, so each round of changes was checked with a throwaway Playwright
  script (headless Chromium, 3x `deviceScaleFactor` for legibility,
  `console --errors` equivalent via a `pageerror`/`console` listener) run
  from a temp file outside the repo, deleted after each check — not
  committed, not a permanent addition to the dev workflow.

---

## 2026-08-11 — Full showcase UX critique (`impeccable critique`)

**Base commit**: `63c0019`. No code changed yet — this is a decision log for
what a dual-assessment critique (independent design-director review +
`detect.mjs` deterministic scan, run in isolation from each other) found.
Full report persisted at `.impeccable/critique/2026-08-11T12-13-27Z__*.md`.

**Score**: 24/40 (Acceptable). Detector scan came back clean (exit 0, zero
findings, confirmed not suppressed by any config) — no structural/templated
drift in the code itself. The gap is concentrated in a few concrete,
already-diagnosed spots, not spread everywhere:

- **[P0, fixed — commit `753aa49`]** 20 of the 23 heroes' intro animations
  fired immediately on page load (`useIntroMotion.js` checks `scrollY` once
  at mount, always `0` on load) rather than waiting to scroll into view — so
  by the time a visitor reached the Heroes section, most intros had already
  finished off-screen. The fix already existed and shipped on the 3 fest
  heroes (`playOnVisible: true`); rolled it out to the other 23 (all club
  heroes plus Library and Archives — the actual hero count had grown to 26
  by fix time, three more than when the critique was written).
- **[P1, deferred]** All heroes share one identical, hardcoded
  `aria-label="Replay animation"` with no `role="button"` — a screen-reader
  user tabbing through the gallery can't tell which club is currently
  focused. Not picked up this round (user chose P0 + P2 scope only).
- **[P1, deferred]** `GeneralFestHero` still has zero focus/hover
  affordance (deliberately deferred earlier over a ring-color contrast
  failure against its gradient) — noted that the fix doesn't have to be the
  ring color specifically; a shadow/brightness hover would work without
  needing an approved ring color. Not picked up this round either.
- **[P2, fixed — commit `c901711`]** `ColorSchemeCustomizer`'s hex fields
  now show a red border + inline error text on invalid input, instead of
  failing silently. Coverflow/Stack carousels now have the same dot-row
  position indicator `ImageCarousel` already had (reused its CSS rather
  than duplicating it — the pattern is generic, not fade-specific).
- **Confirmed NOT a defect**: the Carousels section's placeholder "Photo 1"
  rectangles were flagged as a specificity/credibility gap (real content
  would read better there), not a bug — a content decision, not code to fix.

Decision: P0 and both P2s implemented; both P1s held as a documented,
deferred backlog. Re-run `impeccable critique` to check the score moved.

---

## 2026-08-06 — ArchivesHero animation pass (`improve-animations`)

**Base commit**: `feeb562`

Audited `src/lib/ArchivesHero.jsx` against Emil Kowalski's animation
principles (easing/duration, physicality, interruptibility, performance,
accessibility, cohesion — via the `improve-animations` skill). Verified a
before/after comparison live in the showcase before adopting; scaffolding
removed after review.

**Changed:**

- **Weak easing → strong curve.** The spine's pull-out motion used
  Framer Motion's bare built-in `'easeInOut'`, which the audit calls out as
  too weak for a deliberate, watched movement. Replaced with the strong
  ease-in-out curve `cubic-bezier(0.77, 0, 0.175, 1)` on both the spine's
  `y` animation and its paired year-label fade.
- **Symmetric → asymmetric out/return timing.** The pull-out and return
  were a mirrored 480ms/480ms split. Retimed to 480ms out / 400ms back —
  the pull is the deliberate beat that earns attention; the return is the
  system settling, and reads more premium when it's slightly snappier
  rather than a mirror image. (`times: [0, 0.28, 0.72, 1]` →
  `[0, 0.3, 0.75, 1]`, with the year-label's own timing shifted to match:
  `[0, 0.3, 0.7, 1]` → `[0, 0.32, 0.72, 1]`.)
- **No affordance that the hero is interactive.** The whole card is
  click-to-replay (and, as of the prior a11y pass, keyboard-activatable),
  but had zero visual signal of that — no pointer cursor, no hover state,
  no visible focus ring. Added `cursor-pointer`, a subtle `hover:shadow-md`,
  and a `focus-visible` ring (`ring-2 ring-[var(--ds-primary-500)]
  ring-offset-2`).

**Found and disclosed, not fixed here:** the missing focus-visible ring
exists on every one of the 23 heroes, not just Archives — it's a gap in
the shared `hoverProps` pattern from `useIntroMotion`, introduced when
keyboard activation was added without a matching visible-focus treatment.
Fixed on `ArchivesHero` specifically; still open everywhere else.

**Rejected during audit** (checked against the actual Framer Motion/SVG
behavior before writing a fix, not assumed): a suggestion to rewrite the
spine's `y` shorthand as a literal `transform` string for performance.
`<motion.g>` has no native SVG position attribute, so Framer already has
no faster path than composing a `transform` under the hood — the "fix"
would have been a no-op.

---
