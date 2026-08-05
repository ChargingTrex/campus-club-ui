# Animation & transitions — improvement plan

A working doc, not a finished spec — read it, argue with it, cross things
off. Grounded in what's actually in `src/lib/` today (file names, real
values, real counts), not generic animation advice. Goal: take an already
good motion system (see "What's already high standard" below — don't redo
any of this) the rest of the way to something with zero accidental drift.

## What's already high standard — don't relitigate

- **One playback rule, one place.** Every hero calls `useIntroMotion()` and
  nothing reimplements play/pause/replay/reduced-motion itself. That's the
  right architecture and the rest of this doc leans on it rather than
  fighting it.
- **`prefers-reduced-motion` is respected everywhere** — heroes, both
  carousel hooks, `ThemeToggle`. Verified, not assumed.
- **Keyboard operability** — `useIntroMotion`'s `hoverProps` now gives every
  hero a real Enter/Space activation path (fixed in the last audit pass;
  deliberately without `role="button"` since some heroes nest a real
  `<button>` and button-in-a-button is invalid ARIA).
- **Per-hero choreography is bespoke on purpose.** Each hero's timing tells
  a specific small story (idea → money → growth; bulb fades as a currency
  mark takes over; a git graph plots itself). Don't try to force these onto
  a shared duration scale — that would flatten the thing that makes each
  hero distinct. The recommendations below target the *infrastructure*
  around the choreography, not the choreography itself.
- **`ease: 'linear'` only shows up on genuinely infinite loops** (orbits,
  arcade chase, a ticking marquee) — exactly where the 12-principles rule
  says linear is correct, never on a one-shot transition.
- **Carousel autoplay is WCAG 2.2.2-correct**: pauses on hover, no autoplay
  at all under reduced motion, a visible pause/play control whenever
  autoplay is on. Nothing to add here.

## Priority 1 — shared infrastructure (fix once, benefits everywhere)

### 1a. No off-screen pause for anything that loops indefinitely

Two independent timers currently run forever once started, regardless of
scroll position:

- **`useIntroMotion`**: 6 heroes loop indefinitely once playing — Science
  (orbits), Gaming (arcade chase), Art (color-cycle stroke), Music/Dance
  (waveform pulses), Oratory (rings), Film (projector advance). The "go
  still on scroll" rule stops *new* heroes from starting once you've
  scrolled past 24px, but a hero that was already looping when you started
  scrolling keeps looping — there's no observer that says "this one's now
  off-screen, stop it." (The `IntersectionObserver` already in the hook is
  for something else — `playOnVisible`'s one-shot "start the intro when this
  scrolls into view," not an ongoing visibility-pause. Worth being precise
  about this distinction in code comments too, since it reads like the same
  concern at a glance.)
- **`useCarouselAutoplay`**: the `setInterval` driving autoplay has no
  visibility gate either. All three carousels on the showcase page
  (`CarouselGallery`) run `autoplay autoplayInterval={4000}` — three
  independent 4-second timers ticking forever, on a page where at most one
  carousel is likely to be in the viewport at a time.

**Recommendation**: one shared visibility utility both hooks call into —
e.g. `useOffscreenPause(ref)` returning a boolean, built once, imported by
both. Matches this project's own stated convention (see `PRODUCT.md`: "Do
reduced-motion, hydration, and off-screen behavior once in the shared
hooks — never per component") — this is that principle applied to a gap it
hasn't reached yet. Scope it to the ~6 looping heroes and the 3 carousels;
the other 17 heroes already stop on their own once the intro finishes, so
they don't need this.

### 1b. All 23 heroes start their intro simultaneously on the showcase page

`HeroGallery` mounts every hero in `CLUB_HEROES` + `FEST_HEROES` +
`OTHER_HEROES` unconditionally — no virtualization, no lazy mount. Since
`useIntroMotion` starts playing at mount whenever `scrollY <= 24`, loading
the showcase's Heroes section means **23 separate Framer Motion sequences
start on the same frame**, most of them for a hero that isn't even in the
viewport yet.

**Recommendation**: gate each `HeroCard`'s mount (or just its `isPlaying`)
behind the same "has this card actually scrolled into view" check that
`playOnVisible` already implements for below-the-fold heroes elsewhere —
this is the showcase reaching for a capability the hook already has, not a
new capability to build. Cheap win, directly reuses 1a's fix.

### 1c. No shared motion-tokens module on the JS side

`tokens.css` has `--ds-transition-fast: 150ms` / `--ds-transition-base:
250ms` for CSS transitions, but every hero's Framer Motion animation is
JS, and JS has no equivalent shared file. The result, measured directly:

