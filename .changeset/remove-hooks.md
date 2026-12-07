---
'chromatic-plugins': minor
---

Removed the Claude Code prompt hooks so the plugin passes Anthropic's directory validation without requiring Verified organization status. After-push and pull-request build checks now come from the Chromatic MCP server's instructions and `chromatic_wait_for_build`.
