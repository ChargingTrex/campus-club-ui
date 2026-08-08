# 001 — LiteraryHero: cycle through multiple verses on replay

- **Status**: DONE (2026-08-08; one deviation — `activeVerses` memoized with `useMemo` and included in the replay effect's deps, rather than omitted with an accepted lint warning as originally specified — see commit 9a64407)
- **Commit**: feeb562
- **Severity**: MEDIUM
- **Category**: Missed opportunities
- **Estimated scope**: 1 file (`src/lib/clubs/LiteraryHero.jsx`), no new dependencies

## Problem

`src/lib/clubs/LiteraryHero.jsx` only ever shows one line of poetry. `quote`
and `attribution` are single-string props (lines 26-29):

```jsx
// src/lib/clubs/LiteraryHero.jsx:26-29 — current
export function LiteraryHero({
  quote = 'In the quiet of words, the universe speaks.',
  attribution = 'Opening dedication, Annual Poetry Slam',
}) {
```

Every arrival play and every click-to-replay writes out the exact same
sentence. For a hero whose whole premise is "a line of poetry appears," a
reader who clicks replay a few times sees nothing new — the one thing this
hero is about doesn't vary. The fix requested: let it draw from a small set
of verses and show a different one each time it replays.

## Target

Add an optional `verses` prop — an array of `{ quote, attribution }` pairs.
When provided (or when relying on the built-in default array below), each
click-to-replay advances to the next verse, wrapping around; the initial
arrival play always shows the first verse. The existing single `quote` /
`attribution` props remain supported as a fallback for a caller who wants
one fixed line — passing `verses={null}` (or an array shorter than 2)
should fall back to the static behavior exactly as it is today, no cycling.

Default verses (used when the consumer passes neither `verses` nor
`quote`/`attribution` — keeps the existing default at index 0 for full
backward compatibility with anyone already relying on it):

```js
const DEFAULT_VERSES = [
  { quote: 'In the quiet of words, the universe speaks.', attribution: 'Opening dedication, Annual Poetry Slam' },
  { quote: 'Ink remembers what the hour forgets.', attribution: 'Midnight Readings, Spring Circle' },
  { quote: 'Every page is a door left open.', attribution: "Founders' Toast, Literary Club" },
  { quote: 'We write to hear our own hearts argue.', attribution: 'Workshop Epigraph' },
];
```

The verse index must advance exactly once per deliberate replay click, not
on every re-render, and not on the arrival play. `useIntroMotion`'s
`isReplaying` flag is already the correct signal for "a deliberate replay
just started" — reuse it, don't add a new click handler.

## Repo conventions to follow

- This file already has a `useEffect` keyed on `[isPlaying, isReplaying, progress]` (lines 61-76) that branches on `isReplaying` specifically for "deliberate replay — rewind and rewrite." That branch is where the verse index should advance — it already only re-fires when `isReplaying` actually flips, so no extra edge-detection logic is needed.
- Text measurement already re-runs via `useLayoutEffect` keyed on `[quote]` (lines 41-45) — once `quote` is derived from the current verse instead of the prop directly, this continues to work unchanged; do not duplicate the measurement logic.
- Prop-driven defaults with a real, usable default value (not a placeholder like `"Lorem ipsum"`) is this project's established pattern — see the existing `quote`/`attribution` defaults being replaced here, and `ClubContact.jsx`'s prop defaults.
- Comment style: this file's header comment explains the mechanism and tradeoffs up top (lines 1-16) — extend it, don't remove it, when documenting the cycling behavior.

## Steps

1. In `src/lib/clubs/LiteraryHero.jsx`, above the component (after the existing top-of-file comment block, before `export function LiteraryHero`), add the `DEFAULT_VERSES` constant exactly as specified in Target.

2. Change the component signature from:
   ```jsx
   export function LiteraryHero({
     quote = 'In the quiet of words, the universe speaks.',
     attribution = 'Opening dedication, Annual Poetry Slam',
   }) {
   ```
   to:
   ```jsx
   export function LiteraryHero({ quote, attribution, verses }) {
     // Resolve the active verse set: an explicit `verses` array if given and
     // long enough to cycle, otherwise a single-item array built from the
     // quote/attribution props (or their defaults) — this keeps the
     // single-verse call sites working unchanged, with no cycling.
     const activeVerses =
       Array.isArray(verses) && verses.length >= 2
         ? verses
         : [
             {
               quote: quote ?? DEFAULT_VERSES[0].quote,
               attribution: attribution ?? DEFAULT_VERSES[0].attribution,
             },
           ];
   ```
   Note: if neither `quote` nor `verses` is passed at all, `activeVerses` falls back to `DEFAULT_VERSES[0]` via the `?? DEFAULT_VERSES[0].quote` — this preserves today's zero-props default exactly. If a caller wants the full default cycling set, they pass `verses={DEFAULT_VERSES}` explicitly (do not silently cycle when no props are given at all — that would change existing zero-prop callers' behavior from "always the same line" to "changes over time," which is a behavior change outside this plan's scope).

3. Add verse-index state right after the existing `useIntroMotion`/`useClubAccent` calls:
   ```jsx
   const [verseIndex, setVerseIndex] = React.useState(0);
   const { quote: activeQuote, attribution: activeAttribution } =
     activeVerses[verseIndex % activeVerses.length];
   ```

4. Replace every remaining use of the old `quote`/`attribution` identifiers in the rest of the component body (the `aria-label={quote}` on the `<svg>`, the `<text>` children `{quote}`, and the attribution `<p>`'s `{attribution}`) with `activeQuote` / `activeAttribution`. Also change the `useLayoutEffect`'s dependency array from `[quote]` to `[activeQuote]`, and its body's reference — it currently does not reference `quote` directly (only `textRef.current`), so only the dependency array needs updating:
   ```jsx
   React.useLayoutEffect(() => {
     if (textRef.current) {
       setTextWidth(textRef.current.getBBox().width);
     }
   }, [activeQuote]);
   ```

5. In the existing replay `useEffect` (lines 61-76), advance the verse index inside the `if (isReplaying)` branch, before the rewind/rewrite animation starts:
   ```jsx
   React.useEffect(() => {
     if (isReplaying) {
       setVerseIndex((i) => (i + 1) % activeVerses.length);
       // Deliberate replay — rewind to blank and rewrite the whole line.
       progress.set(0);
       const controls = animate(progress, 1, { duration: 2.6, ease: 'easeInOut' });
       return controls.stop;
     }
     if (isPlaying) {
       const controls = animate(progress, 1, { duration: 3.4, ease: 'easeInOut' });
       return controls.stop;
     }
     const controls = animate(progress, 1, { duration: 0.45, ease: 'easeOut' });
     return controls.stop;
   }, [isPlaying, isReplaying, progress]);
   ```
   Do not add `activeVerses.length` or `verseIndex` to this effect's dependency array — `activeVerses` is recomputed fresh every render from props (or is a fallback single-item array), and adding it as a dependency risks re-triggering the animation on unrelated renders. `setVerseIndex`'s updater form (`(i) => ...`) does not need `verseIndex` in the closure, which is why this is safe.

6. Update the file's top-of-file comment block (lines 1-16) to mention the new `verses` prop and cycling behavior in one or two sentences, in the same explanatory style as the rest of the block — do not remove the existing FONT-MASK / tradeoff explanation.

## Boundaries

- Do NOT touch the mask/reveal mechanism (`progress`, `maskWidth`, `quillX`/`quillY`/`quillRotate`, the `<mask>` element) — the ask is verse variety, not a new reveal technique.
- Do NOT add a settings UI, URL param, or persistence for "which verse is showing" — index state resets to 0 on remount, which is correct (a fresh page load should start from the first verse).
- Do NOT change `useIntroMotion` or any other shared hook.
- Do NOT randomize verse order (`Math.random()`) — sequential cycling (`i + 1 % length`) is deterministic and matches this project's stated preference for hand-authored, predictable sequences over randomness (see `docs-internal/animation-caveats.md`'s note on `TuringitesHero` avoiding a random board).
- If `activeVerses` or the effect structure you find doesn't match what's quoted above (file has drifted since commit `feeb562`), STOP and report instead of improvising.

## Verification

- **Mechanical**: `npm run build` (expect: succeeds, no new errors) and `npm run lint` (expect: no new warnings beyond the pre-existing ones in other files).
- **Feel check**: run `npm run dev`, open the showcase, find the Literary Club hero card, and:
  - Confirm the first arrival play shows the first verse (`DEFAULT_VERSES[0]` or `activeVerses[0]` if `verses` is passed).
  - Click the hero to replay 3+ times in a row and confirm the verse text visibly changes each time, advancing through the set and wrapping back to the first after the last.
  - Confirm the quill and reveal-wipe still track the new verse's actual length each time (no clipped text, no leftover mask width from the previous, longer or shorter, verse).
  - Confirm a caller passing only `quote`/`attribution` (no `verses`) still shows exactly that one line on every replay — no unexpected cycling.
- **Done when**: replaying the hero cycles visibly through multiple verses in order, the existing single-quote call pattern still works unchanged, and the build/lint checks above pass clean.
