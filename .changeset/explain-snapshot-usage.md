---
"chromatic-plugins": minor
---

New `explain-snapshot-usage` skill: compares an account's billed snapshots in the current billing period so far with the same stretch of the one before, and splits the change evenly between more or fewer builds and more or fewer snapshots per build. On an account with one project, it also compares stories, tests per story and browsers between a default-branch build from each period. It says that TurboSnap savings and bails are not in the API yet rather than guessing them, checks whether a drop in usage came from a suspended account, says the invoice can differ from usage, and hands off to `reduce-snapshot-usage` to cut usage. When a login can't see billing, or the question isn't about a change over time, it runs `reduce-snapshot-usage` instead. `reduce-snapshot-usage` now hands questions about how usage changed between billing periods to the new skill.
