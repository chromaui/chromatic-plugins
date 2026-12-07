---
name: get-latest-build
description: Reports the latest Chromatic build for this repository's project, on the current branch unless another is named. Use when the user asks what Chromatic thinks of their branch, whether the build passed or is still running, for the build id the accessibility tools need, or right after a push to see whether Chromatic has built the new commit.
---

# Latest Chromatic build

Answer "what is the state of my branch on Chromatic?", usually with one tool
call, more if the branch has no CI build or its latest build was skipped.

## Steps

1. Get the project id from `chromatic.config.json` at the repository root. If
   the file is missing or has no `projectId`, follow the `connect-project`
   skill first, then return here.
2. Pick the branch: the one the user named when invoking this skill, otherwise
   the output of `git branch --show-current`.
3. Call `chromatic_get_latest_build` with `projectId` and `branches` set to
   `[<branch>]`. When the user asks about a build from the Storybook Visual
   Tests addon, a local build, add `localBuilds: "only"`. For their own local
   builds, pass their `git config user.email` as `localBuildAuthorEmail`
   instead: CI builds still count, so a newer CI build can come back.
4. If no build matches and the answer says local builds were left out,
   follow that hint first: call again with `branches` and `localBuilds` set to
   `"include"`. A build found this way is a local build from the Visual Tests
   addon, maybe a teammate's: say so. If there is still none, call again
   without `branches`, say plainly that the branch has no build yet, and
   report the project's latest build instead.
5. Report the build number, status, result, the branch and commit it was built
   from, the change and awaiting-review counts, and `webUrl`. If
   `isSuperseded` is true, say a newer build exists. If the build is still in
   progress, say so rather than reading results into it.

   If the status is `SKIPPED`, do not give its `webUrl`: Chromatic leaves
   skipped builds out of its build lists, so the link leads nowhere useful.
   Say it was skipped and tested nothing, then call
   `chromatic_get_latest_build` again with the same filters (keep `branches`
   out if step 4 dropped it, and `localBuilds` in if step 4 added it) and
   `statuses` set to `PASSED`, `PENDING`, `ACCEPTED`, `DENIED` and `BROKEN`,
   the builds that produced results.
   Report that build, with its link, as the last one that ran. If none comes
   back, say no build on this branch has run yet.
6. Compare the build's `commit` with `git rev-parse HEAD`; after a skipped
   build, compare the skipped build's commit, not the fallback's. If they
   differ, say the build is for an older commit. A local build can also
   include changes that were never committed, so for one, a matching commit
   does not prove it tested what is committed. Right after a push the new
   build may not exist yet: ask again in about 30 seconds. First ask GitHub
   whether one is coming, with `gh pr view --json labels,headRefOid` and
   `gh pr checks --json name,bucket`. A label that skips Chromatic, such as
   `skip-chromatic`, or a Chromatic check for this commit that was skipped,
   cancelled or failed, means no build is coming: say that, and do not ask
   again.

Explain the status in one sentence, with what to do next, from
[references/build-states.md](references/build-states.md).

This reports the build, not its test results. When the person asked for
more than the status, such as what the changes are, go on in the same turn
with the skill the status points to: `review-visual-changes` for PENDING,
`fix-broken-stories` for BROKEN, or the `fix-accessibility-violations` skill
for accessibility. To look a build up by its number, use the
`query-chromatic` skill.
