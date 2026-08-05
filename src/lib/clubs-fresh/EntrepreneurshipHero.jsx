// src/lib/clubs-fresh/EntrepreneurshipHero.jsx
//
// FRESH-START PILOT — reworked concept, not just re-executed. The original
// (src/lib/clubs/EntrepreneurshipHero.jsx) tells idea -> money -> growth as
// three separate elements crossfading in the same spot (a bulb, then a "$"
// text glyph, then an unrelated line chart) — flagged in its own header and
// docs-internal/HEROS.md as "the least visually distinct concept of the
// set" because nothing on screen is actually the same thing evolving; it's
// three handoffs in one bounding box.
//
// v1 of this file over-corrected: it compressed idea/innovation/growth
// into a single fast crossfade-then-flight, and the "$"/innovation beat
// disappeared entirely — losing the three-part story the original was
// actually telling well. This version keeps the structural fix (idea
// launches and the SAME object flies the growth curve, rather than three
// unrelated shapes) but gives each of the three beats real, held screen
// time and a distinct visual identity:
//   1. Idea — a bulb glows on and holds.
//   2. Innovation — the bulb condenses into a rocket glyph (a *shape*,
//      not just a differently-colored dot) and holds, aimed at its own
//      takeoff direction.
//   3. Growth — the rocket flies the plotted curve itself via CSS
//      offsetPath (same motion-path technique ScienceHero uses for its
//      orbiting electrons, offsetRotate: 'auto' so it visibly banks
//      through the curve's ups and downs), drawing the line as its own
//      trail, and lands on the peak with an earned spring bounce.
//
// Also fixes a concrete emil-design-eng violation present in the original:
// the final point animated in from a literal scale(0) ("nothing in the
// real world appears from nothing"); this version starts every entrance
// from a visible minimum scale.

import React from 'react';
import { motion } from 'framer-motion';
import { useIntroMotion } from '../useIntroMotion';
import { useClubAccent } from '../useClubAccent';
import { EASE, SPRING } from './motionTokens';

