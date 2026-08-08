# 002 — MartialArtsHero: pronounced V-shaped break + flying shards

- **Status**: DONE (2026-08-08, executed directly — the dispatched executor agent hit a session limit before making any changes)
- **Commit**: feeb562
- **Severity**: MEDIUM
- **Category**: Physicality & origin / Missed opportunities
- **Estimated scope**: 1 file (`src/lib/clubs/MartialArtsHero.jsx`), no new dependencies

## Problem

`src/lib/clubs/MartialArtsHero.jsx` already breaks the board into two halves
and shows an abstract impact burst, but the break is subtle and there's no
debris. Current plank halves (lines 47-85):

```jsx
// src/lib/clubs/MartialArtsHero.jsx:47-65 — current (left half)
<motion.rect
  x="26"
  y="70"
  width="54"
  height="10"
  rx="2"
  fill={accent.dark}
  initial="rested"
  animate={state}
  style={{ transformBox: 'fill-box', transformOrigin: 'left center' }}
  variants={{
    rested: { rotate: 14, y: 6, opacity: 0.9 },
    playing: {
      rotate: [0, 0, 14],
      y: [0, 0, 6],
      transition: { duration: 1.4, times: [0, 0.5, 0.72], ease: 'easeOut' },
    },
  }}
/>
```

```jsx
// src/lib/clubs/MartialArtsHero.jsx:67-85 — current (right half, mirrored)
<motion.rect
  x="80"
  y="70"
  width="54"
  height="10"
  rx="2"
  fill={accent.dark}
  initial="rested"
  animate={state}
  style={{ transformBox: 'fill-box', transformOrigin: 'right center' }}
  variants={{
    rested: { rotate: -14, y: 6, opacity: 0.9 },
    playing: {
      rotate: [0, 0, -14],
      y: [0, 0, 6],
      transition: { duration: 1.4, times: [0, 0.5, 0.72], ease: 'easeOut' },
    },
  }}
/>
```

At 14°/-14° the two halves barely tip — the outer ends rest on the support
blocks and the inner (broken) ends droop only slightly, so the composite
silhouette doesn't read clearly as a V. The only debris today is the
abstract line-spoke impact burst (lines 87-109) — five straight strokes
radiating from the contact point, not physical fragments. The ask: make the
break unmistakably form a V, and add actual shard fragments breaking off at
impact, distinct from the existing spoke burst (keep the spokes — they're
the "flash" of impact; shards are separate, physical debris).

## Target

**Plank halves** — same pivot points (already physically correct: each
half's outer edge stays anchored at its support, the inner/broken edge
droops under gravity), rotation and droop amplified so the two inner tips
converge low and center, reading as a clear V:

```jsx
/* target — left half */
variants={{
  rested: { rotate: 34, y: 10, opacity: 0.9 },
  playing: {
    rotate: [0, 0, 34],
    y: [0, 0, 10],
    transition: { duration: 1.4, times: [0, 0.5, 0.72], ease: 'easeOut' },
  },
}}
```

```jsx
/* target — right half (mirrored) */
variants={{
  rested: { rotate: -34, y: 10, opacity: 0.9 },
  playing: {
    rotate: [0, 0, -34],
    y: [0, 0, 10],
    transition: { duration: 1.4, times: [0, 0.5, 0.72], ease: 'easeOut' },
  },
}}
```

Only the `rotate` and `y` numeric values change (14→34, 6→10) in both the
`rested` and `playing` variants, on both halves. Nothing else about these
two `motion.rect` elements changes.

