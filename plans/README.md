# Animation improvement plans

Written by `improve-animations` in `plan <description>` mode — each plan
was fully specified up front (either by the user directly, or from a
confirmed `find-animation-opportunities` finding), so no broad audit ran
first for any of these.

| # | Title | Severity | Status |
| --- | --- | --- | --- |
| [001](001-literary-hero-verse-cycling.md) | LiteraryHero: cycle through multiple verses on replay | MEDIUM | DONE |
| [002](002-martial-arts-hero-v-break-shards.md) | MartialArtsHero: pronounced V-shaped break + flying shards | MEDIUM | DONE |
| [003](003-hero-click-affordance-rollout.md) | Roll out ArchivesHero's click affordance to the remaining 22 heroes | MEDIUM | DONE (21/22 — `GeneralFestHero` deferred, see plan file) |

## Execution order

001, 002, and 003 are independent — different files, no shared dependency.
Any order works, including parallel worktrees.

## Notes

- All three plans are additive (new capability, more pronounced existing
  motion, or a missing interaction affordance) — not fixes to broken
  behavior. The underlying animations were otherwise sound and left
  untouched outside each plan's specified scope.
- 003 came out of a `find-animation-opportunities` sweep (finding #1,
  highest leverage: one proven pattern already shipped on `ArchivesHero`,
  missing from the other 22 heroes) — see that finding for the full
  rejected-candidates list from the same sweep (a card-entrance stagger and
  a global color-transition were both considered and explicitly rejected).
- None of these plans introduce `docs-internal/animation-improvements.md`'s
  proposed `motionTokens.js` or off-screen-pause infra — that's a separate,
  not-yet-picked-up scope (see that doc's own priority list).
- Run with `improve-animations execute <plan>` (dispatches an executor
  subagent in an isolated worktree, then reviews the diff against the
  `review-animations` bar) or hand any plan file to any agent directly —
  each is self-contained.
