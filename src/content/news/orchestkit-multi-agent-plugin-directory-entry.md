---
title: "OrchestKit joins Open Orchestrators as a multi-agent coding plugin"
description: "OrchestKit is an MIT-licensed plugin of skills, specialist agents, and lifecycle hooks. On Claude Code it documents parallel subagent workflows for implementation and pull-request review."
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
draft: true
---

OrchestKit has been added to the Open Orchestrators directory as a plugin of skills, specialist agents, and lifecycle hooks for coding-agent hosts. The public repository is [yonatangross/orchestkit](https://github.com/yonatangross/orchestkit). The project site is [orchestkit.dev](https://orchestkit.dev/).

The LICENSE file in that repository is the MIT License, copyright 2026 OrchestKit Contributors. The site and the README both describe the plugin as free, with no OrchestKit account and no paid OrchestKit tier. Model calls still go through the host you already use, such as a Claude Code login. The README names Context7 as a recommended MCP server the plugin does not ship. It states a free tier of 1,000 requests on public repositories, and Context7 Pro at $10 per seat per month.

The README's generated host table is the count to use. On Claude Code 2.1.328 or newer, the core `ork` plugin lists 82 skills, 36 agents, and 163 hooks. A second plugin, `ork-extras`, lists 33 more skills. The repository description's 115 skills is that sum. The same table is narrower on other hosts. Cursor installs the `ork` plugin, and the table marks hooks as not yet available. Codex lists 9 skills and 4 roles, `ork_explorer`, `ork_implementer`, `ork_reviewer`, and `ork_verifier`, and marks hooks as not yet available. Devin, OpenCode, Muse Code, Pi, and Antigravity appear with smaller measured surfaces. The README dates those measurements: pi, Codex CLI, and cursor-agent on 2026-09-08; Antigravity on 2026-09-18; Devin, Antigravity 1.5.14, OpenCode 1.19.6, and Muse Code 1.4.25 on 2026-11-22.

The orchestration surface is documented on the [multi-agent patterns](https://orchestkit.dev/docs/agents/multi-agent-patterns) page, retrieved 2026-12-04. `/ork:implement` is described as a phased workflow. A full-stack scope can run up to 14 agents: five in a design phase, five in an implementation phase, and four in a validation phase. Agents in one phase run together and do not communicate with each other. The next phase starts after that phase finishes. `/ork:review-pr` dispatches six specialist reviewers at once, and a seventh when the pull request includes AI or ML code. The page says nested delegation, available since Claude Code 2.1.172, is a prompt grant. Claude Code does not enforce the parenthesized agent list. Depth telemetry is dormant because hook payloads carry no parent link. These workflows run inside the host. They are skill instructions for that host's task tool.

The latest non-prerelease tag is [v10.22.1](https://github.com/yonatangross/orchestkit/releases/tag/v10.22.1), published 2026-12-04. Its release notes record a docs-site dependency bump, dompurify from 3.4.18 to 3.5.1. They do not describe a change to the agent workflows. The repository was created 2025-12-31. GitHub listed 314 stars on 2026-12-04. The default branch had a push the same day.

The README's observation section says hook events are written on the machine, including `~/.local/state/orchestkit/events.jsonl`, and that remote sync is off. It says there is no analytics ping. A remote POST happens only when you set a hook URL and token, a telemetry sink, or the opt-in TypeSafe settings. Those TypeSafe settings send a redacted slice of a prompt to `api.typesafe.ai`. By default, a session-identity hook can run `claude -p --model haiku` on the first prompt unless `ORK_SESSION_IDENTITY=0`.

For a team that ships a page or app with these workflows, a separate measurement loop is available. Install product analytics on the project the agents changed, apart from OrchestKit. After the change is deployed, read visits, sources, and the activation event you defined. Use that evidence when choosing the next task. OrchestKit's local hook log is a record of hook events on the machine. It is not product usage, and this loop is not an OrchestKit integration.

Source confidence: high for the LICENSE file, the repository, the site, the host table, the v10.22.1 publish time, and the multi-agent patterns page. The workflows were not executed for this note.

Evidence:

- [OrchestKit website](https://orchestkit.dev/)
- [OrchestKit GitHub repository](https://github.com/yonatangross/orchestkit)
- [LICENSE](https://github.com/yonatangross/orchestkit/blob/main/LICENSE)
- [README host table and observation section](https://github.com/yonatangross/orchestkit/blob/main/README.md)
- [Multi-agent patterns](https://orchestkit.dev/docs/agents/multi-agent-patterns)
- [v10.22.1 release](https://github.com/yonatangross/orchestkit/releases/tag/v10.22.1)

Explicit non-claims:

- This note does not claim OrchestKit launches Claude Code, Codex, and other harnesses as separate processes. The documented agents are subagents of the host.
- This note does not claim every host receives 36 agents and 163 hooks. The README host table is the limit.
- This note does not claim nested delegation is enforced by Claude Code. The patterns page says the grant is advisory and that depth telemetry is dormant.
- This note does not claim a native OrchestKit integration with Agent Analytics.
- This note does not claim model use is free. The plugin has no OrchestKit fee. The host, and any optional Context7 Pro or TypeSafe call, are separate.
- The official v10.22.1 release media is a title card, not a capture of a running session, so this note has no product image.