**Shards** — four small triangles, hand-placed (not `Math.random()`, matching
this project's established convention — see `docs-internal/animation-caveats.md`'s
note on `TuringitesHero`'s seeded, non-random board) at the break point,
popping out and falling/rotating outward during the same impact window the
existing burst uses (times `0.48`–`0.56` of the 1.4s timeline), continuing to
drift and fade slightly past it (through `0.9`) so they visibly fall rather
than just flash. Add this new `motion.g` as a sibling immediately after the
existing impact-burst `motion.g` (which ends at line 109), inside the same
`<svg>`:

```jsx
{/* Shard fragments — physical debris breaking off at impact, distinct from
    the abstract burst above. Each shard is hand-placed with its own
    trajectory (not randomized) so the spray is deliberate, not noisy. */}
<motion.g fill={accent.dark} initial="rested" animate={state}>
  {/* Shard A — up-left */}
  <motion.path
    d="M -3,-2 L 3,-1 L 0,3 Z"
    variants={{
      rested: { opacity: 0, scale: 0.6, x: 80, y: 66, rotate: 0 },
      playing: {
        opacity: [0, 0, 1, 1, 0],
        scale: [0.6, 0.6, 1, 0.9, 0.8],
        x: [80, 80, 69, 62, 58],
        y: [66, 66, 53, 44, 38],
        rotate: [0, 0, 84, 140, 168],
        transition: { duration: 1.4, times: [0, 0.48, 0.56, 0.72, 0.9], ease: 'easeOut' },
      },
    }}
  />
  {/* Shard B — up-right */}
  <motion.path
    d="M -3,-2 L 3,-1 L 0,3 Z"
    variants={{
      rested: { opacity: 0, scale: 0.6, x: 80, y: 66, rotate: 0 },
      playing: {
        opacity: [0, 0, 1, 1, 0],
        scale: [0.6, 0.6, 1, 0.9, 0.8],
        x: [80, 80, 92, 100, 106],
        y: [66, 66, 55, 48, 44],
        rotate: [0, 0, -66, -110, -132],
        transition: { duration: 1.4, times: [0, 0.48, 0.56, 0.72, 0.9], ease: 'easeOut' },
      },
    }}
  />
  {/* Shard C — down-left, falls past the board line */}
  <motion.path
    d="M -3,-2 L 3,-1 L 0,3 Z"
    variants={{
      rested: { opacity: 0, scale: 0.6, x: 80, y: 66, rotate: 0 },
      playing: {
        opacity: [0, 0, 1, 1, 0],
        scale: [0.6, 0.6, 1, 0.85, 0.7],
        x: [80, 80, 66, 56, 50],
        y: [66, 66, 74, 84, 96],
        rotate: [0, 0, 120, 200, 250],
        transition: { duration: 1.4, times: [0, 0.48, 0.56, 0.72, 0.9], ease: 'easeOut' },
      },
    }}
  />
  {/* Shard D — down-right, falls past the board line */}
  <motion.path
    d="M -3,-2 L 3,-1 L 0,3 Z"
    variants={{
      rested: { opacity: 0, scale: 0.6, x: 80, y: 66, rotate: 0 },
      playing: {
        opacity: [0, 0, 1, 1, 0],
        scale: [0.6, 0.6, 1, 0.85, 0.7],
        x: [80, 80, 94, 104, 112],
        y: [66, 66, 72, 80, 90],
        rotate: [0, 0, -96, -160, -198],
        transition: { duration: 1.4, times: [0, 0.48, 0.56, 0.72, 0.9], ease: 'easeOut' },
      },
    }}
  />
</motion.g>
```

Note: `x`/`y` here are animated as absolute position keyframes (not a
delta), because each shard's local path (`d="M -3,-2 L 3,-1 L 0,3 Z"`) is
already centered on its own local origin — Framer Motion translates the
element by the `x`/`y` motion values on top of that local geometry, so the
first three keyframes value (`80`/`66`, the impact point) is the shard's
resting position at the break, and later keyframes move it outward. This
matches the existing burst `motion.g`'s pattern of driving position via
transform values rather than editing the raw path `d`.

## Repo conventions to follow

- Hand-placed, non-random fragment/particle positions — see the note above and `AstronomyHero`'s hand-placed constellation stars (`docs-internal/HEROS.md`: "Hand-placed rather than random so the constellation actually resolves into a recognizable shape").
- `times` arrays paired with `duration` on a shared per-hero timeline (every existing animated element in this file already uses `duration: 1.4` with its own `times` array) — the shards must use the same `duration: 1.4` and land their keyframes on times that line up with the existing impact window (`0.48`/`0.56`, matching the burst `motion.g` at line 99), not an independent clock.
- `style={{ transformBox: 'fill-box', transformOrigin: 'center' }}` is this file's existing pattern for scaling/rotating shapes around their own center (used on the impact burst, line 102) — not required here since the shards' `d` is already centered at their own local origin, but do not add a conflicting `transformOrigin` that would change the pivot.
- `fill={accent.dark}` on a wrapping `motion.g` (rather than repeating `fill` on every child) is not yet used elsewhere in this file, but is the correct, minimal way to color four identical-color shards once — a legitimate small deviation, not a new pattern to relitigate.

## Steps

1. In `src/lib/clubs/MartialArtsHero.jsx`, in the left-half `motion.rect`'s `variants` (around line 57-64), change `rotate: 14` → `rotate: 34` and `y: 6` → `y: 10` in `rested`, and `rotate: [0, 0, 14]` → `rotate: [0, 0, 34]` and `y: [0, 0, 6]` → `y: [0, 0, 10]` in `playing`. Leave `transition` (duration/times/ease) unchanged.

2. In the right-half `motion.rect`'s `variants` (around line 77-84), make the mirrored change: `rotate: -14` → `rotate: -34` in `rested` and `rotate: [0, 0, -14]` → `rotate: [0, 0, -34]` in `playing`; `y: 6` → `y: 10` and `y: [0, 0, 6]` → `y: [0, 0, 10]` in both, same as step 1.

3. Immediately after the existing impact-burst `motion.g` closes (after the line matching `</motion.g>` that follows the five `<path d="M 80,58 L ...">` spoke elements, i.e. right before the closing `</svg>`), insert the new shard `motion.g` block exactly as written in Target, with all four shards.

4. Re-read the file once both edits are in and confirm the closing tag structure is still valid (one `</svg>` closing the whole viewBox, the new shard block sits as a sibling of the burst block, both inside the `<svg>`, both before the striking-hand `motion.div` which lives outside the `<svg>` entirely — do not nest the new block inside the burst `motion.g` or inside the plank rects).

## Boundaries

- Do NOT change the support-block `<rect>` elements (lines 42-43), the impact-burst spokes' own geometry or timing (lines 87-109), or the striking-hand `motion.div` (lines 113-128).
- Do NOT change the shared `duration: 1.4` timeline to a different length — the hand, burst, planks, and new shards must all stay synchronized to the same 1.4s sequence.
- Do NOT introduce `Math.random()` for shard placement or timing.
- Do NOT add a new dependency (no particle library) — four hand-authored `motion.path` triangles is the full scope.
- If the plank `motion.rect` variants or the impact-burst `motion.g`'s closing structure you find don't match what's quoted above (file has drifted since commit `feeb562`), STOP and report instead of improvising.

## Verification

- **Mechanical**: `npm run build` (expect: succeeds) and `npm run lint` (expect: no new warnings).
- **Feel check**: run `npm run dev`, find the Martial Arts Club hero card, click to trigger/replay, and confirm:
  - The two plank halves now clearly form a V — both inner (broken) tips visibly converge low and near the center, not just a slight tilt.
  - Both halves still visually rest on their support blocks at the outer edge (the pivot end should not appear to float or detach from its support).
  - Four small shard triangles pop out from the impact point at the same moment as the existing burst spokes, then continue drifting outward/downward and fading — they should read as separate debris, not as more spokes.
  - In DevTools' Animations panel, set playback to 10% and confirm the shards' pop-out lines up with the burst's flash (same `0.48`–`0.56` window) rather than firing early or late.
  - Nothing overlaps the heading/subtitle text in the left column at any point in the sequence.
  - Toggle `prefers-reduced-motion` (Rendering panel) — confirm this hero still respects the existing reduced-motion contract from `useIntroMotion` (rested state shown immediately, no animation) since no changes here touch that hook.
- **Done when**: the break unambiguously reads as a V shape, four shards fly out and fall away as visible debris in sync with the existing impact beat, and the build/lint checks above pass clean.
