---
"chromatic-plugins": minor
---

`explain-snapshot-usage` reads each billing period's own usage, included snapshots and overage in one query, and queries a range only when it is not a whole period. It reports the plan's included snapshots and the overage so far, and splits a change in snapshots per build by TurboSnap, test type and platform instead of saying the API cannot tell.
