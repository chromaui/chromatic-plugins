---
"chromatic-plugins": minor
---

The plugin no longer ships Claude Code hooks, so it behaves the same in every agent, and Anthropic's directory can list it from an unverified organization. What the hooks said now comes from the Chromatic MCP server: after a push or a new pull request, the skills wait for the build with `chromatic_wait_for_build` and follow its `next` field, in place of asking `chromatic_get_latest_build` again every 30 seconds. The agent note `connect-project` offers names that tool and says a `skip-chromatic` label or a skipped Chromatic check means no build is coming. The note goes in `AGENTS.md`, and `connect-project` offers to link it from `CLAUDE.md` with `@AGENTS.md`.
