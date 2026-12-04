---
title: "OrchestKit joins Open Orchestrators as a multi-agent coding plugin"
description: "OrchestKit is a free MIT plugin of skills and specialist agents that you can pair with Agent Analytics in the same editor."
date: 2026-12-04T08:20:00Z
playerSlug: "orchestkit"
sourceName: "OrchestKit multi-agent patterns"
sourceUrl: "https://orchestkit.dev/docs/agents/multi-agent-patterns"
category: "Directory update"
tags:
  - orchestration
  - claude-code
  - skills
  - subagents
  - mit
draft: false
ogImage: "/images/news/orchestkit-homepage-hero.webp"
---

![OrchestKit homepage: the headline Stop explaining your stack, host install chips, and the Claude Code install card.](/images/news/orchestkit-homepage-hero.webp)

*Homepage hero from [orchestkit.dev](https://orchestkit.dev/), captured 2026-12-04.*

## What it is

OrchestKit is a plugin of skills, specialist agents, and lifecycle hooks for a coding agent you already run. The site is [orchestkit.dev](https://orchestkit.dev/), the repository is [yonatangross/orchestkit](https://github.com/yonatangross/orchestkit), and on 2026-12-04 GitHub listed 314 stars, with [v10.22.1](https://github.com/yonatangross/orchestkit/releases/tag/v10.22.1) as a docs-site dependency bump. The [README](https://github.com/yonatangross/orchestkit/blob/main/README.md) host table lists 82 skills, 36 agents, and 163 hooks on Claude Code 2.1.328 or newer, plus 33 opt-in skills, while Cursor gets the same plugin with hooks marked not yet and Codex lists 9 skills and 4 roles.

## How the multi-agent workflows run

On the [multi-agent patterns](https://orchestkit.dev/docs/agents/multi-agent-patterns) page, read 2026-12-04, a full-stack implement workflow can run up to 14 specialist subagents in phases (five, then five, then four), and agents in one phase do not talk to each other. The review workflow sends six reviewers at once, and a seventh when the pull request includes AI or ML code. Nested delegation is a prompt grant Claude Code does not enforce, and the page says depth telemetry is dormant.

## Cost and license

The [LICENSE](https://github.com/yonatangross/orchestkit/blob/main/LICENSE) file is MIT, copyright 2026 OrchestKit Contributors. The site and README call the plugin free, with no OrchestKit account, and model use still goes through the host. Context7 is a recommended server the plugin does not ship, with 1,000 free requests and Pro at $10 per seat per month.

## Privacy and telemetry

Hook events stay on the machine, remote sync is off, and there is no analytics ping. A remote post happens only if you set a hook URL and token, a telemetry sink, or the opt-in TypeSafe settings, which send a redacted slice of a prompt to api.typesafe.ai. Unless turned off, a session-identity hook can send the branch name and the start of the first prompt to the host model.

## Use OrchestKit with Agent Analytics

Go from a question to a shipped fix without leaving the editor. These are two tools in that editor, not a native integration. Connect Agent Analytics to the same coding agent with its MCP server ([setup](https://docs.agentanalytics.sh), [walkthrough](https://docs.agentanalytics.sh/guides/orchestkit/)).

1. Ask where the site loses signups. Funnels need Pro and tracked signup events.
2. Hand the fix to an OrchestKit workflow such as /ork:implement, and review it with /ork:review-pr.
3. Deploy, then about a week later ask Agent Analytics to compare before and after, and whether to keep, revert or extend the change.

Example prompts:

- "Where does this project lose people between the first page and a signup? Use the project's activation events, and say so if they are not defined."
- "Take that finding into /ork:implement, then run /ork:review-pr on the change before it ships."
- "The change shipped on this date. On ship day plus 8, compare signups and tell me whether to keep, revert, or extend."
