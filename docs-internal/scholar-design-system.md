# Scholar design system — source reference

Pulled from `ChargingTrex/collage-wiki-SAIU-archive` (private repo — the "Sai
University Club & Event Wiki" that this library's components were extracted
from) on 2026-08-03, so the origin/rationale behind `tokens.css` and the two
shared hooks survives outside that repo. Not committed by request — this is
local reference only; re-fetch from the source repo if it drifts.

Canonical source in that repo: `scholar-design-system-hybrid (1).html`
("Scholar — College Wiki Design System", v1.3 · Hybrid palette + club
typography exception). Their `CLAUDE.md` names this file the single source of
truth for the `--ds-*` tokens and says to ignore three superseded siblings
also present in that repo: `scholar-design-system-old.html`,
`scholar-design-system.html` (pre-hybrid), and `scholar-custom-old.css`
(Marginalia / old-Scholar / "Sai Crimson" alternatives).

## Where the palette comes from

"Scholar" borrows from university seals, honors gold, and library stone — a
formal, institutional register. Three roles:

- **Primary** — brand blue (`#3b6af5` / `--ds-primary-500`)
- **Secondary** — warm orange (`#f77f0e` / `--ds-secondary-500`)
- **Accent** — "Emerald Ivy", carried over from the pre-hybrid Scholar palette
  (`#218a5e` / `--ds-accent-500`)

Radius is deliberately sharper than a typical SaaS kit ("reads more
'letterhead' than 'app'") — `--ds-radius-sm/md/lg` = 0.2/0.35/0.5rem, not the
usual 0.375/0.5/0.75rem SaaS scale.

`tokens.css` in this repo is a faithful port of that file's `:root` block —
confirmed value-for-value against the hybrid HTML while pulling this context.

## Contrast-driven overrides not currently in tokens.css

The hybrid doc's own `.btn-primary`/`.btn-secondary` demo styles hard-code
darker steps than the raw scale in dark mode, with the reasoning inline as a
comment — worth carrying into any button component built on these tokens:

```css
/* dark mode brightens --ds-primary-500 to #5c88ff for text/links on dark
   surfaces, but that same brightening drops white-on-button contrast to
   3.27:1 (fails AA); pin the button fill to the unbrightened -600/-700
   steps instead, which stay 7:1+ in both themes */
[data-theme='dark'] .btn-primary { background: var(--ds-primary-600); }

/* secondary-700/800, not -500/-600: white text on -500/-600 measured
   2.63:1 / 3.65:1 (fails WCAG AA 4.5:1); -700 clears it at 5.46:1 */
.btn-secondary { background: var(--ds-secondary-700); }
```

i.e. never put white button text directly on `--ds-primary-500` /
`--ds-secondary-500` — step down to `-600`/`-700` (primary) or `-700`/`-800`
(secondary) first and check contrast per pair, don't assume the brand step is
button-safe.

## Club typography exception — not implemented here

Site-wide type is "Classic Ivy" (Playfair Display / Spectral / Inter /
JetBrains Mono — same four `--ds-font-*` roles this repo already has). The
wiki additionally scopes a **"Tech Forward"** override to Turingites CS
Society and FOSS Club pages only, via a `.tech-club` wrapper class:

```css
.tech-club {
  --ds-font-display: 'Space Grotesk', -apple-system, sans-serif;
  --ds-font-heading: 'Space Grotesk', -apple-system, sans-serif;
  --ds-font-body: 'IBM Plex Sans', -apple-system, sans-serif;
  --ds-font-mono: 'IBM Plex Mono', 'SF Mono', monospace;
}
```

Checked `TuringitesHero.jsx` / `FossHero.jsx` in this repo — neither applies
it, so both currently render in the site-wide Classic Ivy faces rather than
Tech Forward. Unclear whether that's an intentional simplification for a
standalone component library (no page wrapper to hang `.tech-club` on) or a
gap — flagging rather than changing it.

## Naming already decoupled from the source site

Confirmed via diff — `useIntroMotion.js` is byte-identical between the two
repos; `useClubAccent.js` / `clubAccents.js` were deliberately renamed on
extraction to drop the site-specific/framework-specific names:

| Source repo (wiki) | This repo (library) |
| --- | --- |
| `sai-accent-change` event | `club-ui-accent-change` |
| `sai-wiki-accent-mode` storage key | `club-ui-accent-mode` |
| `var(--ifm-color-primary)` (Infima) | `var(--ds-primary-500)` (own token) |

## Open items from the wiki's `docs-internal/animation-caveats.md`

That file is their "don't forget this is unresolved" log for the hero system.
Items still relevant to the components in *this* repo:

- **`EntrepreneurshipHero` — unresolved contrast bug, confirmed still present
  here too (lines 53, 74, 108, 129).** Their WCAG audit found fixed-dark-card
  heroes coloring fills with `var(--club-accent)`, which resolves to the
  *light*-mode accent hex even when the card background stays dark — in light
  mode this drops contrast as low as 1.77:1–2.98:1 against the 3:1/4.5:1 bar
  (the SVG "$" text fill is the worst offender, ~3.26:1). Fix is swapping
  those four spots to `accent.dark` (from `useClubAccent()`, already
  imported) — matching what line 42's `<h1>` already does in this same file.
  **Not a bug:** `GardeningHero` / `LiteraryHero` intentionally keep
  `var(--club-accent)` throughout — their backgrounds are theme-adaptive, not
  fixed-dark, so the swap doesn't apply there (confirmed 4.9–6.9:1 light /
  12+:1 dark in their audit).
