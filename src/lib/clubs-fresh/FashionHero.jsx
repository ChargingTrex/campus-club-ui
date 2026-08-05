// src/lib/clubs-fresh/FashionHero.jsx
//
// FRESH-START PILOT — same concept as src/lib/clubs/FashionHero.jsx (two
// garment croquis sketches draw themselves in gold), rebuilt to test
// whether upgraded execution reads as meaningfully better. The original is
// flagged in docs-internal/animation-caveats.md §11 as "the roughest
// hand-authored paths across all heroes" — on inspection, the DRESS/SUIT
// paths are almost entirely straight `L` segments, which is exactly why
// they read as blocky rather than sketched (a real croquis silhouette has
// no straight edges). This version:
//   - redraws both garments as cubic-bezier curves with real garment
//     proportions — a defined shoulder line, a nipped waist, and a flared
//     hem for the dress; a wide shoulder line, a lapel notch, and a
//     tapered body for the jacket. (A first pass at this file just
//     smoothed the original's straight edges into curves without fixing
//     the underlying proportions, which read as an hourglass blob and a
//     vertical bar rather than a dress and a suit — proportions, not
//     curve-vs-line, were the actual problem.)
//   - adds a pen nib that leads the dress's own reveal, bound to the same
//     path via CSS offsetPath — the same motion-path binding technique
//     ScienceHero already uses for its orbiting electrons — so the stroke
//     reads as a pen actually drawing, the way LiteraryHero's quill leads
//     its own reveal, rather than the outline just appearing
//   - splits the suit into jacket + lapel notch + placket as three
//     progressively-drawn strokes (a designer lays down the silhouette,
//     then adds the defining details) instead of one path with an
//     internal disconnected `M`
//   - the shimmer materializes (blur + opacity together) instead of a
//     plain opacity sweep

import React from 'react';
import { motion } from 'framer-motion';
import { useIntroMotion } from '../useIntroMotion';
import { useClubAccent } from '../useClubAccent';
import { EASE } from './motionTokens';

// Shoulders -> V neckline notch -> nipped waist -> flared hem, curved
// throughout. The waist genuinely narrows (x ~33-35 at y=30-40) before the
// skirt flares out wide to the hem corners — that taper is what makes it
// read as a dress rather than a triangle.
const DRESS =
  'M 34,15 L 40,20 L 46,15 ' +
  'C 47,20 46,26 45,30 C 44,34 43,36 44,40 ' +
  'C 47,50 54,62 60,72 C 61,73.5 60,74 58,74 ' +
  'L 22,74 C 20,74 19,73.5 20,72 ' +
  'C 26,62 33,50 36,40 C 37,36 36,34 35,30 C 34,26 33,20 34,15 Z';

// Wide, flat shoulder line (a jacket's defining trait) tapering down
// through the torso to a straighter hem — a rounded blazer body, no
// straight polyline edges.
const SUIT_JACKET =
  'M 90,20 C 93,16 98,14 102,14 C 106,14 111,16 114,20 ' +
  'C 112,24 110,27 109,30 C 107,40 106,50 107,60 C 108,64 109,68 110,72 ' +
  'L 94,72 C 95,68 96,64 97,60 ' +
  'C 98,50 97,40 95,30 C 94,27 92,24 90,20 Z';

// Lapel V, drawn as its own quick defining stroke after the jacket body.
const SUIT_LAPEL = 'M 96,20 L 102,32 L 108,20';

const SUIT_PLACKET = 'M 102,20 C 102,36 102,52 102,68';

export function FashionHero() {
  const { isPlaying, isReplaying, hoverProps } = useIntroMotion();
  const { accent, accentStyle } = useClubAccent('fashion-club');
  const state = isPlaying ? 'playing' : 'rested';

  const draw = (delay, duration = 1.5) => ({
    rested: { pathLength: 1, opacity: 1 },
    playing: {
      pathLength: [0, 1],
      opacity: [0, 1],
      transition: { delay, duration, ease: EASE.inOut },
    },
  });

  return (
    <div
      {...hoverProps}
      style={accentStyle}
      className="relative my-6 flex h-48 w-full items-center justify-between overflow-hidden rounded-2xl border border-solid border-rose-800/30 bg-rose-950 p-8 text-white shadow-md"
    >
      <div className="z-10">
        <h1 className="font-serif text-3xl font-bold tracking-tight" style={{ color: accent.dark }}>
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
          <linearGradient id="gold-fresh" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="45%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#a97a1f" />
          </linearGradient>
        </defs>

        <motion.path
          d={DRESS}
          fill="none"
          stroke="url(#gold-fresh)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={draw(0)}
          initial="rested"
          animate={state}
        />

        {/* Pen nib leads the dress's own reveal. */}
        <motion.circle
          r="1.8"
          fill="url(#gold-fresh)"
          style={{ offsetPath: `path("${DRESS}")` }}
          initial="rested"
          animate={state}
          variants={{
            rested: { offsetDistance: '100%', opacity: 0 },
            playing: {
              offsetDistance: ['0%', '100%'],
              opacity: [1, 1, 0],
              transition: { duration: 1.5, times: [0, 0.92, 1], ease: EASE.inOut },
            },
          }}
        />

        <motion.path
          d={SUIT_JACKET}
          fill="none"
          stroke="url(#gold-fresh)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={draw(0.9, 1.3)}
          initial="rested"
          animate={state}
        />
        {/* Lapel notch — a quick defining stroke after the jacket body,
            the beat that actually says "jacket" rather than "blob". */}
        <motion.path
          d={SUIT_LAPEL}
          fill="none"
          stroke="url(#gold-fresh)"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={draw(2.15, 0.35)}
          initial="rested"
          animate={state}
        />
        <motion.path
          d={SUIT_PLACKET}
          fill="none"
          stroke="url(#gold-fresh)"
          strokeWidth="1.2"
          strokeLinecap="round"
          variants={draw(2.45, 0.35)}
          initial="rested"
          animate={state}
        />

        {/* Shimmer materializes (blur + opacity together) rather than a
            plain opacity sweep. */}
        <motion.rect
          x="0"
          y="0"
          width="24"
          height="84"
          fill="url(#gold-fresh)"
          initial={{ x: 140, opacity: 0 }}
          animate={
            isPlaying
              ? { x: [-24, 140], opacity: [0, 0.2, 0], filter: ['blur(6px)', 'blur(2px)', 'blur(6px)'] }
              : { x: 140, opacity: 0 }
          }
          transition={
            isPlaying
              ? { duration: 1.1, delay: 2.9, ease: EASE.inOut }
              : { duration: 0.3 }
          }
        />
      </svg>
    </div>
  );
}
