import React from 'react';
import { CodeSnippet } from './CodeSnippet';

// Heroes are built assuming a ~560px-wide container (see the original
// MiniHeroCard.jsx this technique is adapted from) — flex layouts and text
// sized for that width. Cramming one directly into a narrow grid card
// (as this file used to do) doesn't squish it — it clips it, since the
// card's overflow-hidden just crops whatever doesn't fit, which is exactly
// what caused Entrepreneurship's graphic to vanish and Astronomy's star
// field to clip into its own text. Fix: render each hero at its real
// width, then scale the whole thing down with a CSS transform so nothing
// inside it ever reflows or gets cut off — only the (now-proportionally-
// smaller) whole gets clipped by a same-aspect-ratio outer box.
const SOURCE_WIDTH = 560;
const SOURCE_HEIGHT = 224; // matches the ~192px content height most heroes render at, plus this card's own p-4 padding
// 0.62 -> a ~349px card. Paired with gap-4 (not gap-6) below on the
// container — at gap-6 (24px) there's only ~8px of slack left at this
// scale before 3-across overflows the page's max-w-6xl content width
// (1104px); gap-4 (16px) buys back enough room for a bit more headroom.
// Do the arithmetic again (3 * (SOURCE_WIDTH * SCALE + ~2px border) +
// 2 * gap <= 1104) before pushing this higher, rather than eyeballing it.
const SCALE = 0.62;

function HeroCard({ name, Component }) {
  return (
    <div
      className="overflow-hidden rounded-lg border shadow-sm"
      style={{ borderColor: 'var(--ds-border)', background: 'var(--ds-surface)' }}
    >
      <div
        className="relative overflow-hidden"
        style={{ width: SOURCE_WIDTH * SCALE, height: SOURCE_HEIGHT * SCALE }}
      >
        <div
          className="absolute left-0 top-0 p-4"
          style={{ width: SOURCE_WIDTH, transformOrigin: 'top left', transform: `scale(${SCALE})` }}
        >
          <Component />
        </div>
      </div>
      <div className="flex items-center justify-between border-t px-4 py-2" style={{ borderColor: 'var(--ds-border)' }}>
        <span className="text-sm font-medium" style={{ color: 'var(--ds-text)' }}>{name}</span>
        <code className="text-xs" style={{ color: 'var(--ds-text-tertiary)' }}>{`<${Component.displayName || Component.name} />`}</code>
      </div>
    </div>
  );
}

export function HeroGallery({ heroes }) {
  return (
    <div className="flex flex-wrap gap-4">
      {heroes.map(({ slug, name, Component }) => (
        <HeroCard key={slug} slug={slug} name={name} Component={Component} />
      ))}
    </div>
  );
}

export function HeroUsageSnippet() {
  return (
    <CodeSnippet
      code={`import { AstronomyHero } from 'campus-club-ui/lib/clubs/AstronomyHero';

<AstronomyHero />
// That's it — the hero manages its own play-once/still-on-scroll/
// hover-replay/reduced-motion behavior internally via useIntroMotion.
// (Renders at its natural ~560px+ width — the showcase above scales it
// down to fit a grid card; don't squeeze it into a narrow container
// directly, or its internal graphics will clip instead of resizing.)`}
    />
  );
}
