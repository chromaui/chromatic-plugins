---
"chromatic-plugins": patch
---

Removes the Claude Code hooks, which Anthropic's directory accepts only from Verified organizations. The MCP server's instructions still tell your agent to check the Chromatic build after a push. The skills no longer read, check or name the project token: `run-build` leaves it to the CLI and asks the user to set it up when the CLI reports it missing. `run-build` no longer suggests running the latest CLI from npm, and `review-visual-changes` no longer shows a download command.
