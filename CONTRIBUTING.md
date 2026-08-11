# Contributing to campus-club-ui

Thanks for considering a contribution. This repo is two things in one:

- **`src/lib/`** — the actual component library (heroes, hooks, carousels,
  `ThemeToggle`, `ClubContact`, `Book`/`Shelf`, `tokens.css`, `carousels.css`)
- **`src/App.jsx` + `src/showcase/`** — the live showcase site that renders
  everything at https://chargingtrex.github.io/campus-club-ui/, not part of
  what consumers install

Keep that split in mind: a change to `src/lib/` affects every project that
depends on this package; a change to `src/showcase/` only affects the demo
site.

## Getting started

```bash
git clone https://github.com/ChargingTrex/campus-club-ui.git
cd campus-club-ui
npm install
npm run dev       # http://localhost:5173, hot reload
```

Other commands:

```bash
npm run build      # production build, output in dist/ — must pass before any PR
npm run preview    # serve the production build locally
npm run lint        # oxlint
```

There's no test suite yet — verify changes by actually looking at the
showcase (`npm run dev`) and checking `npm run build` succeeds.

## Adding or editing a hero

- **New club/fest hero**: add it under `src/lib/clubs/` or `src/lib/fests/`,
  following an existing one as a template. It should:
  - Call `useIntroMotion({ playOnVisible: true })` and spread `hoverProps`
    onto its root element — don't reinvent play/pause/replay logic per hero.
    `playOnVisible: true` is the standard call now (every hero uses it as of
    2026-08-11) — without it, the intro plays at mount regardless of where
    the hero actually sits on the page, which on the showcase's Heroes
    section meant intros finished off-screen before anyone scrolled down to
    see them.
  - Call `useClubAccent('your-club-slug')` if it has a per-club accent, and
    add that slug to `CLUB_ACCENTS` in `clubAccents.js`.
  - Give the outer div click affordance: `cursor-pointer`, a `hover:` shadow
    one step up from whatever shadow the card uses at rest (not a copy-
    pasted fixed value — check the card's own rest-state shadow first), and
    `focus-visible:outline-none focus-visible:ring-2
    focus-visible:ring-[var(--ds-primary-500)] focus-visible:ring-offset-2`
    (or `ring-white` if your card's background fails 3:1 contrast against
    that — check before shipping, don't assume). `ArchivesHero.jsx`'s outer
    `className` is the exemplar to copy.
  - Render at its natural width — **don't** design a hero assuming it'll
    live in a narrow container. Heroes are built assuming ~560px+; the
    showcase scales them down to fit a grid card via CSS transform
    (`src/showcase/HeroGallery.jsx`) rather than the hero adapting its own
    layout. If your hero's graphic is only visible past ~560px, that's a
    sign it needs redesigning to fit the assumed width, not a showcase
    problem.
  - Use Tailwind utility classes for layout/color, not one-off custom CSS —
    the two exceptions that already have real CSS files
    (`tokens.css`, `carousels.css`) are exceptions for a reason (see below),
    not precedent for adding more.
- **Register it in the showcase**: add it to `src/heroRegistry.js` (`CLUB_HEROES`,
  `FEST_HEROES`, or `OTHER_HEROES`) so it actually shows up on the gallery —
  a hero that exists in `src/lib/` but isn't in the registry won't be
  screenshot-checked or visible to anyone browsing the showcase.
- **Keep it generic.** This library is meant for any college's club wiki,
  not just Sai University's. Avoid hardcoding a specific university's name
  in a hero's copy — if a hero needs default text, make it a prop with a
  sensible default (see `CulturalFestHero`'s `tagline` prop for the
  pattern), the same way any club-specific colors/data already come in
  through props rather than being hardcoded.

## Editing `tokens.css` / `carousels.css`

These are the two places actual CSS (not Tailwind) lives, and both have a
real, non-obvious reason for existing outside Tailwind:

- `tokens.css` defines the `--ds-*` design tokens and the `--club-accent`
  light/dark bridge every component depends on.
- `carousels.css` styles the three carousel components, which use
  hand-written BEM-style classes (`.stack-carousel__viewport`, etc.) instead
  of Tailwind utilities, because `CoverflowCarousel`/`StackCarousel` need a
  `position: relative` + fixed-height ancestor to correctly contain their
  absolutely-positioned card elements.

**If you touch either file**, wrap top-level rules in `@layer base { ... }`
and keep comments short and plain. Tailwind v4's dev-mode CSS transform has
a real, confirmed bug where a long prose comment sitting near `@layer`/`:root`
gets mangled badly enough to silently break the whole rule (this shipped
once — see the "Fix broken color scheme" commit for the actual symptom and
fix). It's a dev-mode-only bug (production builds were fine), which makes it
easy to miss if you only test with `npm run build`. Test with `npm run dev`
too, and specifically check `getComputedStyle(document.documentElement).getPropertyValue('--ds-primary-500')`
isn't an empty string before considering a CSS change done.

## Before opening a PR

1. `npm run build` succeeds.
2. `npm run dev` — actually look at the showcase. If you touched a hero,
   watch its full playback cycle (loads and animates once, goes still on
   scroll, replays on click) — don't just glance at a static screenshot.
3. `npm run lint` — fix anything it flags.
4. If you added/changed a component, update its row in `README.md`'s
   component table.
5. If you added a new hero, confirm it's actually in `CLUB_HEROES` /
   `FEST_HEROES` / `OTHER_HEROES` in `src/heroRegistry.js` — importing the
   component there isn't enough by itself; a hero only shows up in the
   showcase gallery once it's in one of those three arrays too. `npm run
   lint` will flag the leftover import as unused if you forget, which is
   your signal something's still wired half-way.

## License

By contributing, you agree your contribution is licensed under this
project's [MIT License](LICENSE) — the same permissive terms as the rest of
the repo, deliberately chosen so any college can adopt this without
restriction.
