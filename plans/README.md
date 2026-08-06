# Animation improvement plans

Written by `improve-animations` in `plan <description>` mode — these two
were fully specified by the user up front, so no broad audit was run first.

| # | Title | Severity | Status |
| --- | --- | --- | --- |
| [001](001-literary-hero-verse-cycling.md) | LiteraryHero: cycle through multiple verses on replay | MEDIUM | TODO |
| [002](002-martial-arts-hero-v-break-shards.md) | MartialArtsHero: pronounced V-shaped break + flying shards | MEDIUM | TODO |

## Execution order

Independent — different files, no shared dependency. Either can go first,
or both can be executed in parallel worktrees.

## Notes

- Both plans are additive (new capability / more pronounced existing motion),
  not fixes to broken behavior — the current animations in both files are
  otherwise sound and were left untouched outside the specified scope.
- Neither plan introduces `docs-internal/animation-improvements.md`'s
  proposed `motionTokens.js` or off-screen-pause infra — that's a separate,
  not-yet-picked-up scope (see that doc's own priority list) and out of
  scope for these two per-hero requests.
- Run with `improve-animations execute <plan>` (dispatches an executor
  subagent in an isolated worktree, then reviews the diff against the
  `review-animations` bar) or hand either plan file to any agent directly —
  each is self-contained.
