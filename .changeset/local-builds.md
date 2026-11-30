---
"chromatic-plugins": patch
---

Agents can now find builds from the Storybook Visual Tests addon. The `get-latest-build` skill asks `chromatic_get_latest_build` for local builds when the user asks about one, and for the user's own local builds when the branch has no CI build.
