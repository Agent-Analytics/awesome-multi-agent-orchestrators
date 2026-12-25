---
title: "Multica 0.13 to 0.17: workspace Docs, MCP server, agent question cards, and Scale pricing"
description: "A catch-up on Multica from Nov 25 to Dec 24, 2026: direct Squad handoffs, live agent-edited Docs, Multica MCP, structured question cards, Cloud pricing through Scale, and the Nov 26 Cloud security incident."
date: 2026-12-25T08:00:00Z
playerSlug: "multica"
sourceName: "Multica GitHub releases and changelog"
sourceUrl: "https://github.com/multica-ai/multica/releases/tag/v0.17.3"
category: "Release"
tags:
  - orchestration
  - coding-agents
  - mcp
  - docs
  - security
  - source-available
draft: false
ogImage: "/images/news/multica-0-17-workspace-overview.webp"
---

[Multica](https://github.com/multica-ai/multica) is a source-available issue board and agent workspace where a daemon runs coding-agent CLIs you already installed and signed in to. Since our [October 30 Multica 0.7 note](/news/multica-0-7-workflows-cloud-runtimes/), Multica shipped 13 tagged releases between November 25 and December 24, 2026, from [v0.13.0](https://github.com/multica-ai/multica/releases/tag/v0.13.0) through [v0.17.3](https://github.com/multica-ai/multica/releases/tag/v0.17.3). For teams running multiple coding agents, these changes aim to save coordination time by automating handoffs, turning shared docs and MCP into direct agent surfaces, and pausing work with structured question cards instead of silent stalls.

All details below come from Multica's GitHub releases, its [official changelog](https://multica.ai/changelog), its [pricing page](https://multica.ai/pricing), and official [@MulticaAI](https://x.com/MulticaAI) posts. No runtime testing was done for this catch-up.

![Multica desktop Issues board showing Todo, In Progress, In Review, and Blocked columns with active agent badges and a Projects sidebar.](/images/news/multica-0-17-workspace-overview.webp)

## Direct Squad handoffs and blocker-triggered starts

[v0.13.0](https://github.com/multica-ai/multica/releases/tag/v0.13.0) (November 25, 2026), highlighted in an [@MulticaAI announcement](https://x.com/MulticaAI/status/2125547397938037036), adds direct coordination between Issues and Squad members:

- Mark an Issue as blocked by, blocking, or a duplicate of another Issue. Once every blocker ends, the waiting Issue's agent starts automatically and assigned teammates are notified.
- Squad managers can enable **Members hand off directly**, letting squad agents pass work to each other with a trace of where work went and why. Hit limits, failed runs, or archived squads return work to the leader.
- Running Hermes agents (0.22.3 or later) can receive follow-up steering in Issues and Chat.

## Workspace Docs with live agent editing

[v0.14.0](https://github.com/multica-ai/multica/releases/tag/v0.14.0) (December 2, 2026), paired with the [@MulticaAI Docs launch post](https://x.com/MulticaAI/status/2128105767744200789), opens Docs to every workspace:

- Teams and agents write in the same document live, comment on passages, restore earlier versions, and link docs with `@` inside Issues, comments, and chat.
- [v0.15.0](https://github.com/multica-ai/multica/releases/tag/v0.15.0) (December 11) adds personal **Only me** docs visible only to the creator and their agents, plus **Create issue** from selected doc text or to-dos.
- [v0.16.1](https://github.com/multica-ai/multica/releases/tag/v0.16.1) (December 16) raises document capacity to 262,144 characters (with live co-editing up to 65,536).

The same [v0.14.0](https://github.com/multica-ai/multica/releases/tag/v0.14.0) release adds keyboard navigation across Issue lists, tables, and boards (`G` then a key to jump, `J`/`K` to move, `X` to select, `S`/`A`/`P`/`L` to edit properties) and Brazilian Portuguese localization.

![Multica Team view showing the Builder agent profile, an active run, recent succeeded and failed runs, and runtime properties.](/images/news/multica-0-17-team.webp)

## Multica MCP server and instruction-routed workflows

[v0.15.0](https://github.com/multica-ai/multica/releases/tag/v0.15.0) (December 11, 2026) and [v0.15.1](https://github.com/multica-ai/multica/releases/tag/v0.15.1) (December 14) open Multica up to external MCP clients and more flexible workflow routing:

- Connect Claude Code, Codex, Cursor, or any MCP client from **Settings -> Multica MCP** (with browser approval) or over stdio via `multica mcp`. Connected clients can search and read Issues, docs, and projects, create or update Issues and docs, and post comments tagged `via MCP`. Settings lists connected clients and call logs.
- Agents can commit as `multica[bot]` with the triggering user listed as co-author, and in [v0.16.0](https://github.com/multica-ai/multica/releases/tag/v0.16.0) (December 15) can re-run or cancel GitHub Actions runs where the GitHub App permits it.
- Workflow steps can route **By instructions** (`workflow handoff set --route-by-instructions`), letting the agent pick the next step from the instructions, using `#` references that track step renames.

## Structured question cards, run waterfalls, and quotas

Releases [v0.17.0](https://github.com/multica-ai/multica/releases/tag/v0.17.0) (December 18) through [v0.17.3](https://github.com/multica-ai/multica/releases/tag/v0.17.3) (December 24) focus on human-in-the-loop controls and day-to-day debugging:

- Agents can pause and post a structured question card on an Issue (options, free-text notes, skip, and attached screenshots or files in v0.17.3). Open cards surface in Inbox and under a **Waiting for answer** badge in the Issue header.
- Workspaces choose which statuses auto-start agents in **Settings -> Workflows**; existing workspaces keep agents paused in Backlog, with a one-click **Move to Todo & start** action.
- Member-only skill visibility (a Business feature on Cloud), a `$` skill picker in chat or comments for single-run use, and a bottom-bar **Quota** popover showing each runtime's remaining plan limit (v0.17.0).
- Run logs open as one time waterfall showing duration, cost, and the slowest step first, and agent comments can carry one-click buttons for status, assignee, priority, duplicate, or resolve actions (v0.17.2).

## Multica Cloud plans and Scale tier

With [v0.16.0](https://github.com/multica-ai/multica/releases/tag/v0.16.0) (December 15), [v0.17.2](https://github.com/multica-ai/multica/releases/tag/v0.17.2) (December 23), and [v0.17.3](https://github.com/multica-ai/multica/releases/tag/v0.17.3) (December 24), Multica Cloud rolled out paid tiers listed on [multica.ai/pricing](https://multica.ai/pricing):

- **Free**: $0 forever, up to 2 members, unlimited agents, runtimes, squads, and skills, 200 autopilot runs and 100 app calls per month, and 1 GB storage.
- **Pro**: $15 per member/month billed monthly ($12 yearly; $8.40 first year with a 30% promo listed until January 31, 2027), unlimited members.
- **Business**: $30 per member/month billed monthly ($24 yearly; $16.80 first year), 14-day no-card trial, private projects, up to 50 free guests, member-scoped agent/runtime/skill access, and comment secret scanning.
- **Scale**: $375/month billed monthly ($299 yearly; $209.30 first year) with unlimited members, 50,000 shared autopilot runs/month, 25,000 shared app calls/month, and 2 TB shared storage.
- **Enterprise**: Annual contract adding SAML SSO, SCIM, audit logs, data retention policies, IP allowlists, and custom branding.

Downgrades on Multica Cloud now take effect at the end of the paid period and can be undone before then (v0.17.3). For headless machines without a browser, v0.16.0 also adds `multica login --remote`.

## November 26 Multica Cloud security incident

On November 29, 2026, [@MulticaAI published a security notice](https://x.com/MulticaAI/status/2127042911384826128) disclosing an automated, AI-assisted intrusion into Multica Cloud between roughly 13:45 UTC on November 25 and November 26. Using a legacy system scheduled for decommissioning and compromised internal credentials, the attacker accessed stored agent custom environment configurations for a subset of Multica Cloud users.

Multica stated that self-hosted deployments and users' local files (including local `.env` files) were not affected, and that its investigation found no evidence of exported issues, comments, chat messages, or documents. The team rotated system and internal credentials, emailed affected users starting November 26, worked with upstream providers to revoke exposed keys where supported, encrypted stored agent credentials at rest, and tightened access controls. Affected Cloud users were advised to rotate any exposed keys, especially for third-party proxies or services that cannot be revoked upstream.

## Traction and licensing limits

As of December 25, 2026, `multica-ai/multica` shows 61,735 GitHub stars (up from 54,357 on October 30, 2026). The repository is source-available rather than plain open source: the [Multica License](https://github.com/multica-ai/multica/blob/v0.17.3/LICENSE) combines Apache 2.0 with conditions prohibiting third-party hosted use (even free) or commercial embedding without a license from Index Labs (Hong Kong) Limited, and prohibiting removal of branding or attribution without a waiver. Files under `server/ee/` and `packages/ee/` carry separate licenses. Internal use within one organization does not require a commercial license.

## Evidence

- [Multica v0.13.0](https://github.com/multica-ai/multica/releases/tag/v0.13.0), [v0.14.0](https://github.com/multica-ai/multica/releases/tag/v0.14.0), [v0.15.0](https://github.com/multica-ai/multica/releases/tag/v0.15.0), [v0.15.1](https://github.com/multica-ai/multica/releases/tag/v0.15.1), [v0.16.0](https://github.com/multica-ai/multica/releases/tag/v0.16.0), [v0.16.1](https://github.com/multica-ai/multica/releases/tag/v0.16.1), [v0.17.0](https://github.com/multica-ai/multica/releases/tag/v0.17.0), [v0.17.2](https://github.com/multica-ai/multica/releases/tag/v0.17.2), and [v0.17.3](https://github.com/multica-ai/multica/releases/tag/v0.17.3)
- [Official Multica changelog](https://multica.ai/changelog) and [pricing page](https://multica.ai/pricing)
- [Multica License (v0.17.3)](https://github.com/multica-ai/multica/blob/v0.17.3/LICENSE)
- [@MulticaAI on X](https://x.com/MulticaAI): [Squads post (Nov 25)](https://x.com/MulticaAI/status/2125547397938037036), [Security notice (Nov 29)](https://x.com/MulticaAI/status/2127042911384826128), and [Docs post (Dec 2)](https://x.com/MulticaAI/status/2128105767744200789)
- [Multica on Open Orchestrators](https://openorchestrators.org/players/multica/)
