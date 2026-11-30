---
"chromatic-plugins": patch
---

In Claude Code, after a push or a new pull request, the agent stops looking for a Chromatic build when GitHub shows none is coming: a label that skips Chromatic, or a Chromatic check that was skipped, cancelled or failed. It no longer says a build is running when none has started. A normal push still waits for its build. The `get-latest-build` and `review-visual-changes` skills check the same way, in every agent.
