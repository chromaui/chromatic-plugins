---
"chromatic-plugins": patch
---

The review, broken-story and flaky-story skills now give trace viewer links with the same sentence, which tells the agent to write the link out in full even though it cannot open the trace, and the `query-chromatic` recipe for how one story was captured has the steps in full. The flaky-story skill now reads each unstable test's capture before the code and reports each story in a fixed shape that includes the trace viewer link.
