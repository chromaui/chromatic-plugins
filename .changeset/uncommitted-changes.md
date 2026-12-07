---
"chromatic-plugins": patch
---

The `get-latest-build` skill now tells the person when a build from `chromatic_get_latest_build` has an `uncommittedHash`, meaning it was built with uncommitted changes, so a build from the Visual Tests addon is not reported as testing exactly what is committed.