const POINTS = [
  [8, 78], [40, 66], [72, 70], [104, 50], [136, 54], [168, 30], [196, 16],
];
const PLOT_PATH = POINTS.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]},${p[1]}`).join(' ');
const START = POINTS[0];
const PEAK = POINTS[POINTS.length - 1];

// Total time budget for the idea -> innovation -> growth timeline. Split
// into fractions below so the bulb, rocket, and trail can all reference
// one shared clock and stay in sync.
const JOURNEY_DURATION = 3.9;
const T_BULB_IN = 0.08; // bulb visible
const T_BULB_HOLD = 0.24; // bulb held, readable as "idea"
const T_HANDOFF = 0.32; // rocket visible, still parked at the start (crossfade point)
const T_READY = 0.5; // rocket holds, aimed, before launch
// launch -> land runs from T_READY to 1.0

export function EntrepreneurshipHero() {
  const { isPlaying, isReplaying, hoverProps } = useIntroMotion();
  const { accent, accentStyle } = useClubAccent('entrepreneurship-club');
  const state = isPlaying ? 'playing' : 'rested';

  return (
    <div
      {...hoverProps}
      style={accentStyle}
      className="relative my-6 flex h-48 w-full items-center justify-between overflow-hidden rounded-2xl bg-slate-900 p-8 text-white shadow-xl"
    >
      <div className="z-10">
        <h1 className="text-3xl font-bold tracking-tight" style={{ color: accent.dark }}>
          Entrepreneurship Club
        </h1>
        <p className="mt-1 text-slate-300">Fostering startup culture and business innovation.</p>
      </div>

      <div className="relative mr-2 flex h-32 w-52 items-center justify-center">
        <svg viewBox="0 0 210 100" className="h-full w-full" key={isReplaying ? 'hover' : 'intro'}>
          {/* Axis settles in first — the stage the journey happens on. */}
          <motion.path
            d="M 6,88 L 200,88 M 6,88 L 6,10"
            stroke="currentColor"
            strokeWidth="1"
            className="text-slate-600"
            fill="none"
            initial="rested"
            animate={state}
            variants={{
              rested: { opacity: 0.6 },
              playing: { opacity: [0, 0.6], transition: { duration: 0.4, ease: EASE.out } },
            }}
          />

          {/* Beat 1 — Idea. A bulb glows on and holds, clearly readable
              before anything else happens. */}
          <motion.g
            initial="rested"
            animate={state}
            variants={{
              rested: { opacity: 0 },
              playing: {
                opacity: [0, 1, 1, 0],
                scale: [0.65, 1, 1, 1.1],
                filter: ['blur(3px)', 'blur(0px)', 'blur(0px)', 'blur(3px)'],
                transition: {
                  duration: JOURNEY_DURATION,
                  times: [0, T_BULB_IN, T_BULB_HOLD, T_HANDOFF],
                  ease: EASE.out,
                },
              },
            }}
          >
            <circle cx={START[0]} cy={START[1]} r="9" fill={accent.dark} opacity="0.25" />
            <circle cx={START[0]} cy={START[1]} r="4.5" fill={accent.dark} />
            <path
              d={`M ${START[0] - 3},${START[1] + 6} L ${START[0] + 3},${START[1] + 6} M ${START[0] - 2},${START[1] + 8} L ${START[0] + 2},${START[1] + 8}`}
              stroke={accent.dark}
              strokeWidth="1"
              strokeLinecap="round"
            />
          </motion.g>

          {/* Beat 2 — Innovation. The idea condenses into a rocket: a real
              shape, not just a dot, so this beat has its own identity
              distinct from both the bulb and the plain trail. Holds aimed
              at its takeoff heading (offsetRotate: 'auto' already orients
              it along the path's initial tangent) before launching. */}
          <motion.g
            style={{ offsetPath: `path("${PLOT_PATH}")`, offsetRotate: 'auto' }}
            initial="rested"
            animate={state}
            variants={{
              rested: { offsetDistance: '100%', opacity: 0 },
              playing: {
                offsetDistance: ['0%', '0%', '92%'],
                opacity: [0, 1, 1],
                transition: {
                  duration: JOURNEY_DURATION,
                  times: [0, T_READY, 1],
                  ease: EASE.inOut,
                },
              },
            }}
          >
            <path
              d="M -4,0 L 1,-2.2 L 4,0 L 1,2.2 Z M -4,0 L -6.4,-1.6 M -4,0 L -6.4,1.6"
              fill={accent.dark}
              stroke={accent.dark}
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.g>

          {/* Beat 3 — Growth. The trail: pathLength reveal synced to the
              same clock as the rocket's flight above, so the line reads as
              what the rocket is leaving behind it, not a separately-timed
              chart. */}
          <motion.path
            d={PLOT_PATH}
            fill="none"
            stroke={accent.dark}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial="rested"
            animate={state}
            variants={{
              rested: { pathLength: 1, opacity: 1 },
              playing: {
                pathLength: [0, 0, 1],
                opacity: [0, 1, 1],
                transition: {
                  duration: JOURNEY_DURATION,
                  times: [0, T_READY, 1],
                  ease: EASE.inOut,
                },
              },
            }}
          />

          {/* Peak marker — the landing. Starts from a visible minimum
              scale (never a literal 0), and gets the one spring bounce in
              the file: momentum earned by the whole flight, not a fade. */}
          <motion.circle
            cx={PEAK[0]}
            cy={PEAK[1]}
            r="4"
            fill={accent.dark}
            initial="rested"
            animate={state}
            variants={{
              rested: { scale: 1, opacity: 1 },
              playing: {
                scale: [0.55, 1],
                opacity: [0, 1],
                transition: { delay: JOURNEY_DURATION - 0.15, ...SPRING.arrive },
              },
            }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          />
        </svg>
      </div>
    </div>
  );
}
