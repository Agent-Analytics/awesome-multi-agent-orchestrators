---
title: "NanoClaw 2026.11.0: per-agent keys, agents from templates, and charts in Slack cards"
description: "A catch-up on NanoClaw 2026.11.0, the stable release of Nov 20, 2026: OneCLI 1.45 gives each agent group only the keys you grant it, OneCLI's database gets its own password, agents can create agents from templates, send_card carries tables and charts, Cursor joins as a provider, and haiku groups move to a cheaper model."
date: 2026-12-08T08:30:00Z
playerSlug: "nanoclaw"
sourceName: "NanoClaw changelog"
sourceUrl: "https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0"
category: "Release"
tags:
  - personal-agents
  - security
  - templates
  - slack
  - open-source
draft: false
ogImage: "/images/news/nanoclaw-2026-11-0-slack-table.webp"
---

[NanoClaw](https://github.com/nanocoai/nanoclaw) is an MIT-licensed personal agent that runs on your own machine, puts each agent in a container, and answers in the chat apps you already use. [v2026.11.0](https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0), published Nov 20, is the new stable release. The [changelog](https://github.com/nanocoai/nanoclaw/blob/main/CHANGELOG.md) says it covers everything since 2026.10.0 and was tested on the beta channel through nine pre-releases. As of Dec 8 it is still the latest release. This note covers six changes. Most fixes, and the steps for forks and custom installs, are omitted.

What a human gets: less exposure and less spend. A new agent group holds only its model key, so a prompt-injected agent has fewer keys to misuse. Groups set to `haiku` move to a model the changelog prices at a tenth of the old one for prompts up to 100K tokens. Agents can stamp a helper from a template and report numbers as a Slack table or chart, which saves the time of writing a persona or reading figures out of prose.

![A Slack card titled "Latency before vs after" with a native table of load against before and after times in milliseconds.](/images/news/nanoclaw-2026-11-0-slack-table.webp)

*Slack table drawn from a `send_card` Table part. Screenshot from [PR 4292](https://github.com/nanocoai/nanoclaw/pull/4292) in nanocoai/nanoclaw.*

## Keys: each agent gets only what you grant

**Per-agent grants.** OneCLI installs move to gateway 1.45.0 and the `onecli` CLI 2.11.0. Per the changelog, OneCLI 1.44 replaced secret modes with per-agent grants, and 1.45 is the last version that converts existing installs. Existing groups keep what the conversion gives them. New groups get only their model credential. To give a group a tool, you re-run that tool's skill, for example `/add-vercel`, and pick the group ([PR 4094](https://github.com/nanocoai/nanoclaw/pull/4094)). The upgrade is a manual step that backs up the gateway database first, so read the release's "Before you update" section.

**OneCLI's database gets its own password.** OneCLI's Postgres database used the fixed default password from its compose file, so code in any agent container, including one steered by prompt injection, could log in and take control of OneCLI. New installs now get a random password. Existing installs run one script, `postgres-password.ts`, which `/update-nanoclaw` does not run for you, and `~/.onecli` can no longer be mounted into an agent container ([PR 4439](https://github.com/nanocoai/nanoclaw/pull/4439), [PR 4471](https://github.com/nanocoai/nanoclaw/pull/4471), [GHSA-j39m-796j-gjm3](https://github.com/nanocoai/nanoclaw/security/advisories/GHSA-j39m-796j-gjm3)).

## Agents that make agents

**Templates from chat.** Before, `create_agent` only made a blank agent from a name and instructions. Now an agent can call `create_agent` with a template such as `sales/sdr`, and `ncl templates list` shows templates on the machine or, with `--registry`, in the public library. A template that is not local is shallow-cloned from `nanocoai/nanoclaw-templates` after the permission check. Approval follows the existing `agents.create` rule, and the admin card names the template and says whether approving downloads it. The child runs on its creator's provider ([PR 4112](https://github.com/nanocoai/nanoclaw/pull/4112), [using templates](https://docs.nanoclaw.dev/templates/using-templates)).

**Cursor as a provider.** Run `/add-cursor`, or pick Cursor in setup, and agents run on Cursor's Agent SDK. It needs a locally built agent image ([PR 4107](https://github.com/nanocoai/nanoclaw/pull/4107)).

## Numbers as tables and charts

**Cards with fields, a table and charts.** A `send_card` child can now be a `Fields`, `Table`, `Chart` (pie, bar, line or area) or `Divider` part, not only text. The runner and the host bridge both check the parts against per-card limits, and the runner tells the agent which child to fix. Slack gets native table and chart blocks. Teams gets a table and shows a chart as a table. Images and callback buttons stay out of agent cards ([PR 4292](https://github.com/nanocoai/nanoclaw/pull/4292)).

![A Slack thread with a bar chart of latency before and after by load, and a pie chart titled "Where time goes".](/images/news/nanoclaw-2026-11-0-slack-charts.webp)

*Native Slack bar and pie charts from `send_card` Chart parts. Screenshot from [PR 4292](https://github.com/nanocoai/nanoclaw/pull/4292).*

## A cheaper default for haiku groups

Locally built agent images move to Claude Code 2.1.321 and Agent SDK 0.3.321, where Claude Haiku 5.5 replaces Haiku 4.5. On the Anthropic API, Claude Code's background requests and groups set to `haiku` move to Haiku 5.5, which the changelog says costs a tenth of Haiku 4.5's price for prompts up to 100K tokens. Hardened installs keep Haiku 4.5 until an image for this release is listed ([PR 4332](https://github.com/nanocoai/nanoclaw/pull/4332)).

The release also lets setup wait for a slow first reply from a local model instead of failing ([PR 4108](https://github.com/nanocoai/nanoclaw/pull/4108)), and renames early test builds to betas and release candidates on an opt-in `beta` channel ([PR 4313](https://github.com/nanocoai/nanoclaw/pull/4313)).

The summary above comes from NanoClaw's changelog and pull requests and was not independently tested.

Evidence:

- [NanoClaw v2026.11.0 release](https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0) (2026-11-20)
- [NanoClaw changelog](https://github.com/nanocoai/nanoclaw/blob/main/CHANGELOG.md)
- [PR 4094: OneCLI 1.45 and per-agent grants](https://github.com/nanocoai/nanoclaw/pull/4094)
- [PR 4439: OneCLI database password](https://github.com/nanocoai/nanoclaw/pull/4439)
- [PR 4471: show a refused password change, block ~/.onecli mounts](https://github.com/nanocoai/nanoclaw/pull/4471)
- [GHSA-j39m-796j-gjm3: agent containers could log in to OneCLI's Postgres with the default password](https://github.com/nanocoai/nanoclaw/security/advisories/GHSA-j39m-796j-gjm3)
- [PR 4112: create agents from templates in chat](https://github.com/nanocoai/nanoclaw/pull/4112)
- [PR 4107: Cursor agent provider](https://github.com/nanocoai/nanoclaw/pull/4107)
- [PR 4292: fields, tables and charts in agent cards](https://github.com/nanocoai/nanoclaw/pull/4292)
- [PR 4332: Claude Code 2.1.321 and Haiku 5.5](https://github.com/nanocoai/nanoclaw/pull/4332)
- [PR 4108: setup waits for a slow first reply](https://github.com/nanocoai/nanoclaw/pull/4108)
- [PR 4313: beta pre-release tags](https://github.com/nanocoai/nanoclaw/pull/4313)
- [NanoClaw GitHub repository](https://github.com/nanocoai/nanoclaw)
- [NanoClaw on Open Orchestrators](https://openorchestrators.org/players/nanoclaw/)
