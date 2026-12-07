# Chromatic

Chromatic's plugin for coding agents. It connects your agent to the hosted Chromatic MCP server at `https://mcp.chromatic.com/mcp` and adds skills for the work around a Chromatic build. Your agent can review visual changes, fix broken, flaky or inaccessible stories, check that a branch is ready to merge, and answer questions about your projects.

## Install

In Claude Code:

```
/plugin marketplace add chromaui/chromatic-plugins
/plugin install chromatic@chromatic
```

Then run `/mcp`, choose the Chromatic server, and sign in to chromatic.com in your browser. The agent registers itself over OAuth, so there is no token to paste.

## Skills

| Skill | What it does |
| --- | --- |
| `get-latest-build` | Reports the latest build for the current branch |
| `review-visual-changes` | Shows which changed snapshots look intended and which look like regressions |
| `fix-broken-stories` | Reads capture errors and fixes their cause |
| `triage-flaky-stories` | Finds why quarantined stories render differently from run to run |
| `fix-accessibility-violations` | Fixes the violations a build reported, then checks the next build |
| `check-merge-readiness` | Lists what is left before a branch can merge |
| `address-review-feedback` | Works through reviewer comments on a build |
| `run-build` | Runs a build from this machine with the repository's Chromatic CLI |
| `connect-project`, `check-project-setup` | Link this repository to its Chromatic project and check the setup |
| `find-existing-component`, `reduce-snapshot-usage`, `query-chromatic` | Find components, cut snapshot usage, and answer other questions |

## Hooks

The plugin has two prompt hooks and no scripts. After `git push` or `gh pr create`, in a repository that uses Chromatic, they remind the agent to check the new build. In any other repository they do nothing.

## Setup and data

- `run-build` needs `chromatic` in the repository's dev dependencies, with the project token set up for the CLI as usual. The skills never read the token.
- The skills ask before accepting or denying changes in Chromatic.
- Documentation: https://www.chromatic.com/docs/mcp · Support: https://www.chromatic.com/docs/support · Privacy: https://www.chromatic.com/docs/privacy-policy