```
ease: [0.34, 1.4, 0.64, 1]   ×2   ease: [0.4, 0, 0.3, 1]   ×2
ease: [0.34, 1.3, 0.64, 1]   ×1   ease: [0.4, 0, 0.2, 1]   ×2
ease: [0.34, 1.15, 0.64, 1]  ×1   ease: [0.22, 1, 0.36, 1] ×1
```

Three near-identical "overshoot/back-ease" curves and two near-identical
"decelerate" curves, each hand-typed slightly differently per file. Some of
that variance may be deliberate (a bigger overshoot for a punchier beat),
but there's no way to tell drift from intent when every value is a bare
literal with no name.

Same story on the interaction layer specifically — the durations meant to
read as "quick UI feedback" (as opposed to cinematic beats) cluster at
`0.3`/`0.4` (300ms/400ms), which doesn't actually match either CSS token
(150ms/250ms) despite serving the same role.

**Recommendation**: `src/lib/motionTokens.js` exporting named constants —
at minimum an `EASE` object (consolidate the two decelerate variants to one,
keep at most two named overshoot tiers if the intensity difference is real
and intentional, drop the third), and a `SPRING` object for the three spring
configs currently duplicated as literals (`ThemeToggle`'s `{400, 28}`,
`StackCarousel`'s `{300, 30}`, `CoverflowCarousel`'s `{260, 25}` — decide
whether Coverflow and Stack should feel identical or are deliberately
different, then name whichever answer is true instead of leaving it
ambiguous). Leave the *cinematic* per-hero durations (the long tail of
`1.4`/`1.6`/`1.8`/`2.0`/`2.4`/`2.6`/`3.2`/`3.4`s values, each used once or
twice) exactly as they are — those are content, not infrastructure.

## Priority 2 — consistency polish

- **Decide the interaction-layer duration scale on purpose.** Either move
  the JS-side "quick feedback" transitions to literally match the CSS
  tokens in seconds (`0.15`/`0.25`), or keep a deliberately different
  JS scale and say why in `motionTokens.js`'s own comment (Framer
  transitions often cover more visual change than a CSS hover swap, so a
  slightly longer number isn't automatically wrong) — either is fine, an
  unexamined coincidence isn't.
- **Carousel spring family.** `CoverflowCarousel` (260/25) and
  `StackCarousel` (300/30) are close enough that the difference reads as
  imprecision rather than a chosen distinction, given they're siblings in
  the same three-carousel set. Worth a five-minute look in the browser
  side by side.

## Priority 3 — write it down once it's decided

Once 1c and the Priority 2 calls are made, put them in one place a future
contributor can read instead of reverse-engineering from 23 files:
`docs-internal/MOTION.md` (or fold into `CONTRIBUTING.md`) covering: the
playback rule, the reduced-motion contract, the off-screen-pause contract
once 1a lands, and the named `EASE`/`SPRING`/duration constants from
`motionTokens.js` with one sentence each on when to reach for which. This
repo already has a precedent for exactly this kind of file (see how the
source wiki tracks open motion decisions in its own
`docs-internal/animation-caveats.md`) — same idea, scoped to this repo's
own future work instead of imported context.

## Explicitly out of scope

- Rewriting any individual hero's choreography. Nothing here is a complaint
  about a specific hero's animation quality — the per-hero work already
  reads as intentional and well-crafted (see 12-principles pass in the last
  audit: correct entrance easing, springs used for overshoot rather than
  eased duration, staggers ≤50ms, one focal point per beat).
  `FashionHero`'s hand-authored paths and `LiteraryHero`'s font-mask reveal
  are known, disclosed simplifications (see
  `docs-internal/scholar-design-system.md`), not animation-quality bugs.
- Adding motion where none exists today (scroll-triggered section reveals
  on the showcase page, success micro-transitions on `Reset`/`Replay`).
  These are legitimate options, not gaps — the direct, immediate visual
  result of clicking Reset/Replay already *is* the feedback, and the
  frontend-design principle to weigh here is "an orchestrated moment lands
  harder than scattered effects," not "more animation is always better."
  Only pick these up if there's a specific moment identified as flat in
  practice, not preemptively.

## Suggested order

1. `motionTokens.js` (1c) — do this first; 1a's new pause hook and any
   Priority 2 cleanup should be written against it, not before it.
2. Shared off-screen pause hook (1a), wired into the 6 looping heroes +
   `useCarouselAutoplay`.
3. Gate `HeroGallery`'s mounts on visibility (1b) — trivial once 1a's
   visibility utility exists.
4. Priority 2 decisions, made and named in `motionTokens.js`.
5. `docs-internal/MOTION.md` (Priority 3), written from what 1–4 actually
   decided, not drafted speculatively beforehand.
