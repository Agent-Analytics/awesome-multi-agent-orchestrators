---
title: "Agno 3.1.12 to 3.2.1: native agent approvals, a Super Agent that does the work, A2A v1.0 and cost metrics"
description: "A catch-up on Agno releases from Oct 29 to Nov 17, 2026: Claude and Codex permission requests in the AgentOS approval UI, a Super Agent that runs tools directly, daily cost and token metrics, A2A v1.0 with stored tasks, a Slack interface with Stop and approvals, and session compaction stats."
date: 2026-11-27T08:00:00Z
playerSlug: "agno"
sourceName: "Agno GitHub releases"
sourceUrl: "https://github.com/agno-agi/agno/releases/tag/v3.2.0"
category: "Release"
tags:
  - orchestration
  - human-in-the-loop
  - a2a
  - observability
  - open-source
draft: false
ogImage: "/images/players/agno/agno-platform-context.jpg"
---

Agno, the Apache-2.0 Python platform that runs agents, teams and workflows as services on AgentOS, shipped `v3.1.12` (Oct 29), `v3.2.0` (Nov 12) and `v3.2.1` (Nov 17), 2026. This note covers the user-facing changes from `agno-agi/agno`. Most small fixes and tool updates are omitted.

What a human gets: less time spent babysitting agents and a clearer view of what they cost. Claude and Codex permission requests now land in the AgentOS approval queue, Slack users can stop a run or approve it in the thread, and AgentOS now tracks daily tokens and cost.

![Agno homepage, "A new architecture for multi-agent systems", with Try AgentOS and Contact us buttons.](/images/players/agno/agno-platform-context.jpg)

*Agno homepage screenshot captured in April 2026, from the [Agno player page](/players/agno/) assets. Not a view of the features below.*

## Approvals for Claude and Codex agents

**Native requests reach AgentOS.** In `v3.1.12`, permission requests from Agno's `ClaudeAgent` and `CodexAgent` show up in the AgentOS chat and Approvals views as a paused run. Resolve and Continue Run send the decision back to the same execution without replaying the prompt. Each harness keeps its own policy: Claude its `permission_mode`, Codex `approval_policy="on-request" | "untrusted" | "never"`. A `CodexAgent` with no approval settings now runs under `on-request`, so a request that used to go nowhere pauses the run, for up to `hitl_timeout` (900 seconds by default) ([v3.1.12 release notes](https://github.com/agno-agi/agno/releases/tag/v3.1.12)).

**Stored like other components.** `v3.2.0` lets `ClaudeAgent` and `CodexAgent` be saved, versioned, listed and run through the components API. Settings that cannot be stored fail with an error instead of being dropped ([PR 11268](https://github.com/agno-agi/agno/pull/11268)).

## A Super Agent that does the work itself

**Direct tools.** In `v3.2.0`, Super Agent stops routing requests through manager members and runs the work with its own tools: it lists and runs agents, teams and workflows, reads platform activity and schedules, and uses Company, docs and source-file tools. Every tool keeps its own permission check ([PR 11572](https://github.com/agno-agi/agno/pull/11572)). The release notes call it faster. `OSManager.tool_call_limit` now defaults to 24 instead of 8.

**Routines on a restricted runner.** Company Routines run on a Mini Agent with Company tools and Routine skills but no general run tools. It is hidden from agent discovery, MCP and A2A, and refuses anything that is not a Routine ([PR 11572](https://github.com/agno-agi/agno/pull/11572)). Super Agent can start an accepted Task on the durable queue without blocking the chat, and human acceptance and review stay as they were ([PR 11430](https://github.com/agno-agi/agno/pull/11430)).

## Cost and token numbers you can read

**Homepage metrics.** `v3.2.0` adds tables behind daily sessions, runs, tokens, users, models, cost, duration, time to first token and model latency, served at `/os/metrics/*`. Refreshes run in the background, rebuild only the days that changed and can combine several databases ([PR 10874](https://github.com/agno-agi/agno/pull/10874)).

**Compactions and provider cost.** `v3.2.1` adds `GET /sessions/{session_id}/compactions` on `SqliteDb` and `PostgresDb`, listing how many messages each compaction replaced and the token count before and after. `OpenRouterResponses` run and message metrics now include the `cost` OpenRouter reports for each request ([v3.2.1 release notes](https://github.com/agno-agi/agno/releases/tag/v3.2.1)).

## A2A v1.0 and a rebuilt Slack interface

**A2A v1.0, a breaking change.** AgentOS and `A2AClient` move to the official `a2a-sdk` 1.x, so server and client need to be upgraded together. The `/v1/message:*` and `/v1/tasks:*` routes are removed. A2A tasks are now stored in the database and support send, stream, get, cancel, list and subscribe, and Agent Cards advertise both v1.0 and v0.3, so standard v0.3 clients keep working by default ([PR 10956](https://github.com/agno-agi/agno/pull/10956)).

**Slack on Bolt.** The Slack interface now runs on Slack Bolt. Stop cancels a run for agents, teams, workflows and external agents, and `ClaudeAgent` and `CodexAgent` approvals can be answered from Slack. Replies stream with task cards, and runs past nine minutes continue in a new message instead of being cut. Only the person who started a run can approve or deny it, unless they are listed in `approvers=` or mapped with `users=` ([PR 11599](https://github.com/agno-agi/agno/pull/11599)). `v3.2.1` adds `default_role` to give Slack members outside `users=` a managed role's permissions ([v3.2.1 release notes](https://github.com/agno-agi/agno/releases/tag/v3.2.1)).

The summary above comes from Agno's release notes and the linked pull requests and was not independently tested.

Evidence:

- [Agno v3.2.1 release notes](https://github.com/agno-agi/agno/releases/tag/v3.2.1) (2026-11-17)
- [Agno v3.2.0 release notes](https://github.com/agno-agi/agno/releases/tag/v3.2.0) (2026-11-12)
- [Agno v3.1.12 release notes](https://github.com/agno-agi/agno/releases/tag/v3.1.12) (2026-10-29)
- [PR 11572: Super Agent direct tools and Mini Agent for Routines](https://github.com/agno-agi/agno/pull/11572)
- [PR 10874: AgentOS homepage metrics](https://github.com/agno-agi/agno/pull/10874)
- [PR 10956: A2A v1.0](https://github.com/agno-agi/agno/pull/10956)
- [PR 11599: Slack interface on Bolt](https://github.com/agno-agi/agno/pull/11599)
- [Agno GitHub repository](https://github.com/agno-agi/agno)
- [Agno on Open Orchestrators](https://openorchestrators.org/players/agno/)
