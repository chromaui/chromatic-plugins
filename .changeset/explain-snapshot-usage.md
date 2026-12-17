---
"chromatic-plugins": minor
---

New `explain-snapshot-usage` skill: reports an account's billed snapshots in a billing period, and compares the current period so far with the same stretch of the one before, splitting the change evenly between more or fewer builds and more or fewer snapshots per build. It uses a period as in progress only when Chromatic marks it current, and otherwise compares the two latest finished periods. It says what the API cannot tell yet rather than guessing, checks whether a drop in usage came from a suspended account and looks up the reason in the schema, says the invoice can differ from usage, and hands off to `reduce-snapshot-usage` to see where a build's snapshots go. When a login can't see billing, it links the billing page and runs `reduce-snapshot-usage`. `reduce-snapshot-usage` now hands questions about billed snapshots in a period to the new skill.
