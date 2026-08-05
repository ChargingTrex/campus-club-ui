import React from 'react';
import { ThemeToggle } from './lib/ThemeToggle';
import { Section } from './showcase/Section';
import { ColorSchemeCustomizer } from './showcase/ColorSchemeCustomizer';
import { HeroGallery, HeroUsageSnippet } from './showcase/HeroGallery';
import { CarouselGallery } from './showcase/CarouselGallery';
import { BookDemo, ClubContactDemo } from './showcase/PrimitiveDemos';
import { CodeSnippet } from './showcase/CodeSnippet';
import { FreshStartPilot } from './showcase/FreshStartPilot';
import { CLUB_HEROES, FEST_HEROES, OTHER_HEROES } from './heroRegistry';

const NAV = [
  { id: 'heroes', label: 'Heroes' },
  { id: 'theme-toggle', label: 'Theme Toggle' },
  { id: 'carousels', label: 'Carousels' },
  { id: 'primitives', label: 'Contact & Book' },
  { id: 'fresh-start-pilot', label: 'Fresh Start Pilot' },
];

function Nav() {
  return (
    <header
      className="sticky top-0 z-20 border-b backdrop-blur"
      style={{ borderColor: 'var(--ds-border)', background: 'color-mix(in srgb, var(--ds-surface) 85%, transparent)' }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <span className="font-semibold" style={{ fontFamily: 'var(--ds-font-heading)', color: 'var(--ds-text)' }}>
          campus-club-ui
        </span>
        <nav className="hidden gap-6 text-sm sm:flex">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} style={{ color: 'var(--ds-text-secondary)' }}>
              {n.label}
            </a>
          ))}
        </nav>
        <ThemeToggle defaultValue="auto" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-8 pt-16 text-center">
      <h1
        className="font-bold"
        style={{ fontFamily: 'var(--ds-font-display)', fontSize: 'var(--ds-font-size-5xl)', color: 'var(--ds-text)', textWrap: 'balance' }}
      >
        campus-club-ui
      </h1>
      <p className="mx-auto mt-4 max-w-2xl" style={{ color: 'var(--ds-text-secondary)', textWrap: 'pretty' }}>
        23 animated club/fest hero components, 3 photo carousels, a
        contact-card and shelf primitive, and a light/auto/dark theme
        toggle — built for the Sai University Club &amp; Event Wiki, open
        sourced under MIT so any college running a similar site can drop
        them in and build on top.
      </p>
      <div className="mt-8">
        <ColorSchemeCustomizer />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div style={{ minHeight: '100dvh' }}>
      <Nav />
      <Hero />

      <Section
        id="heroes"
        title="Hero components"
        description="18 club heroes + 3 fest heroes + Library + Archives = 23 total. Each plays its intro once on load, goes still on scroll/click/key, and replays on click — for real, click one below."
      >
        <HeroUsageSnippet />
        <div className="mt-6">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide" style={{ color: 'var(--ds-text-tertiary)' }}>Clubs</h3>
          <HeroGallery heroes={CLUB_HEROES} />
        </div>
        <div className="mt-10">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide" style={{ color: 'var(--ds-text-tertiary)' }}>Fests</h3>
          <HeroGallery heroes={FEST_HEROES} />
        </div>
        <div className="mt-10">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide" style={{ color: 'var(--ds-text-tertiary)' }}>Library &amp; Archives</h3>
          <HeroGallery heroes={OTHER_HEROES} />
        </div>
      </Section>

      <Section
        id="theme-toggle"
        title="ThemeToggle"
        description="A 3-state light -> auto -> dark toggle with animated cloud/star iconography. Click the one in the nav bar above, or this one (isolated with its own storageKey/applyToDocument=false so it doesn't fight the nav's toggle for control of the whole page):"
      >
        <div className="flex items-center gap-6">
          <ThemeToggle defaultValue="light" applyToDocument={false} storageKey="club-ui-theme-demo" />
          <CodeSnippet code={`import { ThemeToggle } from 'campus-club-ui/lib/ThemeToggle';\n\n<ThemeToggle defaultValue="auto" onChange={setMode} />`} />
        </div>
      </Section>

      <Section
        id="carousels"
        title="Photo carousels"
        description="Fade, Coverflow, and Stack — same images prop shape, drag-to-swipe, autoplay with a required pause button, and full prefers-reduced-motion support."
      >
        <CarouselGallery />
      </Section>

      <Section id="primitives" title="Contact card & shelf primitive">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <ClubContactDemo />
          <BookDemo />
        </div>
      </Section>

      <Section
        id="fresh-start-pilot"
        title="Fresh Start Pilot"
        description="Experimental — not part of the library. Three heroes (Astronomy, Fashion, Entrepreneurship) rebuilt from scratch under src/lib/clubs-fresh/, current vs. fresh side by side, to test whether a from-scratch pass reads as meaningfully better before committing to redoing all 23. Nothing under src/lib/clubs/ is touched."
      >
        <FreshStartPilot />
      </Section>

      <footer className="border-t py-8 text-center text-sm" style={{ borderColor: 'var(--ds-border)', color: 'var(--ds-text-tertiary)' }}>
        MIT licensed —{' '}
        <a href="https://github.com/ChargingTrex/campus-club-ui" style={{ color: 'var(--ds-primary-500)' }}>
          source on GitHub
        </a>
      </footer>
    </div>
  );
}
