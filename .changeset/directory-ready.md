---
"chromatic-plugins": minor
---

The plugin has no hooks now. After a push, the Chromatic MCP server says what to do in every client, and the skills wait for a build with `chromatic_wait_for_build` instead of asking again every 30 seconds. Cursor's MCP config moved from `plugins/chromatic` into the Cursor marketplace entry.
