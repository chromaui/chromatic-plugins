---
"chromatic-plugins": patch
---

The skills no longer read or check the project token, which Anthropic's directory refuses as a credential read from the user's machine. `run-build` leaves the token to the CLI, runs only the CLI the repository pins, and no longer suggests `npx chromatic@latest`. `review-visual-changes` no longer spells out a `curl` command for the snapshot images.
