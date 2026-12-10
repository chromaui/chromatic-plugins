---
"chromatic-plugins": minor
---

New `explain-snapshot-usage` skill: compares an account's billed snapshots in the current billing period with the one before, splits the change into more or fewer builds and more or fewer snapshots per build, and for the project's default branch compares stories, tests per story and browsers between a build from each period. It says that TurboSnap savings and bails are not in the API yet rather than guessing them, and hands off to `reduce-snapshot-usage` to cut usage. `reduce-snapshot-usage` now hands questions about a period's usage to the new skill.
