# Find a build from a period that has ended

The API has no list of builds by date, and `lastBuild` only finds the newest
build. To find a build from an earlier range, look builds up by number, which
rises with time.

```graphql
query BuildByNumber($projectId: ID!, $number: Int!) {
  project(id: $projectId) {
    build(number: $number) {
      number
      branch
      status
      createdAt
      isLimited
      uncommittedHash
      browsers {
        key
      }
      ... on CompletedBuild {
        webUrl
        specCount
        testCount
      }
    }
  }
}
```

1. **Find the last build in the range.** Search between 1 and the latest
   build's number, halving the range each time, for the highest number
   created on or before the range's `to`. Skip a number that returns null.
2. **Step back to a usable build.** From there, step down one number at a
   time until a build:
   - is on the default branch,
   - has status `PASSED`, `PENDING`, `ACCEPTED`, `DENIED` or `BROKEN`,
   - is not limited (`isLimited` is false), and
   - is not a local build.
3. **Stop** when a build was created on or before the range's `from`, or
   after 20 steps. Say that no build was found for that period, and report
   the totals without the build table.

## Leave out local builds

`lastBuild` leaves out builds run locally from the Visual Tests addon, but a
lookup by number does not, and a build does not say whether it was local.
Skip any build whose `uncommittedHash` is not empty: it was built from
uncommitted changes on someone's machine, not from a commit in CI. A local
build of a clean checkout has an empty `uncommittedHash` too, so this does not
rule out every one.

Infrastructure upgrade builds reuse the number of the build they replace, so
one number can stand for more than one build. Use the one the API returns.
