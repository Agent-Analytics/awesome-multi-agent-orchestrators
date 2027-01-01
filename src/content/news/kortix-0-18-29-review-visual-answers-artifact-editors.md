---
title: "Kortix 0.16.8 to 0.18.29: Review as the workspace home, visual answers, and artifact editors"
description: "A catch-up on Kortix from Nov 30 to Dec 26, 2026: Review as the workspace home with risk-rated merges, artifact editors for every workspace, visual chat answers, no fixed subagent count limit, per-agent model fallbacks, and Allow, Ask or Block on agent API calls."
date: 2026-12-29T08:00:00Z
playerSlug: "kortix"
sourceName: "Kortix GitHub releases and changelog"
sourceUrl: "https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.29"
category: "Release"
tags:
  - orchestration
  - company-os
  - review
  - security
  - source-available
draft: false
ogImage: "/images/news/kortix-0-18-29-workspace.webp"
---

[Kortix](https://kortix.com/) is a CompanyOS where a company's agents, skills, memory and connectors live as files in one git repository. The repository is [kortix-ai/CompanyOS](https://github.com/kortix-ai/CompanyOS). The older `kortix-ai/suna` name redirects there. The [LICENSE](https://github.com/kortix-ai/CompanyOS/blob/v0.18.29/LICENSE) file is Elastic License 2.0, which is source-available, not open source. See the [Kortix player page](/players/kortix/).

Between Nov 30 and Dec 26, 2026, Kortix published 36 tagged releases, from [v0.16.8](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.16.8) through [v0.18.29](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.29). The [official changelog](https://kortix.com/changelog) groups the same window into weekly notes. This catch-up covers user-visible changes from those release notes. No runtime testing was done.

What a human gets: saved review time and fewer stalled runs. A workspace can open on Review, so a person steps through agent changes one at a time and can merge clean low-risk changes together. Agents can answer with cards, tables and charts, and large jobs no longer stop at a fixed subagent count. Artifact editors let a team create and edit docs, sheets and slides in the workspace. Per-agent model fallbacks keep a session going when the first model fails.

![Kortix workspace home for a sample company named Amber Quartz, with New session, Customize, Drive, Apps, Artifacts, and a composer set to My Kortix.](/images/news/kortix-0-18-29-workspace.webp)

*Official Kortix screenshot from `apps/web/public/screenshots/workspace-wide.png` in kortix-ai/CompanyOS, retrieved Dec 29, 2026. Not a capture of the v0.18.29 Review home.*

## Review as the workspace home, with risk-rated merges

[v0.18.16](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.16) (Dec 16) makes Review the workspace home. Every workspace opens on Review, and Review leads the sidebar. A person goes through what agents made one change at a time. Arrow keys step between changes, a searchable list opens as a side pane, and one filter narrows by risk, state and output type (PDF, document, sheet, slides, web page, image, video, code, config).

Each change is rated low, medium or high risk, and the chip says why. A merge asks first only when a change is high risk or not rated yet. The Low risk section merges every low-risk, clean change in one click, and a merge can be undone. Review shows what the agent made before the diff. A click opens a PDF, Word, PowerPoint, Excel, CSV, HTML or image output full screen, on web and on mobile. Ask for changes keeps notes pinned on a sheet cell or a PDF page, and the agent gets each note with the request.

[v0.18.17](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.17) (Dec 17) puts a new workspace back on its setup and trial card, not on Review. [v0.18.28](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.28) (Dec 24) asks for change-request approval right above the chat input. [v0.18.29](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.29) (Dec 26) opens Review on the first item that waits, with the list beside it, and the sidebar shows the same count as the page.

## Artifact editors for every workspace

Doc and sheet editors first shipped behind the Artifact editors feature flag in [v0.18.3](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.3) (Dec 10), off by default. A doc opened as a page editor with tabs, find, a side chat and PDF export. An `.xlsx`, `.csv` or `.tsv` artifact opened as an editable spreadsheet.

[v0.18.24](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.24) (Dec 22) turns artifact editors on for every workspace. Teams can create docs, sheets and slides, import files, and give members edit access from the share dialog. [v0.18.18](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.18) (Dec 18) adds one-click copy of a document artifact as Markdown, every tab included. Copying does not save the document.

## Visual answers, no fixed subagent limit, and model fallbacks

[v0.18.29](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.29) (Dec 26) lets agents answer visually in every chat when that is clearer. Schedules, budgets, comparisons and places show as cards, tables and charts, on web and mobile.

The same release removes the fixed count limit on subagents and workflows. Launches wait for free capacity and retry, and the run card shows how many are working and waiting.

[v0.18.28](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.28) (Dec 24) lets an agent have its own model fallback chain, set on the agent's Model page under "If the model fails". An agent without one follows the workspace routing. [v0.18.29](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.29) adds a Routing tab in Models that shows every agent's backup models in one place. A change saves at once and offers Undo. A fallback answer says why another model replied.

![Kortix Models page listing providers, with tabs for Providers, Models, Custom, Gateway, Routing, Costs and Logs.](/images/news/kortix-0-18-29-models.webp)

*Still from the official Kortix guide video `apps/web/public/media/guide/models.mp4`. Not a v0.18.29 Routing-tab capture.*

## Allow, Ask or Block, and connectors per agent

[v0.18.2](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.2) (Dec 7) lets workspace admins set Allow, Ask or Block on every named Kortix API operation. Ask waits for a person, then runs once. With no rule, reads and ordinary work run, and workspace administration asks a person. The SDK, MCP and the CLI can call any operation by id.

[v0.18.3](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.3) (Dec 10) adds connectors per agent. Settings, then Connectors, lists every connector the workspace added, with its accounts, tools, the agents that have access, and status. On an agent's Connectors page, each account the agent runs as gets Read access, Full access or Customize. An agent changes only its own config unless a person allows more: "Configure other agents" is Block by default. A change to config other agents share, such as `kortix.yaml`, answers `403 agent_boundary`.

[v0.18.17](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.17) (Dec 17) uses one Allow / Ask / Block control for agent tool permissions, connector rules and workspace rules. In an agent file the key `permission` is now `tool_permissions`. A file with the old key still loads, with a warning, and `kortix validate --fix` renames it. Stored values do not change.

![Kortix Connectors page for a sample workspace named Acme Operations, listing Slack, Microsoft Teams, Telegram, Linear, Notion and other apps.](/images/news/kortix-0-18-29-connectors.webp)

*Still from the official Kortix guide video `apps/web/public/media/guide/connectors.mp4`. Not a capture of the per-agent connector rules added in v0.18.3.*

## Event triggers, browser accounts, and earlier December changes

[v0.16.8](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.16.8) (Nov 30) adds Environments in `kortix.yaml`. One block describes the machine each agent works on: image, size, repos, setup steps and outbound network. An agent picks one with `environment:`. `network: { allow: [...] }` limits a session's sandbox to the hosts listed, and `deny` blocks address ranges. The limit is enforced outside the sandbox. `kortix sessions network` shows a session's policy and what it was refused.

[v0.17.0](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.17.0) (Dec 4) makes every trigger an event. A trigger has one When field, lists Kortix's own events, and a person's Slack channel message can start an event trigger. Events has its own page, and a new webhook shows its address.

[v0.18.0](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.0) (Dec 6) adds Browser accounts. An agent signs in to a site once in a visible browser, then works there headless. Agents can add a Browser account themselves when a task needs one. The same release lets a person revert a merged change request from the CLI, the web app or the mobile app. Pipedream connectors are removed. Existing `kortix.yaml` entries keep syncing with a warning. The SDK drops its Pipedream exports.

[v0.16.12](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.16.12) (Dec 3) adds agent and group budgets next to the workspace budget. A team can pause a model provider account, or stop using it when it reaches a usage limit. The same release moves the hosted database, API, gateway, file storage and email from London and Ohio to Frankfurt.

## Trial, GitHub sync, and security notes

[v0.18.4](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.4) (Dec 10) starts new accounts on a 7-day free trial with a card: 500 credits and managed models, no charge that day, then $50 a month on Credits until cancelled in Billing. Without a card the workspace has no credits. Workspaces already on Free keep their 500 monthly credits. The [pricing page](https://kortix.com/pricing) lists the same trial terms. [v0.18.8](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.8) (Dec 13) lets a person upgrade to a paid plan during the trial. The Plan card shows the trial's 500 credits apart from the plan's monthly credits, and Upgrade now states the charge.

[v0.18.21](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.21) (Dec 20) adds two-way GitHub sync for workspaces in the config volume early access. Configuration and project files stay the same as the repository, in both directions. It stays off until an owner or admin turns it on under Settings, then Repository, or with `kortix sync on`. When both sides change the same line, the newer change wins and the other copy stays in the history. [v0.18.22](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.22) (Dec 20) refuses two kinds of access change from a GitHub push until a person makes the same change in Kortix: a push that points the default agent at other rules on the Kortix connector, or that makes Kortix fetch a connector's spec from a URL again.

[v0.18.2](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.2) also removes Daytona. Platinum is the only sandbox provider. An old Daytona session opens on a fresh Platinum box. The session cookie is HttpOnly, so page scripts never see the refresh token.

[v0.18.29](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.29) changes mobile web sign-in to a one-time code instead of session tokens in a link. SSO sign-in on mobile needs this app version. The mobile app keeps the session in the device's secure storage. Self-hosted API and migration containers run as a non-root user.

## Limitations and notes

- All changes above come from Kortix GitHub release notes, the [official changelog](https://kortix.com/changelog), the [pricing page](https://kortix.com/pricing), and the LICENSE file. None were runtime-tested for this article.
- The LICENSE file is Elastic License 2.0. The README and kortix.com pages call the same repository open source. Elastic License 2.0 does not allow providing the software to third parties as a hosted or managed service where users get access to a substantial set of the features.
- Several items shipped behind flags or early access. The session browser in v0.18.0 is behind the `session_browser` flag. Kortix Bot teammates in v0.17.0 are early access. GitHub sync stays off until an owner or admin turns it on. Artifact editors were behind a flag until v0.18.24.
- The latest published GitHub release in this window is v0.18.29 on Dec 26, 2026. No later tagged release was published through Dec 29.

## Evidence

- [Kortix v0.16.8](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.16.8), [v0.16.12](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.16.12), [v0.17.0](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.17.0), [v0.18.0](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.0), [v0.18.2](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.2), [v0.18.3](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.3), [v0.18.4](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.4), [v0.18.8](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.8), [v0.18.16](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.16), [v0.18.17](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.17), [v0.18.18](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.18), [v0.18.21](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.21), [v0.18.22](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.22), [v0.18.24](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.24), [v0.18.28](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.28), and [v0.18.29](https://github.com/kortix-ai/CompanyOS/releases/tag/v0.18.29)
- [Official Kortix changelog](https://kortix.com/changelog) and [pricing page](https://kortix.com/pricing)
- [Kortix LICENSE (v0.18.29)](https://github.com/kortix-ai/CompanyOS/blob/v0.18.29/LICENSE)
- [Kortix on Open Orchestrators](/players/kortix/)
