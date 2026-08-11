// src/components/clubs/SportsHero.jsx
//
// Sports Society — a continuous cycle through three sports: a foot kicks a
// football in, the ball becomes a cricket ball right as it knocks the
// stumps over, then a shuttlecock flies the same lane and off — then the
// stage resets (stumps stand back up, the leg re-cocks) and it repeats.
//
// Continuous cycling is a deliberate exception to this library's usual
// play-once-and-hold rule, same category as Science's orbiting electrons
// and Turingites' Game of Life: a single kick that happens once and freezes
// wouldn't say "this society plays three different sports" nearly as well
// as watching the relay actually repeat. It still obeys the shared
// scroll-stops-it rule — the loop only runs while `isPlaying` — and its
// rested state parks the scene at a deliberate, empty-stage frame (leg
// relaxed, stumps standing, nothing airborne) rather than a random freeze.
//
// Mechanism: true shape-morphing between a circle, a seamed ball, and a
// feathered cone isn't practical as one continuous SVG path. Instead one
// parent group carries the real, continuous x/y flight — including flat
// DWELL segments where x/y hold still for a beat — and independent children
// ride inside it, each popping in exactly as the last fades out at its own
// checkpoint. Same "pick the implementable trick, not the literal
// simulation" call as Literary's font-mask over a traced pen stroke; the
// dwells are what make the handoffs read as sequential events instead of a
// smear, and matching start/end values on every looped element are what
// make the repeat a clean cut rather than a snap-back jump.
//
// The football/cricket ball/shuttlecock keep their real colors (white/
// black, red, white feathers) rather than the club accent — same tradeoff
// class as Gaming's ghosts or Fashion's gold: the color IS the identifying
// feature here, so unified-accent mode won't flatten it. The leg and the
// stumps it's aimed at do carry the accent.

import React from 'react';
import { motion } from 'framer-motion';
import { useIntroMotion } from '../useIntroMotion';
import { useClubAccent } from '../useClubAccent';

// Every checkpoint in one loop, as absolute seconds from the start of that
// loop — kept as named seconds (not raw fractions) so the sequence stays
// legible and editable. `CYCLE` is the full loop length including the
// empty-stage pause at the end, before it cuts back to `S.launch`.
const S = {
  launch: 0.45, // leg contact — football appears and departs
  peak: 0.73,
  stumpsArrive: 1.0,
  impact: 1.15, // football -> cricket ball, stumps fall, on the same beat
  handoff: 1.45, // cricket ball -> shuttlecock, dwell at the stumps ends
  shuttlePeak: 1.9,
  shuttleExit: 2.4, // shuttlecock fades out — "flown off"
  resetStart: 2.6, // stumps begin standing back up
  resetDone: 2.9,
};
const CYCLE = 3.4;
const f = (seconds) => seconds / CYCLE; // seconds -> fraction of CYCLE, for `times` arrays

const FLIGHT_TIMES = [0, S.launch, S.peak, S.stumpsArrive, S.handoff, S.shuttlePeak, S.shuttleExit].map(f);
const FLIGHT_X = [40, 40, 100, 150, 150, 195, 240];
const FLIGHT_Y = [90, 90, 55, 96, 96, 60, 95];

// Each ball's visible window within one cycle: pops in at `inAt`, holds,
// fades out at `outAt`. `outSpeed` lets the football's handoff be a near-
// instant cut (an impact) while the shuttlecock's exit stays a soft fade.
const arrive = (inAt, outAt, outSpeed) => ({
  rested: { opacity: 0, scale: 1 },
  playing: {
    opacity: [0, 0, 1, 1, 0, 0],
    scale: [0.5, 0.5, 1.15, 1, 1, 1],
    transition: {
      duration: CYCLE,
      repeat: Infinity,
      times: [0, f(inAt), f(inAt) + 0.03, f(outAt), f(outAt) + outSpeed, 1],
      ease: 'easeOut',
    },
  },
});

