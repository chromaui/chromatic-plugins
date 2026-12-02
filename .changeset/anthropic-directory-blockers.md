---
"chromatic-plugins": patch
---

Removes the Claude Code hooks, which Anthropic's directory accepts only from Verified organizations. The MCP server's instructions still tell your agent to check the Chromatic build after a push. `fix-accessibility-violations` no longer mentions the project token, and `review-visual-changes` no longer shows a download command.