- **Off-screen performance — correction after checking the actual hook, not
  just the caveats log.** The caveats doc's §9 (heroes that loop indefinitely
  burning CPU off-screen) reads as unresolved, but `useIntroMotion.js` (byte-
  identical in both repos) already makes it moot in practice: any scroll past
  a 24px threshold sets `isIntroPlaying` false for every hero on the page, so
  looping heroes (Science's orbits, Gaming's chase, etc.) stop animating
  almost immediately once the reader scrolls at all — they're never actually
  running while off-screen for long. The hook does have an
  `IntersectionObserver`, but it's for a different, already-shipped feature
  (`playOnVisible`: delaying a below-the-fold hero's intro until it actually
  scrolls into view, for pages like a fest section placed lower on a
  homepage) — not a dedicated pause-when-scrolled-away mechanism. Caveats
  logs are a running log, not current-state documentation; verify against the
  actual hook before trusting an entry like this.
- **Three heroes keep hardcoded (non-accent) colors on purpose** — Gaming's
  second ghost (`#c4b5fd`), Art's cycling stroke
  (`#f472b6 → #a78bfa → #38bdf8`), Fashion's gold gradient
  (`#fde68a → #d4af37 → #a97a1f`). Unified-accent mode won't flatten these;
  the color *is* the concept. Same applies to General/Cultural fest heroes'
  fixed festive palettes.
- **`FashionHero`'s garment croquis paths are hand-authored and the
  roughest in the set** — legible at hero size but the first candidate if
  crisper line art is ever wanted (proper trace vs. hand-drawn path data).
- **`LiteraryHero`'s handwriting reveal is a font-mask wipe, not a true
  pen-stroke trace** — a deliberate, documented simplification (tracing real
  letterforms as SVG path data was out of scope), not a bug.
- **`ScienceHero` uses CSS `offsetPath`** for electron-on-ellipse motion —
  fine in current Chrome/Safari/Firefox, no fallback exists for older
  browsers if that ever becomes a requirement.

## Not pulled in

Skipped the wiki's Docusaurus/Decap-CMS/GitHub-Pages/audio-licensing
concerns, the Chrome-dino footer easter egg, and content-model docs (blog vs.
docs structure) — none of it applies to this repo, which only ships the
components themselves.
