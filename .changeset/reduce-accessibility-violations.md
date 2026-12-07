---
"chromatic-plugins": minor
---

New `reduce-accessibility-violations` skill: ranks the accessibility violations a project still has on a branch, accepted ones included, worst first with the stories each rule fails in, then fixes the worst rule at its source and checks it is gone after the next build. Without a named branch it reads the project's default branch, which every plan can, says when another branch's overview needs the accessibility package for Enterprise plans, and does not call a branch clean when Chromatic has no build for it or never measured accessibility on it. `fix-accessibility-violations` now hands the whole-library backlog to the new skill and keeps to what one build added.
