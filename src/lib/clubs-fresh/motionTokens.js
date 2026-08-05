// src/lib/clubs-fresh/motionTokens.js
//
// FRESH-START PILOT — named motion constants instead of one-off literals
// per file. docs-internal/animation-improvements.md §1c flags this exact
// gap project-wide ("every hero's Framer Motion animation is JS, and JS
// has no equivalent [to tokens.css]") as Priority 1 infra work, not yet
// done. This file is that fix, scoped to the three pilot heroes only.
//
// Custom cubic-bezier curves, not Framer's built-in 'easeOut'/'easeInOut'
// keyword strings — per emil-design-eng, the built-ins are "too weak" and
// lack the punch of an intentional curve.

export const EASE = {
  out: [0.23, 1, 0.32, 1], // strong ease-out — entrances, reveals
  inOut: [0.77, 0, 0.175, 1], // strong ease-in-out — on-screen movement
};

// Springs, per apple-design: critically damped (bounce 0) is the default
// for anything settling into place; a slight bounce is reserved for the
// one beat per hero that actually earned momentum first.
export const SPRING = {
  settle: { type: 'spring', duration: 0.5, bounce: 0 },
  arrive: { type: 'spring', duration: 0.5, bounce: 0.25 },
};
