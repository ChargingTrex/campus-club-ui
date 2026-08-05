// src/showcase/FreshStartPilot.jsx
//
// Showcase-only comparison view for the "fresh start" pilot — renders the
// current (src/lib/clubs/) and fresh-start (src/lib/clubs-fresh/) versions
// of the same three heroes side by side, so old vs. new can be judged
// directly. Not part of the library itself; nothing under src/lib/clubs/
// is touched by this file or by clubs-fresh/ — the pilot is fully
// additive. See docs-internal/HEROS.md for the current heroes' documented
// intent and docs-internal/animation-caveats.md for the specific open
// issues each pilot hero targets.

import React from 'react';

import { AstronomyHero as AstronomyHeroCurrent } from '../lib/clubs/AstronomyHero';
import { FashionHero as FashionHeroCurrent } from '../lib/clubs/FashionHero';
import { EntrepreneurshipHero as EntrepreneurshipHeroCurrent } from '../lib/clubs/EntrepreneurshipHero';

import { AstronomyHero as AstronomyHeroFresh } from '../lib/clubs-fresh/AstronomyHero';
import { FashionHero as FashionHeroFresh } from '../lib/clubs-fresh/FashionHero';
import { EntrepreneurshipHero as EntrepreneurshipHeroFresh } from '../lib/clubs-fresh/EntrepreneurshipHero';

const PAIRS = [
  {
    slug: 'astronomy',
    name: 'Astronomy Club',
    changed: 'Concept kept. Custom cubic-bezier eases, star field materializes (blur+scale+opacity) instead of a plain fade, observer’s shoulders are one curve instead of a polyline.',
    Current: AstronomyHeroCurrent,
    Fresh: AstronomyHeroFresh,
  },
  {
    slug: 'fashion',
    name: 'Fashion Club',
    changed: 'Concept kept. Garment silhouettes redrawn as cubic-bezier curves (the original is almost all straight-line segments); a pen nib now leads the dress’s own reveal via offsetPath; suit splits into jacket + placket as two strokes.',
    Current: FashionHeroCurrent,
    Fresh: FashionHeroFresh,
  },
  {
    slug: 'entrepreneurship',
    name: 'Entrepreneurship Club',
    changed: 'Concept reworked — flagged in the docs as “the least visually distinct concept of the set.” Idea, launch, and growth are now one continuous journey: a bulb condenses into a spark that flies the plotted growth curve itself (via offsetPath) and lands on the peak, instead of three elements crossfading in place.',
    Current: EntrepreneurshipHeroCurrent,
    Fresh: EntrepreneurshipHeroFresh,
  },
];

function HeroSlot({ label, children }) {
  return (
    <div>
      <div
        className="mb-2 text-xs font-semibold uppercase tracking-wide"
        style={{ color: 'var(--ds-text-tertiary)' }}
      >
        {label}
      </div>
      {children}
    </div>
  );
}

export function FreshStartPilot() {
  return (
    <div className="flex flex-col gap-12">
      {PAIRS.map(({ slug, name, changed, Current, Fresh }) => (
        <div key={slug}>
          <h3 className="text-lg font-semibold" style={{ color: 'var(--ds-text)' }}>
            {name}
          </h3>
          <p className="mt-1 max-w-3xl text-sm" style={{ color: 'var(--ds-text-secondary)' }}>
            {changed}
          </p>
          <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <HeroSlot label="Current (src/lib/clubs/)">
              <Current />
            </HeroSlot>
            <HeroSlot label="Fresh start (src/lib/clubs-fresh/)">
              <Fresh />
            </HeroSlot>
          </div>
        </div>
      ))}
    </div>
  );
}