export function SportsHero() {
  const { isPlaying, isReplaying, hoverProps } = useIntroMotion({ playOnVisible: true });
  const { accent, accentStyle } = useClubAccent('sports-society');
  const state = isPlaying ? 'playing' : 'rested';

  return (
    <div
      {...hoverProps}
      style={accentStyle}
      className="relative my-6 flex h-48 w-full cursor-pointer items-center justify-between overflow-hidden rounded-2xl bg-green-950 p-8 text-white shadow-xl transition-shadow duration-150 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-primary-500)] focus-visible:ring-offset-2"
    >
      <div className="z-10 max-w-[42%]">
        <h1 className="text-3xl font-bold" style={{ color: accent.dark }}>
          Sports Society
        </h1>
        <p className="mt-1 text-green-200/80">
          Home to the University Premier League — and everything played to win.
        </p>
      </div>

      <svg
        key={isReplaying ? 'hover' : 'intro'}
        viewBox="0 0 260 150"
        className="pointer-events-none absolute inset-y-0 right-0 h-full w-3/5"
        role="img"
        aria-label="A foot kicks a football in, it becomes a cricket ball that knocks over the stumps, then a shuttlecock flies past and the stage resets, on a loop"
      >
        {/* Ground line. */}
        <path d="M 10,130 L 250,130" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-green-100/15" />

        {/* The kicking leg — static hip position, rotation-only inner group
            (same transform-ownership split as Photography's brackets).
            Wind-up, kick, recover to a neutral stand, hold through the rest
            of the cycle, then ease back to the SAME wind-up angle the loop
            started at — matching start/end values is what makes the repeat
            a clean cut instead of a visible snap. */}
        <g transform="translate(24, 58)">
          <motion.g
            stroke="none"
            fill={accent.dark}
            initial="rested"
            animate={state}
            style={{ transformBox: 'fill-box', transformOrigin: '0px 0px' }}
            variants={{
              rested: { rotate: 20 },
              playing: {
                rotate: [-18, -18, 58, 20, 20, -18],
                transition: {
                  duration: CYCLE,
                  repeat: Infinity,
                  times: [0, f(0.15), f(0.45), f(0.6), f(S.resetStart), 1],
                  ease: 'easeOut',
                },
              },
            }}
          >
            {/* Shin as a simple capsule, boot as a distinct angled wedge —
                two plain shapes read as "leg + shoe" more clearly at this
                size than one fused hand-drawn silhouette would. */}
            <rect x="-3" y="0" width="6" height="30" rx="3" />
            <path d="M -4,26 L 6,26 L 21,37 L 14,43 L -6,35 Z" />
          </motion.g>
        </g>

        {/* Stumps at the impact point — knocked over exactly at S.impact,
            the same instant the ball becomes a cricket ball, then stand
            themselves back up during the reset window so the next cycle
            has something to knock over again. The far (rightmost) stump is
            the one that falls, rotating AWAY from its neighbors — a middle
            stump falling in-plane swings its top clean across the other two
            and reads as a crossed "H" rather than a knocked-over wicket. */}
        <g transform="translate(150, 130)">
          {[-8, 0, 8].map((dx, i) => (
            <motion.rect
              key={i}
              x={dx - 2}
              y={-34}
              width={4}
              height={34}
              fill={accent.dark}
              initial="rested"
              animate={state}
              style={{ transformBox: 'fill-box', transformOrigin: `${dx}px 0px` }}
              variants={
                i === 2
                  ? {
                      rested: { rotate: 0 },
                      playing: {
                        rotate: [0, 0, 62, 62, 0],
                        transition: {
                          duration: CYCLE,
                          repeat: Infinity,
                          times: [0, f(S.impact), f(S.impact) + 0.06, f(S.resetStart), f(S.resetDone)],
                          ease: 'easeOut',
                        },
                      },
                    }
                  : { rested: { rotate: 0 }, playing: { rotate: 0 } }
              }
            />
          ))}
          {/* Bails — pop off at impact, toward the falling stump, then fade
              back onto the stump tops during the reset window. */}
          {[0, 1].map((i) => (
            <motion.rect
              key={i}
              x={2}
              y={-38}
              width={12}
              height={3}
              rx={1.5}
              fill={accent.dark}
              initial="rested"
              animate={state}
              variants={{
                rested: { y: 0, x: 0, rotate: 0, opacity: 1 },
                playing: {
                  y: [0, 0, -16, -16, 0],
                  x: [0, 0, i === 0 ? 10 : 26, i === 0 ? 10 : 26, 0],
                  rotate: [0, 0, i === 0 ? -60 : 80, i === 0 ? -60 : 80, 0],
                  opacity: [1, 1, 0, 0, 1],
                  transition: {
                    duration: CYCLE,
                    repeat: Infinity,
                    times: [0, f(S.impact), f(S.impact) + 0.1, f(S.resetStart), f(S.resetDone)],
                    ease: 'easeOut',
                  },
                },
              }}
            />
          ))}
        </g>

        {/* The traveling object — carries the real path for one lap of the
            cycle, including flat dwell segments (repeated x/y values) at
            the stumps, so each stage visibly lands before the next begins.
            Children inside swap which sport it currently is. */}
        <motion.g
          initial="rested"
          animate={state}
          variants={{
            rested: { x: FLIGHT_X[0], y: FLIGHT_Y[0] },
            playing: {
              x: FLIGHT_X,
              y: FLIGHT_Y,
              transition: { duration: CYCLE, repeat: Infinity, times: FLIGHT_TIMES, ease: 'easeInOut' },
            },
          }}
        >
          {/* Football — visible from launch through the arrival dwell,
              cuts out fast right at impact (a hit, not a fade). Real spin
              while airborne. */}
          <motion.g initial="rested" animate={state} variants={arrive(S.launch, S.impact, 0.02)}>
            <motion.g
              initial="rested"
              animate={state}
              variants={{
                rested: { rotate: 0 },
                playing: {
                  rotate: [0, 720],
                  transition: { duration: S.stumpsArrive - S.launch, repeat: Infinity, repeatDelay: CYCLE - (S.stumpsArrive - S.launch), delay: S.launch, ease: 'linear' },
                },
              }}
            >
              <circle r="9" fill="#F8FAFC" stroke="#1C1917" strokeWidth="1" />
              <path d="M -3,-6 L 3,-6 L 4,-1 Z" fill="#1C1917" />
              <path d="M -6,3 L -1,7 L -5,9 Z" fill="#1C1917" />
              <path d="M 6,3 L 1,7 L 5,9 Z" fill="#1C1917" />
            </motion.g>
          </motion.g>

          {/* Cricket ball — pops in right at impact, dwells at the fallen
              stumps, hands off to the shuttlecock for the flight onward. */}
          <motion.g initial="rested" animate={state} variants={arrive(S.impact, S.handoff, 0.045)}>
            <circle r="8" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="0.75" />
            <path d="M -8,0 C -3,-3 3,-3 8,0" fill="none" stroke="#FEF2F2" strokeWidth="0.75" />
          </motion.g>

          {/* Shuttlecock — pops in on the handoff, flies its own floaty arc,
              then fades out near the end of its flight — "flown off",
              which is why it doesn't need a hard cut like the football's. */}
          <motion.g initial="rested" animate={state} variants={arrive(S.handoff, S.shuttleExit, 0.08)}>
            {[-42, -21, 0, 21, 42].map((angle, i) => (
              <path
                key={i}
                d="M -2,2 L 2,2 L 1,-16 L -1,-16 Z"
                fill="#F8FAFC"
                stroke="#CBD5E1"
                strokeWidth="0.5"
                transform={`rotate(${angle})`}
              />
            ))}
            <circle cy="4" r="4.5" fill="#D6B370" stroke="#92400E" strokeWidth="0.75" />
          </motion.g>
        </motion.g>
      </svg>
    </div>
  );
}
