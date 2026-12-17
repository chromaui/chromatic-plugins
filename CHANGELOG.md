# Changelog

All notable changes to the Chromatic plugins. Versions follow semver; the
version in `.claude-plugin/plugin.json` is the one installed users see.

## 0.13.0

### Minor Changes

- 9b6879f: New `explain-snapshot-usage` skill: reports an account's billed snapshots in a billing period, and compares the current period so far with the same stretch of the one before, splitting the change evenly between more or fewer builds and more or fewer snapshots per build. It uses a period as in progress only when Chromatic marks it current, and otherwise compares the two latest finished periods. It says what the API cannot tell yet rather than guessing, checks whether a drop in usage came from a suspended account and looks up the reason in the schema, says the invoice can differ from usage, and hands off to `reduce-snapshot-usage` to see where a build's snapshots go. When a login can't see billing, it links the billing page and runs `reduce-snapshot-usage`. `reduce-snapshot-usage` now hands questions about billed snapshots in a period to the new skill.

## 0.12.2

### Patch Changes

- 8de98d3: `reduce-accessibility-violations` declares the tests cursor as `ID`, as the schema does, so `chromatic_query` no longer refuses the query that pages through a branch's tests.

## 0.12.1

### Patch Changes

- b1dd8cf: Skills push a fix or run a Chromatic build only with the person's yes. Asking for the push in their own message counts as that yes; otherwise the skill says which files and branch the push covers and waits. On the default branch it always asks.

## 0.12.0

### Minor Changes

- ca1cb45: The plugin has no hooks now. After a push, the Chromatic MCP server says what to do in every client, and the skills wait for a build with `chromatic_wait_for_build` instead of asking again every 30 seconds. Cursor's MCP config moved from `plugins/chromatic` into the Cursor marketplace entry.

## 0.11.1

### Patch Changes

- e8b47b6: `fix-accessibility-violations` and `reduce-accessibility-violations` describe a refused call in terms of the permission the connection lacks and ask you to reconnect Chromatic. Neither skill works differently.

## 0.11.0

### Minor Changes

- 327fd34: New `reduce-accessibility-violations` skill: ranks the accessibility violations a project still has on a branch, accepted ones included, worst first with the stories each rule fails in, then fixes the worst rule at its source and checks it is gone after the next build. Without a named branch it reads the project's default branch, which every plan can, says when another branch's overview needs the accessibility package for Enterprise plans, and does not call a branch clean when Chromatic has no build for it or never measured accessibility on it. `fix-accessibility-violations` now hands the whole-library backlog to the new skill and keeps to what one build added.

### Patch Changes

- 327fd34: The review, broken-story and flaky-story skills now give trace viewer links with the same sentence, which tells the agent to write the link out in full even though it cannot open the trace, and the `query-chromatic` recipe for how one story was captured has the steps in full. The flaky-story skill now reads each unstable test's capture before the code and reports each story in a fixed shape that includes the trace viewer link.

## 0.10.2

### Patch Changes

- 14b0954: The skills no longer read or check the project token, which Anthropic's directory refuses as a credential read from the user's machine. `run-build` leaves the token to the CLI, runs only the CLI the repository pins, and no longer suggests `npx chromatic@latest`. `review-visual-changes` no longer spells out a `curl` command for the snapshot images; it tells the agent to download each one with a single command of its own, which the person can allow. The plugin folder now has a README, which the directory reads for the listing.

## 0.10.1

### Patch Changes

- 9bb0748: Smaller models follow the skills more closely. The push hooks now count a Chromatic step in CI, not only a `chromatic.config.json`, as a sign that Chromatic tests the repository, so projects that run Chromatic only in CI still get the build check. The review skill checks how every unexplained change was captured and always ends with the reply or question that accepts the expected changes, saying in it when the verdicts are unconfirmed. Trace viewer links are URL-encoded, kept to the reply because they expire, and given beside the test's lasting link. The latest-build skill goes on to the review or the broken-story fix when the person asked for more than the status, and the merge-readiness skill runs the review when the person wants the waiting changes judged and asks before any other hand-off.

## 0.10.0

### Minor Changes

