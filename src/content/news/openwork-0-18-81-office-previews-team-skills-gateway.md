---
title: "OpenWork 0.18.72 to 0.18.81: visual Office previews, team skills with files, and fewer idle 502s"
description: "A catch-up on OpenWork releases from Nov 23 to Dec 15, 2026: visual .docx and .pptx side-panel previews, GitHub-synced team skills with supporting files up to 40 MB ZIPs, automatic tool refresh after disconnects, spending-limit retry stops, self-serve Enterprise billing at $25/seat/month, and Helm/AWS idle-connection hardening."
date: 2026-12-22T08:00:00Z
playerSlug: "openwork"
sourceName: "OpenWork GitHub releases"
sourceUrl: "https://github.com/different-ai/openwork/releases/tag/v0.18.81"
category: "Release"
tags:
  - desktop
  - skills
  - self-hosting
  - ai-gateway
  - release
draft: false
ogImage: "/images/news/openwork-0-18-81-desktop.webp"
---

[OpenWork](https://github.com/different-ai/openwork) is a desktop app built on OpenCode for macOS, Windows, and Linux where agents work on local files and share skills and MCP connections. Code outside `ee/` is MIT-licensed; the OpenWork Den organization control plane under `ee/` is under the OpenWork Enterprise Edition (EE) License (versions prior to its adoption remain under FSL-1.1-MIT-Future), per the repository [LICENSE](https://github.com/different-ai/openwork/blob/dev/LICENSE).

Between Nov 23 and Dec 15, 2026, OpenWork published three releases with detailed release notes: [v0.18.72](https://github.com/different-ai/openwork/releases/tag/v0.18.72) (Nov 23), [v0.18.80](https://github.com/different-ai/openwork/releases/tag/v0.18.80) (Dec 14), and [v0.18.81](https://github.com/different-ai/openwork/releases/tag/v0.18.81) (Dec 15). A newer tag, [v0.18.82](https://github.com/different-ai/openwork/releases/tag/v0.18.82) (Dec 22), ships with generic artifact-naming notes and no entry on the [changelog](https://openworklabs.com/docs/changelog) yet, so this catch-up covers v0.18.72 through v0.18.81 from release notes alone (not runtime-tested).

What a human gets: saved time and avoided wasted spend. Teams can review formatted Word and PowerPoint files right beside chat, import complete skill folders with scripts and images instead of copy-pasting prompts, and stop paying for retry loops once a provider reports a spending limit. Self-hosters get fewer idle 502 errors behind AWS load balancers and clearer startup checks for database and TLS errors.

![OpenWork desktop app showing a chat session beside a live file preview panel.](/images/news/openwork-0-18-81-desktop.webp)

*OpenWork desktop screenshot from the project's player media in this repository (not a v0.18.81-specific capture).*

## Team skills with supporting files and safer GitHub sync

In [v0.18.72](https://github.com/different-ai/openwork/releases/tag/v0.18.72) ([compare](https://github.com/different-ai/openwork/compare/v0.18.71...v0.18.72)), teams can import custom skills from Claude or GitHub and upload or download skills as ZIP archives. Cloud skills can include scripts, templates, images, and other supporting files that agents can read and run with Python and Node libraries on connected computers. GitHub sources require workspace approval before connecting or syncing, and GitHub imports stay private until shared.

[v0.18.80](https://github.com/different-ai/openwork/releases/tag/v0.18.80) ([compare](https://github.com/different-ai/openwork/compare/v0.18.79...v0.18.80)) builds on that sync flow:

- Skills imported or synced from GitHub pull all supporting files in their folder, including images, keep their last working version if a file violates a size rule, and stay read-only in OpenWork so edits are not overwritten on the next sync.
- Skill `.zip` uploads support up to 40 MB, large archives download directly from the dashboard, and newly published skills work right away from Library.

## Visual Office previews and steadier chat

[v0.18.80](https://github.com/different-ai/openwork/releases/tag/v0.18.80) renders `.docx` and `.pptx` workspace files visually in the side panel beside chat, showing formatted pages and slides with layouts, styles, tables, charts, images, and links instead of a plain text outline.

Across v0.18.72 and v0.18.80, day-to-day chat and browser interactions also tighten up:

- Suggested commands run directly from chat with the agent continuing from the output, and Settings supports Cmd+F (Ctrl+F on Windows and Linux) (v0.18.72).
- Agent questions render as compact inline choices that clear when answered or stopped; reopening large conversations scrolled to older messages no longer freezes the app; retired remote links stop polling; failed chats show a red dot in the sidebar; pressing Stop returns attached files from unsent follow-ups; interactive apps stay mounted while replies stream; and the computer picker lists ready computers with a guided **Add a computer...** step (v0.18.80).
- The built-in browser removes the "Secrets for this chat" key button and dialog, leaving private-value requests in chat, and Cloud Coding opens pull requests directly from chat with OpenWork credited as co-author (v0.18.80).

## Automatic tool refresh and spending-limit stops

[v0.18.81](https://github.com/different-ai/openwork/releases/tag/v0.18.81) ([compare](https://github.com/different-ai/openwork/compare/v0.18.80...v0.18.81)) addresses two common failure modes during long sessions:

- If a server restarts while you are working, Desktop reconnects to tool updates automatically, picks up changes made while offline, and keeps listening without a manual reconnect.
- When a provider declines a request because a spending limit was reached, Desktop stops retrying and points to where to check usage. OpenWork also checks whether a program is already signed in before asking for a private value.

![OpenWork Den organization control plane showing usage, active members, and task counts.](/images/news/openwork-0-18-81-den.webp)

*OpenWork Den screenshot from the project's player media in this repository (not a v0.18.81-specific capture).*

## AI Gateway, SCIM, and self-serve Enterprise billing

For admins, the three releases expand identity, gateway, and billing controls:

- **SSO and Workbot:** Requiring SSO no longer blocks agents, Workbot, and Automations (v0.18.72). Workbot surfaces every admin-configured app and can use an app connected mid-conversation in the same reply (v0.18.72). Single-organization invites now support the verification code flow, and password fields work more reliably with screen readers and autofill (v0.18.81).
- **TrueFoundry, Bedrock, and SCIM:** TrueFoundry integrations verify admin keys without hitting tenant seat limits, discover virtual-model routes and Auto Routing, and let admins delegate hard budget enforcement to the provider while keeping OpenWork spend logging (v0.18.80); routes with unverified or retired pricing no longer use stale rates (v0.18.81). Bedrock operators can opt selected roles into verified email attribution, and SCIM directory sync scales past 100 users with a higher per-organization rate limit (v0.18.80).
- **Billing:** Where card billing is available, admins can purchase Enterprise for $25 per person per month or switch from Team, while annual contracts remain available (v0.18.81).

## Self-hosting defaults, Helm profiles, and AWS idle 502 fixes

Twelve completed features are now standard on Cloud, with eleven enabled by default on self-hosted installations while keeping existing settings intact ([v0.18.80](https://github.com/different-ai/openwork/releases/tag/v0.18.80)). Config exports and imports migrate eligible member Desktop Automations (arriving paused), editing a paused Automation keeps it paused, and grandfathered self-hosted Enterprise workspaces keep audit capture across upgrades.

On infrastructure, the Helm chart adds Standard and Minimal installation profiles, digest image pinning, opt-in AI Gateway Ingress, and Gateway API `HTTPRoute` support across all services, plus MySQL `verify-full` hostname checks, `utf8mb4` startup hardening, and stricter single-organization workspace bootstrap isolation (v0.18.80). Enterprise Desktop confirms custom HTTPS API hostnames before sign-in, supports same-origin `/api/den` proxies, and allows private corporate or VPN DNS for confirmed Enterprise app hosts (v0.18.80).

In [v0.18.81](https://github.com/different-ai/openwork/releases/tag/v0.18.81), the API lets the managed AWS load balancer close idle connections first to avoid the race causing 502 errors after idle periods. Startup diagnostics flag database and TLS configuration errors before sign-in starts, and the network guide lists AI Gateway outbound IP addresses.

## Limitations and notes

- All changes above are sourced from OpenWork's official GitHub release notes and changelog; none were runtime-tested for this article.
- Windows installers are signed with Microsoft Artifact Signing according to the release notes.
- OpenWork's core outside `ee/` is MIT; the Den control plane and Enterprise features under `ee/` are source-available under the OpenWork EE License.
