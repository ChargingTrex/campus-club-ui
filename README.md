# campus-club-ui

26 animated club/fest hero components, 3 photo carousels, a contact-card and
shelf primitive, and a light/auto/dark theme toggle — originally built for
the [Sai University Club & Event Wiki](https://github.com/ChargingTrex/collage-wiki-SAIU),
pulled out into their own MIT-licensed repo so any college or university
running a similar club/event site can drop them in and build on top.

**Live showcase:** https://chargingtrex.github.io/campus-club-ui/ — every
component rendered live, with a "try your own colors" panel so you can see
how the whole set looks with your own school's palette before adopting it.

## What's in here

| Component | What it is |
|---|---|
| 21 club heroes (`src/lib/clubs/`) | One animated hero per club archetype (Astronomy, Art, Chess, Dance, Gaming, Music, Pugwash, Sports, …), each built around that club's actual activity rather than a generic spinning icon |
| 3 fest heroes (`src/lib/fests/`) | Larger event heroes (`CulturalFestHero`, `GeneralFestHero`, `TechFestHero`), with optional click-to-play audio via `FestSound` |
| `LibraryHero`, `ArchivesHero` | Two more standalone heroes, built on the `Book`/`Shelf` primitive |
| `useIntroMotion` | The shared playback rule every hero uses: animate once on load, go still on scroll/click/key, replay on click, full `prefers-reduced-motion` support, and an off-screen `IntersectionObserver` pause so heroes stop animating when scrolled out of view |
| `useClubAccent`, `clubAccents.js` | Per-club accent-color system, with a one-variable "unified mode" swap for when you want every hero to share one site color instead |
| `ImageCarousel`, `CoverflowCarousel`, `StackCarousel` | Three photo-carousel styles (Fade, Coverflow, Stack) sharing one `images` prop shape, drag-to-swipe, and optional autoplay with a required pause button |
| `useCarouselAutoplay` | The shared autoplay/pause/reduced-motion hook behind all three carousels |
| `ThemeToggle` | A 3-state light → auto → dark toggle with animated cloud/star iconography, controlled-or-uncontrolled |
| `ClubContact`, `contactIcons` | A prop-driven "how to reach us" card (email/Instagram/LinkedIn) |
| `Book`, `Shelf` (`src/lib/primitives/`) | SVG book/shelf primitives, meant to sit inside your own `<svg>` |
| `tokens.css` | The `--ds-*` design tokens every component above is built on, plus the `--club-accent` bridge that makes per-club/unified accent switching a one-variable swap |
| `carousels.css` | Plain CSS (not Tailwind) styling for the three carousels above — required for them to render correctly, not optional |

## Install

This isn't published to the npm registry (yet) — install straight from
GitHub:

```bash
npm install github:ChargingTrex/campus-club-ui
```

Or just clone it and copy whichever files under `src/lib/` you want — every
component here is a plain, dependency-light `.jsx`/`.js` file, not tied to a
build step.

### Peer dependencies

```bash
npm install react react-dom framer-motion lucide-react
```

### Usage

```jsx
// Once, in your app's entry CSS, alongside Tailwind:
import 'campus-club-ui/lib/tokens.css';
// Only needed if you're using ImageCarousel/CoverflowCarousel/StackCarousel
// — they're styled with plain CSS classes, not Tailwind utilities:
import 'campus-club-ui/lib/carousels.css';
```

```jsx
import { AstronomyHero } from 'campus-club-ui/lib/clubs/AstronomyHero';
import { ThemeToggle } from 'campus-club-ui/lib/ThemeToggle';
import { ImageCarousel } from 'campus-club-ui/lib/ImageCarousel';

function ClubPage() {
  return (
    <>
      <ThemeToggle defaultValue="auto" />
      <AstronomyHero />
      <ImageCarousel
        autoplay
        images={[{ src: photo1, alt: 'Telescope setup' }, { src: photo2, alt: 'Crowd watching' }]}
      />
    </>
  );
}
```

Each club hero manages its own animation lifecycle internally (via
`useIntroMotion`) — no wiring required beyond rendering it.

### Making it yours

- **Fonts**: `tokens.css` names Playfair Display, Spectral, Inter, JetBrains
  Mono, Caveat, Dancing Script, and Great Vibes in its typography tokens, but
  doesn't load them itself (a CSS `@import` for cross-origin fonts is a
  bundler-ordering headache — see the comment at the top of `tokens.css`).
  Add them via `<link>` tags in your HTML `<head>` — see `index.html` in
  this repo for the exact Google Fonts URLs used, or swap in your own fonts
  and skip this entirely (everything still renders with the system-font
  fallbacks).
- **Colors**: override any `--ds-primary-*`/`--ds-secondary-*`/`--ds-accent-*`
  value after importing `tokens.css` — nothing else needs to change. Try it
  live on the showcase page first.
- **Per-club accent colors**: `clubAccents.js` exports `CLUB_ACCENTS`, keyed
  by slug — replace with your own clubs' colors, or reuse the club
  archetypes as-is if they match what your school has.
- **Dark mode**: set `data-theme="dark"` on `<html>` (or any ancestor) —
  every token flips. `ThemeToggle` does this automatically when uncontrolled;
  pass `applyToDocument={false}` if you want to wire it up yourself.

## Developing the showcase locally

```bash
git clone https://github.com/ChargingTrex/campus-club-ui.git
cd campus-club-ui
npm install
npm run dev       # http://localhost:5173
npm run build     # production build, output in dist/
```

## Contributing

Adding a new hero, fixing a bug, or improving the showcase? See
[`CONTRIBUTING.md`](CONTRIBUTING.md) — it covers the dev workflow, how
heroes are expected to be built, and a real gotcha in `tokens.css`/
`carousels.css` worth knowing before touching either file.

## License

MIT — see [`LICENSE`](LICENSE). Use it, modify it, sell it, build a whole
university portal on top of it; just keep the copyright notice.