- 3e24fad: The plugin now follows the Agent Skills and Agent Plugins 1.0.0 specifications. Skills carry only the frontmatter the Agent Skills spec defines, so `run-build` no longer sets `disable-model-invocation`: Claude Code and Cursor may now pick it, but its description limits it to explicit requests, and it runs a build only after the user says yes to the exact command shown. Codex keeps it explicit-only through its `agents/openai.yaml`. Skills name `query-chromatic` recipes by their headings instead of linking into another skill's folder, and `check-merge-readiness` offers a build rather than starting one. Cursor's manifest and MCP config moved out of the portable package to `plugins/chromatic/.cursor-plugin`, beside the Claude Code manifest, so the only client-specific files left in the package are the per-skill Codex metadata Agent Skills allows. CI now checks every skill against the Agent Skills spec.

## 0.9.2

### Patch Changes

- 6683c7d: Skills now follow the repository's own Chromatic settings and the user's role. `run-build` reads the config file and `chromatic` script the CLI will use, shows the exact command before running it, no longer pairs a narrow scope with TurboSnap in a way the CLI refuses, warns about settings that auto-accept changes or change the exit code, and asks before building when the user's role cannot start builds. `get-latest-build` and `check-merge-readiness` no longer link skipped builds and report the last build that ran instead. The accessibility skills say accessibility tests are only available on Storybook projects instead of suggesting they be turned on.
- 58fad90: In Claude Code, after a push or a new pull request, the agent stops looking for a Chromatic build when GitHub shows none is coming: a label that skips Chromatic, or a Chromatic check that was skipped, cancelled or failed. It no longer says a build is running when none has started. A normal push still waits for its build. The `get-latest-build` and `review-visual-changes` skills check the same way, in every agent.

## 0.9.1

### Patch Changes

- 60bf345: After a push or a new pull request in a repository with no chromatic.config.json, the hook now tells the agent to say nothing about Chromatic, instead of leaving it to report that there is no build to check.

## 0.9.0

### Minor Changes

- b1b8cc4: The Claude Code hooks are now prompt hooks, which the Claude plugin directory accepts from any organization. After a push or a new pull request, a hook still tells the agent to check the Chromatic build. The session start reminder and the background build watcher are gone, because prompt hooks cannot run on session start or wait in the background.

## 0.8.2

### Patch Changes

- f78f09c: The review skill no longer treats "accept the changes" as a go-ahead for changes it judged to be regressions. It names the build, the tests it would accept and the ones it would leave, and asks before changing anything.

## 0.8.1

### Patch Changes

- 92cea02: The OpenAI listing declares that the plugin sells nothing.

## 0.8.0

### Minor Changes

- a50c9b0: Cursor can now install the plugin and sign in. Cursor reads the same skills as Codex from `plugins/chromatic/agent-plugin`, and its own manifest gives it the client ID it needs to log in to Chromatic. Nothing changes for Claude Code or Codex.

## 0.7.0

### Minor Changes

