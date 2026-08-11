// src/components/clubs/FashionHero.jsx
//
// Fashion Club — two garment sketches (a dress, a suit) draw themselves in a
// gold outline, the way a designer's pen lays down a croquis. Then they hold,
// fully drawn, like finished plates on a mood board.
//
// This was the hardest of the set to keep out of cliché (a sparkle means
// nothing; a runway won't abstract). Drawing the garments as line art is the
// one thing that unambiguously says "fashion design" rather than "shopping".
//
// Gold isn't the club accent here — a metallic outline is the point of the
// look, so it's a fixed gold gradient. The accent still colors the heading,
// keeping the club identifiable.

import React from 'react';
import { motion } from 'framer-motion';
import { useIntroMotion } from '../useIntroMotion';
import { useClubAccent } from '../useClubAccent';

// Croquis line art, drawn via pathLength like a pen. Redrawn (see
// docs-internal/animation-caveats.md §11) with actual garment proportions —
// a defined shoulder line and neckline notch, a waist that genuinely
// narrows, then a flared hem for the dress; a wide shoulder line, a lapel
// notch, and a tapered body for the jacket. A first pass at this fix just
// smoothed the previous straight-line outline into curves without fixing
// the underlying proportions, and it still read as an abstract blob rather
// than a dress — proportions, not curve-vs-line, were the actual problem.
const DRESS =
  'M 34,15 L 40,20 L 46,15 ' +
  'C 47,20 46,26 45,30 C 44,34 43,36 44,40 ' +
  'C 47,50 54,62 60,72 C 61,73.5 60,74 58,74 ' +
  'L 22,74 C 20,74 19,73.5 20,72 ' +
  'C 26,62 33,50 36,40 C 37,36 36,34 35,30 C 34,26 33,20 34,15 Z';

// Wide, flat shoulder line (a jacket's defining trait) tapering down
// through the torso to a straighter hem.
const SUIT_JACKET =
  'M 90,20 C 93,16 98,14 102,14 C 106,14 111,16 114,20 ' +
  'C 112,24 110,27 109,30 C 107,40 106,50 107,60 C 108,64 109,68 110,72 ' +
  'L 94,72 C 95,68 96,64 97,60 ' +
  'C 98,50 97,40 95,30 C 94,27 92,24 90,20 Z';

// Lapel notch and center placket, drawn as their own quick strokes after
// the jacket body — the beat that actually says "jacket" rather than
// "blob", and avoids the previous single path's internal disconnected `M`
// (a pathLength animation across two disjoint subpaths in one path draws
// oddly; three separate strokes each draw cleanly).
const SUIT_LAPEL = 'M 96,20 L 102,32 L 108,20';
const SUIT_PLACKET = 'M 102,20 C 102,36 102,52 102,68';

export function FashionHero() {
  const { isPlaying, isReplaying, hoverProps } = useIntroMotion({ playOnVisible: true });
  const { accent, accentStyle } = useClubAccent('fashion-club');
  const state = isPlaying ? 'playing' : 'rested';

  const draw = (delay, duration = 1.5) => ({
    rested: { pathLength: 1, opacity: 1 },
    playing: {
      pathLength: [0, 1],
      opacity: [0, 1],
      transition: { delay, duration, ease: 'easeInOut' },
    },
  });

  return (
    <div
      {...hoverProps}
      style={accentStyle}
      className="relative my-6 flex h-48 w-full cursor-pointer items-center justify-between overflow-hidden rounded-2xl border border-solid border-rose-800/30 bg-rose-950 p-8 text-white shadow-md transition-shadow duration-150 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-primary-500)] focus-visible:ring-offset-2"
    >
      <div className="z-10">
        {/* Card background is now solid dark rose in both site themes (see
            the light-mode "washed out" fix above), so heading color needs
            the fixed "dark" accent (light pink) rather than the theme-
            flipping var(--club-accent), same reasoning as Astronomy/Film. */}
        <h1 className="font-serif text-3xl font-bold" style={{ color: accent.dark }}>
          Fashion Club
        </h1>
        <p className="mt-1 text-rose-200/70">Setting trends, design, and celebrating style.</p>
      </div>

      <svg
        key={isReplaying ? 'hover' : 'intro'}
        viewBox="0 0 140 84"
        className="pointer-events-none absolute inset-y-0 right-6 h-full w-2/5"
        role="img"
        aria-label="A dress and a suit drawn as gold fashion sketches"
      >
        <defs>
          <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="45%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#a97a1f" />
          </linearGradient>
        </defs>

        <motion.path
          d={DRESS}
          fill="none"
          stroke="url(#gold)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={draw(0)}
          initial="rested"
          animate={state}
        />
        <motion.path
          d={SUIT_JACKET}
          fill="none"
          stroke="url(#gold)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={draw(0.8, 1.3)}
          initial="rested"
          animate={state}
        />
        {/* Lapel notch — a quick defining stroke after the jacket body. */}
        <motion.path
          d={SUIT_LAPEL}
          fill="none"
          stroke="url(#gold)"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={draw(2.05, 0.35)}
          initial="rested"
          animate={state}
        />
        <motion.path
          d={SUIT_PLACKET}
          fill="none"
          stroke="url(#gold)"
          strokeWidth="1.2"
          strokeLinecap="round"
          variants={draw(2.35, 0.35)}
          initial="rested"
          animate={state}
        />

        {/* A soft gold shimmer sweeps once across the finished sketches. */}
        <motion.rect
          x="0"
          y="0"
          width="24"
          height="84"
          fill="url(#gold)"
          opacity="0.18"
          initial={{ x: 140, opacity: 0 }}
          animate={
            isPlaying
              ? { x: [-24, 140], opacity: [0, 0.18, 0] }
              : { x: 140, opacity: 0 }
          }
          transition={
            isPlaying
              ? { duration: 1.1, delay: 2.75, ease: 'easeInOut' }
              : { duration: 0.3 }
          }
        />
      </svg>
    </div>
  );
}
