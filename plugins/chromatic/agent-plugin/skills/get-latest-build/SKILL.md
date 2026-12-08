---
name: get-latest-build
description: Reports the latest Chromatic build for this repository's project, on the current branch unless another branch or a pull request is named. Use when the user asks what Chromatic thinks of their branch or pull request, whether the build passed or is still running, for the build id the accessibility tools need, or right after a push to see whether Chromatic has built the new commit.
---

# Latest Chromatic build

Answer "what is the state of my branch or pull request on Chromatic?" in as few
tool calls as it takes, usually one.

## Steps

1. Get the project id from `chromatic.config.json` at the repository root. If
   the file is missing or has no `projectId`, follow the `connect-project`
   skill first, then return here.
2. If the user named a pull request or merge request, by number or by link,
   follow [From a pull request](#from-a-pull-request) and go on from step 5.
   Otherwise pick the branch: the one the user named when invoking this skill,
   otherwise the output of `git branch --show-current`.
3. Call `chromatic_get_latest_build` with `projectId` and `branches` set to
   `[<branch>]`.
4. If no build matches, call again without `branches`, say plainly that the
   branch has no build yet, and report the project's latest build instead.
5. Report the build number, status, result, the branch and commit it was built
   from, the change and awaiting-review counts, and `webUrl`. A build that has
   not started yet has no `webUrl`: say it is still starting. If
   `isSuperseded` is true, say a newer build exists. If the build is still in
   progress, say so rather than reading results into it.

   If the status is `SKIPPED`, do not give its `webUrl`: Chromatic leaves
   skipped builds out of its build lists, so the link leads nowhere useful.
   Say it was skipped and tested nothing, then call
   `chromatic_get_latest_build` again with the same filters (keep `branches`
   out if step 4 dropped it) and `statuses` set to `PASSED`, `PENDING`,
   `ACCEPTED`, `DENIED` and `BROKEN`, the builds that produced results.
   Report that build, with its link, as the last one that ran. If none comes
   back, say no build on this branch has run yet.
6. Compare the build's `commit` with `git rev-parse HEAD`; after a skipped
   build, compare the skipped build's commit, not the fallback's. If they
   differ, say the build is for an older commit. Right after a push the new
   build may not exist yet: ask again in about 30 seconds. First ask GitHub
   whether one is coming, with `gh pr view --json labels,headRefOid` and
   `gh pr checks --json name,bucket`. A label that skips Chromatic, such as
   `skip-chromatic`, or a Chromatic check for this commit that was skipped,
   cancelled or failed, means no build is coming: say that, and do not ask
   again.

## From a pull request

Run this with `chromatic_query`. `number` is the number in the pull request's
URL. On GitLab it is the merge request's IID.

```graphql
query PullRequestBuild($projectId: ID!, $number: Int!) {
  project(id: $projectId) {
    lastBuildForPullRequest(number: $number) {
      id
      number
      status
      branch
      commit
      isSuperseded
      ... on StartedBuild {
        webUrl
      }
      ... on CompletedBuild {
        webUrl
        result
        changeCount: testCount(results: [CHANGED, ADDED])
        pendingCount: testCount(statuses: [PENDING], reviewable: true)
      }
    }
  }
}
```

`chromatic_query` allows one alias per query besides count names such as
`pendingCount`. `changeCount` is that one alias, so do not add another.

It never returns a `SKIPPED` build. For a pull request from a fork in another
account, it finds builds whose `branch` reads `owner:branch`.

Null means one of these:

- The pull request does not exist.
- It has no build, or only `SKIPPED` builds.
- It comes from a fork that was deleted, that Chromatic cannot read, or that is
  in the same account as this repository.
- The project is on Azure DevOps or is not linked to a repository. Then it is
  always null.

Say that plainly, and do not report a build from another branch as this pull
request's. If the pull request comes from this repository, not a fork, and you
know its branch, go back to step 3 with that branch, and skip step 4 if
nothing matches. Never do this for a fork: its branch name can match a
different branch here.

An error saying Chromatic could not get an answer from the git provider means
just that. It does not mean the pull request is missing. Say so and suggest
trying again later. If the pull request comes from this repository, not a
fork, you can go back to step 3 with its branch meanwhile, skipping step 4.

A `RATE_LIMITED` error means too many pull request lookups in the last minute.
Do not retry in a loop. For a pull request from this repository, go back to
step 3 with its branch, skipping step 4. For a fork, wait a minute and ask
once more, or tell the person to try again shortly.

In step 6, compare against the pull request's head commit, not `HEAD`, unless
its branch is checked out.

## Reading the result

Explain the status in one sentence, with what to do next, from
[references/build-states.md](references/build-states.md).

This reports the build, not its test results. When the person asked for
more than the status, such as what the changes are, go on in the same turn
with the skill the status points to: `review-visual-changes` for PENDING,
`fix-broken-stories` for BROKEN, or the `fix-accessibility-violations` skill
for accessibility. To look a build up by its number, use the
`query-chromatic` skill.
