---
"chromatic-plugins": patch
---

The skills no longer read, check or name the project token, which Anthropic's directory refuses as a credential read from the user's machine. `run-build` leaves the token to the CLI and asks the user to set it up when the CLI reports it missing, and no longer suggests `npx chromatic@latest`. `review-visual-changes` no longer spells out a `curl` command for saving snapshot images. The agent instructions `connect-project` offers now also say to review changes that wait after a push.