- 0427f47: Codex now installs the plugin from `plugins/chromatic/agent-plugin`, a package in the open [Agent Plugins](https://agent-plugins.org) format that other agents can install too. It holds the skills, the MCP server and the icon, and no hooks. Claude Code reads the same skills from it and keeps its hooks beside it. Nothing changes for Claude Code users; Codex users get the new location with `codex plugin marketplace upgrade chromatic`.

## 0.6.1

### Patch Changes

- 893e5c6: The review, broken-story and flaky-story skills now read a capture's warnings, DOM snapshot and Playwright trace, to tell a font or image that failed to load from a real regression and to link the trace viewer.
- 893e5c6: The skills now say a limited build took no snapshots. They used to say it captured one story per component, which is no longer how Chromatic limits a build.

## 0.6.0

### Minor Changes

- 0a1e583: Connecting a project now offers to add a short Chromatic section to the repository's AGENTS.md or CLAUDE.md, so agents check Chromatic after pushing and before merging.
- c5dce7b: When Chromatic refuses an accept or deny because a newer build replaced the one you named, the agent now reviews the newer build and asks before acting on it.
- ee7a5e5: The query skill points how-to questions at the Chromatic docs index instead of a web search.
- ed16e65: When the Chromatic server is signed out, Claude Code now tells you to run `/mcp` to sign in and carries on with your work.

### Patch Changes

- ed676b1: `check-merge-readiness` no longer calls a fully accepted build "not ready". It used to require `testCount(reviewable: true)` to be 0, but that count includes changes that were already accepted. It now checks that no test is still pending. The branch-build recipe in `query-chromatic` counts pending tests for the same reason.

## 0.5.7

### Patch Changes

- 275af51: The plugin has an icon, and links to Chromatic's documentation, support, privacy policy and terms of service, for plugin directory listings.

## 0.5.6

### Patch Changes

- The hooks now check the commit in the repository the agent is working in, which Claude Code names in each hook's input. In a worktree session, such as one the Claude desktop app starts, the background watcher used to read the main checkout's commit, so it woke the agent within seconds about the wrong build and never about the one just pushed.

## 0.5.5

### Patch Changes

- The session start hook passes the `chromatic.config.json` path to your agent only when it is a plain path, so a folder name in a cloned repository cannot add text to the agent's instructions.

## 0.5.4

### Patch Changes

- The query skills give the Chromatic MCP's new answer limit of 100,000 characters.

## 0.5.3

### Patch Changes

- `query-chromatic` no longer says a capture's rendered DOM, its trace or interaction test failures are missing from the API.

## 0.5.2

### Patch Changes

- `fix-broken-stories` and `query-chromatic` read a capture's `links` for the error report, the rendered DOM and the Playwright trace, in place of the deprecated `errorsJsonUrl`.

## 0.5.1

### Patch Changes

- When you name the tests to accept or deny, such as "accept the Button change on build 42", the agent does it instead of asking you again. A go-ahead like "ship it" still gets one question that names the tests and the build.
- Seven skills are reworded so they start on plain requests and do what they describe. `reduce-snapshot-usage` gives the link to the Manage screen, `connect-project` looks a project up when you only ask which one it is, `check-project-setup` reports UI Tests being off as a failed check, and `query-chromatic` never reads a project token.
  
  `fix-accessibility-violations` no longer stops on a build that is only waiting for review, pushes its fix on a feature branch without asking, and keeps checking until the new build finishes.

## 0.5.0

### Minor Changes

- `review-visual-changes` shows you before, after and diff pictures, groups the changes your code explains, leaves out changes still waiting on your default branch, and asks before it accepts anything.
- Your agent now checks Chromatic on its own after it pushes or opens a pull request, in a repository that has a `chromatic.config.json`. In Claude Code the plugin ships three hooks for this. Two add a note for the agent. The third waits in the background for the build and wakes the agent when it finishes, by reading Chromatic's status on the commit from GitHub with the `gh` CLI. None of them changes anything. Codex gets no hooks, so the plugin asks for no hook trust there.

### Patch Changes

- `check-merge-readiness` carries its own query, reports accessibility as "not measured" when a build has no accessibility data, and treats Chromatic's status on the pull request as the gate, not the CI job.

## 0.4.1

### Patch Changes

- Link straight to a project's Manage screen and quarantine dashboard, and use each quarantined story's issue rate to judge whether it can come back.

## 0.4.0

### Minor Changes

- Find the project id from the repository's git remote, so most repositories connect without pasting a link.
- Accept, deny, quarantine and unquarantine tests when you ask, with the new `chromatic_mutate` tool.

## 0.3.1

### Patch Changes

- Installs copy only the plugin, not the whole repository, so they no longer carry the release tooling or install its dependencies.
- The plugin listing now describes the review, flaky story, merge readiness and API query skills, not only builds and accessibility.

## 0.3.0 - 2026-09-25

Skills for the common jobs an agent can now do with the Chromatic public
API. They need the Chromatic MCP's `chromatic_search_schema` and
`chromatic_query` tools.

### Added

- `query-chromatic` answers questions about builds, tests, snapshots,
  reviewer comments, branches and published components, starting from
  tested queries and searching the API for anything else.
- `fix-broken-stories` finds the stories a build could not capture, fixes
  the cause, and checks the fix on the next build.
- `review-visual-changes` compares each changed snapshot with the code
  change, and flags the changes the code does not explain.
- `address-review-feedback` turns reviewer comments into changes and drafts
  a reply for each thread.
- `run-build` runs a build from this machine for just the stories being
  changed, and reports the result.
- `check-merge-readiness` says whether a branch is ready to merge from
  Chromatic's side, and lists what is left if not.
- `reduce-snapshot-usage` shows where a project's snapshots go, and proposes
  story changes that use fewer without losing coverage.
- `triage-flaky-stories` finds quarantined and unstable stories, and fixes
  what makes them render differently from run to run.
- `find-existing-component` checks the repository and the published
  Storybook for a component before an agent builds a new one.
- `check-project-setup` checks that the repository is connected to the
  right project, and that the project is set up to test it.

### Changed

- `get-latest-build` explains each build status and what to do next.

## 0.2.2 - 2026-09-23

### Changed

- `fix-accessibility-violations` reads accepted violations, which the
  Chromatic MCP now returns. An empty diff now means no violations, and only
  a missing result means unknown. A story marked
  `ACCEPTED` was already signed off, so the agent asks before fixing it. A
  fix is confirmed from the story's diff on the next build, not by the story
  leaving the roll-up, which also lists improvements.

## 0.2.1 - 2026-09-21

### Changed

- The skills refer to each other by name ("the `connect-project` skill") and
  no longer by `/chromatic:connect-project`. That spelling is Claude Code's;
  Codex invokes the same skill as `$connect-project`, and both agents read
  the same file.

## 0.2.0 - 2026-09-10

### Added

- `/chromatic:connect-project`: finds the repository's Chromatic project id,
  or asks the user for a project link and writes `chromatic.config.json` so
  the tools stop asking. Every tool takes a `projectId`, and until now a
  repository without the file was a dead end.
- `/get-latest-build [branch]`: reports the latest build for the current
  branch. Tools are called by the agent from conversation and are never slash
  commands in either agent; skills are, so the build tool now has one named
  after it. Claude Code also lists it as `/chromatic:get-latest-build`.

### Removed

- The `connect-storybook` command. It registered the Hosted Storybook MCP,
  a different server that serves one published Storybook's component docs,
  and only Claude Code could see it. The README keeps the one-line
  `mcp add` for people who want that server.

### Changed

- The skill is `fix-accessibility-violations`, no longer
  `fixing-accessibility-violations`. Invoke it as
  `/chromatic:fix-accessibility-violations` in Claude Code and
  `$fix-accessibility-violations` in Codex.
- The skill no longer stops when `chromatic.config.json` is missing; it
  follows `/chromatic:connect-project` instead. It also no longer suggests
  `/chromatic:connect-storybook` for a missing project id, which never
  created the file.
- The manifests carry what the plugin directories render: repository,
  keywords, and a category for Claude Code; the same plus the `interface`
  block (display name, example prompts, brand color, policy links) for Codex,
  and an install policy on the Codex marketplace entry. Each skill's Codex
  manifest carries an example prompt.
- CI refuses a `commands/` directory and requires every skill to ship its
  Codex manifest, so the two agents cannot drift apart.
- The skill says an empty diff is not a clean story. Chromatic diffs only the
  rules that changed, so a story whose violations were all accepted earlier
  and did not move comes back with no rules; the skill points at the test page
  instead of calling it violation free.

## 0.1.1 - 2026-09-02

### Fixed

- Codex could not connect. A fresh `codex plugin add` read the Claude Code
  `.mcp.json`, which carried a `${CHROMATIC_MCP_URL:-...}` URL that Codex does
  not expand, so `codex mcp login` failed with "relative URL without a base".
  The server is now declared once, in `.mcp.json`, with a plain production
  URL, and both agents read it.
- The server showed up in Claude Code as `chromatic:mcp` while the README said
  to pick `chromatic`. It is now named `chromatic` everywhere.

### Changed

- The environment variable override for the endpoint is gone. The plugin
  always connects to production.
- The README now includes the `codex mcp login chromatic` step Codex needs.
- CI rejects a `.mcp.json` that contains a variable.

## 0.1.0 - 2026-09-02

First release: the marketplace manifest, the Chromatic plugin for Claude Code
and Codex, the fixing-accessibility-violations skill, and the connect-storybook
command.
