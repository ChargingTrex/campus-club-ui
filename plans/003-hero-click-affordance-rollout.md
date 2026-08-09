# 003 — Roll out ArchivesHero's click affordance to the remaining 22 heroes

- **Status**: DONE for 21 of 22 planned files (2026-08-09); `GeneralFestHero`
  deferred at the user's instruction (gradient card fails 3:1 against both
  allowed ring colors — see `docs-internal/animation-caveats.md` §16 for the
  exact numbers). `ScienceHero` used the documented `ring-white` fallback;
  every other hero uses `--ds-primary-500`. One correction made beyond the
  plan's letter: several heroes' rest-state shadow wasn't `shadow-xl` like
  the `ArchivesHero` exemplar (`GardeningHero`/`LiteraryHero`/`LibraryHero`
  were `shadow-md`/`shadow-sm`/`shadow-inner`), so their `hover:` shadow was
  set one step up from *their own* rest state rather than copying
  `hover:shadow-md` verbatim — doing so would have shrunk the shadow on
  hover for anything already past `shadow-md` on Tailwind's scale.
- **Commit**: f302c9f
- **Severity**: MEDIUM
- **Category**: Physicality & origin (from `improve-animations`' `find-animation-opportunities` sweep, finding #1)
- **Estimated scope**: 22 files, one `className` edit each, no new dependencies

## Problem

Every hero's outer `<div {...hoverProps}>` is a real click-to-replay target
— `useIntroMotion` wires `onClick`, `onKeyDown`, and `tabIndex: 0` onto
`hoverProps` (`src/lib/useIntroMotion.js:135-155`) — but 22 of the 23 heroes
give it zero visual affordance: no `cursor-pointer`, no hover state, no
focus ring. A mouse user has no signal these are clickable beyond stumbling
onto it; a keyboard user tabbing through the page can't see where focus
landed.

`ArchivesHero.jsx` already got this fixed in a prior pass. Its current
outer div (`src/lib/ArchivesHero.jsx:74`):

```jsx
// src/lib/ArchivesHero.jsx:74 — current, the exemplar
className="relative my-6 w-full cursor-pointer overflow-hidden rounded-2xl border border-solid border-stone-700/25 bg-stone-100/70 px-8 py-6 shadow-inner transition-shadow duration-150 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-primary-500)] focus-visible:ring-offset-2 dark:border-stone-600/20 dark:bg-stone-950/50"
```

The added classes, isolated: `cursor-pointer transition-shadow duration-150
hover:shadow-md focus-visible:outline-none focus-visible:ring-2
focus-visible:ring-[var(--ds-primary-500)] focus-visible:ring-offset-2`.

Every other hero is missing exactly this. None of the other 22 files
contain the string `cursor-pointer` or `focus-visible` anywhere.

## Target

Add the same 7 utility classes to each of the 22 files' outer div, in the
same position relative to existing classes as `ArchivesHero` (insert
`cursor-pointer` right after `w-full` or the sizing classes, insert the
`transition-shadow`/`hover:shadow-md`/`focus-visible:*` block at the end,
before any `dark:` variants). Do not reorder or remove any existing class.

**Ring color — verify per hero, do not assume.** `ArchivesHero` and the
other light-card heroes (Gardening, Literary, Library — theme-adaptive
backgrounds) are proven to work with `ring-[var(--ds-primary-500)]`
(`#3b6af5` in light mode / `#5c88ff` in dark, per `tokens.css`) since that's
exactly what's already shipped there. The 18 heroes below have a **fixed
dark card background regardless of site theme**, and `GeneralFestHero` has
a **bright warm gradient** — for both groups, `--ds-primary-500` is the
starting value to try, but the executor must actually check computed
contrast (Chrome DevTools' contrast panel on the focused element, or an
online WCAG contrast calculator with the two real hex values) against a
3:1 minimum (WCAG 2.4.11 Focus Appearance / 1.4.11 Non-text Contrast — the
relevant bar for a focus indicator, not the 4.5:1 text bar). If a specific
hero's card color fails 3:1 against `--ds-primary-500`, use `ring-white`
for that hero instead (every dark-card hero already sets `text-white` or
equivalent, so white is guaranteed available and high-contrast against a
dark fill). Flag which hero(es), if any, needed the `ring-white` fallback
in the plan status when done.

## Repo conventions to follow

- `ArchivesHero.jsx:74` is the exemplar — copy its exact class list and
  ordering, not a reinvented equivalent.
- Every hero file already imports nothing extra for this — `hoverProps` is
  already spread on the target div in all 23 files; this plan only ever
  touches the `className` string, never the props/handlers.
- Tailwind arbitrary-value syntax `ring-[var(--ds-primary-500)]` (not a
  hardcoded hex) — matches how `ArchivesHero` and the rest of this
  showcase/library already reference `--ds-*` tokens.
- `docs-internal/animation-caveats.md` and `docs-internal/HEROS.md` are the
  project's log of settled per-hero decisions — after this lands, add one
  line to `animation-caveats.md` noting the affordance rollout is complete
  and which hero(es) needed the `ring-white` fallback, following the
  existing "Status: resolved" style used for §11/§15 in that file.

## Steps

For each file below, open the exact line shown and add the 7 classes to
that `className` string, verifying the ring color per the Target section
before finalizing. Insert `cursor-pointer` immediately after `w-full` (or
after the last sizing/layout class if the file's order differs slightly);
insert `transition-shadow duration-150 hover:shadow-md
focus-visible:outline-none focus-visible:ring-2
focus-visible:ring-[var(--ds-primary-500)] focus-visible:ring-offset-2`
at the end of the string, before any `dark:`-prefixed classes.

| # | File | Line | Current card background | Ring color to verify |
|---|---|---|---|---|
| 1 | `src/lib/clubs/AnimalWelfareHero.jsx` | 50 | `bg-amber-950` (fixed dark) | `--ds-primary-500`, fallback `white` |
| 2 | `src/lib/clubs/ArtHero.jsx` | 38 | `bg-slate-900` (fixed dark) | `--ds-primary-500`, fallback `white` |
| 3 | `src/lib/clubs/AstronomyHero.jsx` | 60 | `bg-slate-950` (fixed dark) | `--ds-primary-500`, fallback `white` |
| 4 | `src/lib/clubs/DanceHero.jsx` | 44 | `bg-rose-950` (fixed dark) | `--ds-primary-500`, fallback `white` |
| 5 | `src/lib/clubs/EntrepreneurshipHero.jsx` | 34 | `bg-slate-900` (fixed dark) | `--ds-primary-500`, fallback `white` |
| 6 | `src/lib/clubs/FashionHero.jsx` | 69 | `bg-rose-950` (fixed dark) | `--ds-primary-500`, fallback `white` |
| 7 | `src/lib/clubs/FilmSocietyHero.jsx` | 57 | `bg-zinc-900` (fixed dark) | `--ds-primary-500`, fallback `white` |
| 8 | `src/lib/clubs/FossHero.jsx` | 58 | `bg-slate-900` (fixed dark) | `--ds-primary-500`, fallback `white` |
| 9 | `src/lib/clubs/GamingHero.jsx` | 61 | `bg-violet-950` (fixed dark) | `--ds-primary-500`, fallback `white` |
| 10 | `src/lib/clubs/GardeningHero.jsx` | 50 | `bg-emerald-50/50` (theme-adaptive, light) | `--ds-primary-500` (same as ArchivesHero/light-card group) |
| 11 | `src/lib/clubs/LiteraryHero.jsx` | 123 | `bg-amber-50/60` (theme-adaptive, light) | `--ds-primary-500` |
| 12 | `src/lib/clubs/MartialArtsHero.jsx` | 30 | `bg-red-950` (fixed dark) | `--ds-primary-500`, fallback `white` |
| 13 | `src/lib/clubs/MusicHero.jsx` | 63 | `bg-neutral-900` (fixed dark) | `--ds-primary-500`, fallback `white` |
| 14 | `src/lib/clubs/OratoryHero.jsx` | 27 | `bg-blue-950` (fixed dark) | `--ds-primary-500`, fallback `white` |
| 15 | `src/lib/clubs/PhotographyHero.jsx` | 45 | `bg-slate-900` (fixed dark) | `--ds-primary-500`, fallback `white` |
| 16 | `src/lib/clubs/ScienceHero.jsx` | 63 | `bg-cyan-950` (fixed dark) | `--ds-primary-500`, fallback `white` |
| 17 | `src/lib/clubs/TheatreHero.jsx` | 28 | `bg-purple-950` (fixed dark) | `--ds-primary-500`, fallback `white` |
| 18 | `src/lib/clubs/TuringitesHero.jsx` | 100 | `bg-black` (fixed dark) | `--ds-primary-500`, fallback `white` |
| 19 | `src/lib/fests/CulturalFestHero.jsx` | 61 | `bg-fuchsia-950` (fixed dark) | `--ds-primary-500`, fallback `white` |
| 20 | `src/lib/fests/GeneralFestHero.jsx` | 124 | `bg-gradient-to-br from-rose-600 to-orange-500` (bright gradient) | **Verify first** — blue-on-warm-gradient contrast is the least certain case here. Try `--ds-primary-500`; if it fails 3:1 against either end of the gradient, use `ring-white` (the card already sets `text-white`). |
| 21 | `src/lib/fests/TechFestHero.jsx` | 95 | `bg-slate-950` (fixed dark) | `--ds-primary-500`, fallback `white` |
| 22 | `src/lib/LibraryHero.jsx` | 39 | `bg-amber-50/50` light / `dark:bg-slate-900/60` dark (theme-adaptive) | `--ds-primary-500` in light mode; verify separately against `dark:bg-slate-900/60` since this file is the one theme-adaptive card dark enough to warrant a specific check — `--ds-primary-500` resolves to `#5c88ff` in dark mode per `tokens.css`, likely fine, but confirm rather than assume given this file's `dark:` variant is unusually dark for the "light card" group. |

After each edit, the file's outer div should read structurally like
`ArchivesHero.jsx:74` — same 7 added classes, same relative position,
only the pre-existing background/color/border classes and the ring-color
fallback (if triggered) differing per file.

## Boundaries

- Do NOT change `useIntroMotion.js` or any hero's `hoverProps` usage —
  the click/keyboard handlers are already correct; this plan is styling
  only.
- Do NOT add `role="button"` — `useIntroMotion.js`'s own comments
  (around line 135) document this is deliberate: several heroes (Music,
  the fests) nest a real `<button>` inside, and `role="button"` on the
  parent would create invalid nested-button ARIA. Leave this alone.
- Do NOT change any hero's animation, choreography, or SVG content —
  className on the outer wrapper only.
- Do NOT invent a new ring color per hero beyond the two specified options
  (`--ds-primary-500` or the `white` fallback) — if neither passes 3:1 for
  some hero not anticipated here, STOP and report rather than picking a
  third color unilaterally.
- If a file's outer div structure doesn't match what's shown at the cited
  line (drifted since commit `f302c9f`), STOP and report instead of
  guessing which div is the right one.

## Verification

- **Mechanical**: `npm run build` (expect: succeeds) and `npm run lint`
  (expect: no new warnings).
- **Feel check** — for a sample of at least 6 heroes spanning different
  card colors (e.g. one very dark like Astronomy, one saturated like
  Gaming, one theme-adaptive like Gardening, `GeneralFestHero`'s gradient,
  and 2 more at random):
  - Hover with a mouse: cursor becomes a pointer, a shadow appears within
    ~150ms.
  - Tab to the card with keyboard only: a visible focus ring appears,
    offset from the card edge, clearly visible against that specific
    card's background.
  - Confirm the ring color is NOT washed out or invisible against the
    card — this is the actual point of the plan, don't skip it.
- **Accessibility checklist** (from the `cast`/genjutsu skill's Web AUDIT,
  applied here since it names the exact right checks for this specific
  change):
  - [ ] Focus visible on interactive elements — every one of the 22
        heroes, not just the sample above.
  - [ ] Contrast ratio >= 3:1 for the focus ring against its card
        background (non-text UI component bar, WCAG 1.4.11/2.4.11) —
        computed per hero, not assumed from the table above.
  - [ ] No clickable divs without a keyboard path — already satisfied by
        `useIntroMotion`'s existing `tabIndex`/`onKeyDown`; confirm it
        still fires after the className change (styling shouldn't affect
        it, but verify nothing else drifted).
- **Done when**: all 22 files have the affordance classes, `npm run
  build`/`lint` pass clean, the sample feel-check confirms the ring is
  visible on every background type present in the set, and
  `docs-internal/animation-caveats.md` has a one-line note recording
  completion and any `ring-white` fallbacks used.
