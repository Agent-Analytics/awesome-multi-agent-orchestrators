---
title: "Vibe Kanban 0.1.47 and 0.1.48: hosted cloud removed, seven security fixes, and Claude Code unpinned"
description: "A catch-up on Vibe Kanban releases from Nov 29 to Dec 5, 2026: hosted Vibe Kanban Cloud removed with self-hosting env vars, seven local-app security advisories patched, Claude Code unpinned from 2.1.119, OpenCode no longer launched on startup unless selected, and frontend freeze fixes for large tool outputs."
date: 2026-12-18T08:30:00Z
playerSlug: "vibe-kanban"
sourceName: "Vibe Kanban GitHub releases"
sourceUrl: "https://github.com/BloopAI/vibe-kanban/releases/tag/v0.1.48.1796459290"
category: "Release"
tags:
  - coding-agents
  - kanban
  - security
  - release
  - open-source
draft: false
ogImage: "/images/news/vibe-kanban-0-1-48-preview-mode.webp"
---

[Vibe Kanban](https://github.com/BloopAI/vibe-kanban) is an Apache-2.0 local kanban board for running coding agents in separate git worktrees, started with `npx vibe-kanban`. It published two releases between Nov 29 and Dec 5, 2026 ([v0.1.47](https://github.com/BloopAI/vibe-kanban/releases/tag/v0.1.47.1795936102) and [v0.1.48](https://github.com/BloopAI/vibe-kanban/releases/tag/v0.1.48.1796459290)). Together they complete the move off the shut-down hosted cloud, patch seven local-app security advisories, and fix three runtime bugs that broke Claude Code runs, filled `/tmp`, and froze the UI.

What a human gets: saved time and avoided cleanup. Upgrading with `npx vibe-kanban@latest` closes three critical, three high, and one medium security hole on the local server without losing local workspaces, restores Claude Code runs that were failing on a pinned old version, stops unused OpenCode processes from spawning on boot, and keeps large tool output from locking up the browser tab. Teams that want remote sync can point the app at a self-hosted cloud server and relay with two environment variables instead of switching tools.

![Vibe Kanban preview mode showing a local web app next to the workspace controls.](/images/news/vibe-kanban-0-1-48-preview-mode.webp)

*Screenshot from the Vibe Kanban docs repository (`docs/images/preview-mode-overview.png`).*

## Hosted cloud removed, self-hosted cloud stays optional

Release 0.1.47 (Nov 29) removes connections to the hosted Vibe Kanban Cloud, which shut down (sign-in, organizations, cloud projects and issues, export, hosted relay, and the review service). Local workspaces, agents, diffs, terminals, and the preview browser continue working as before ([v0.1.47 release](https://github.com/BloopAI/vibe-kanban/releases/tag/v0.1.47.1795936102), [PR 3515](https://github.com/BloopAI/vibe-kanban/pull/3515), [PR 3516](https://github.com/BloopAI/vibe-kanban/pull/3516), [PR 3517](https://github.com/BloopAI/vibe-kanban/pull/3517)).

Teams running their own cloud server and relay can re-enable the cloud features by setting `VK_SHARED_API_BASE` and `VK_SHARED_RELAY_API_BASE` when starting Vibe Kanban ([self-hosting docs](https://www.vibekanban.com/docs/self-hosting/overview)).

## Seven security fixes across the local server, preview proxy, and relay

Release 0.1.47 fixed two high-severity vulnerabilities in the local app:

- **DNS rebinding on the local API** ([GHSA-6x2m-grfc-8m6f](https://github.com/BloopAI/vibe-kanban/security/advisories/GHSA-6x2m-grfc-8m6f), [PR 3513](https://github.com/BloopAI/vibe-kanban/pull/3513)): the unauthenticated local server now checks the `Host` header on every request. Users who open Vibe Kanban through a LAN hostname, Tailscale, Cloudflare Tunnel, ngrok, or a reverse proxy that preserves `Host` must list that hostname in `VK_ALLOWED_HOSTS` (comma-separated) or get a 403. `localhost`, `127.0.0.1`, and plain IP addresses need no extra config.
- **Unsigned relayed requests** ([GHSA-rrhv-24wq-6q5j](https://github.com/BloopAI/vibe-kanban/security/advisories/GHSA-rrhv-24wq-6q5j), [PR 3510](https://github.com/BloopAI/vibe-kanban/pull/3510)): every relayed route now requires a valid signature, and routes that manage pairings or reach other hosts work only from the local machine. Self-hosted relay users are told to check paired devices under Settings, Remote Access and re-pair any missing devices.

![Vibe Kanban Remote Access settings screen for pairing devices.](/images/news/vibe-kanban-0-1-47-remote-access-settings.webp)

*Screenshot from the Vibe Kanban docs repository (`docs/images/remote-access-generate-pairing-code-settings.png`).*

Release 0.1.48 (Dec 5) followed with five more advisories (three critical, one high, one medium) reported through the Vibe Kanban Vulnerability Disclosure Program:

- **OAuth callback page XSS** ([GHSA-xjpw-fvhj-34hg](https://github.com/BloopAI/vibe-kanban/security/advisories/GHSA-xjpw-fvhj-34hg), critical, [PR 3525](https://github.com/BloopAI/vibe-kanban/pull/3525)): callback pages now escape output and send a strict Content-Security-Policy.
- **Preview proxy exposing the local API** ([GHSA-r5v8-r4wp-gwfc](https://github.com/BloopAI/vibe-kanban/security/advisories/GHSA-r5v8-r4wp-gwfc), critical, [PR 3526](https://github.com/BloopAI/vibe-kanban/pull/3526)): the preview proxy now refuses Vibe Kanban's own ports, and its injected scripts accept messages only from the parent page.
- **`/api/preview` on the main origin** ([GHSA-wqwj-87v4-mgm2](https://github.com/BloopAI/vibe-kanban/security/advisories/GHSA-wqwj-87v4-mgm2), critical, [PR 3527](https://github.com/BloopAI/vibe-kanban/pull/3527)): proxied pages were previously served on Vibe Kanban's origin with access to the local API; the route now serves paired devices only and applies a sandbox Content-Security-Policy.
- **AppleScript injection in macOS notifications** ([GHSA-x6h4-4gmc-prwv](https://github.com/BloopAI/vibe-kanban/security/advisories/GHSA-x6h4-4gmc-prwv), high, [PR 3528](https://github.com/BloopAI/vibe-kanban/pull/3528)): notification text is escaped before reaching `osascript`.
- **Git option injection via remote URLs** ([GHSA-4w59-4jrc-cmf3](https://github.com/BloopAI/vibe-kanban/security/advisories/GHSA-4w59-4jrc-cmf3), medium, [PR 3529](https://github.com/BloopAI/vibe-kanban/pull/3529)): remote URLs are always passed to git as repositories rather than options during status polls.

## Claude Code unpinned from 2.1.119

Previously, the Claude Code executor ran a hard-coded `npx -y @anthropic-ai/claude-code@2.1.119`, which current Claude models rejected with a 400 `claude_code_version_too_old` error. Because the version was compiled into the binary, updating Vibe Kanban did not fix it on its own. Release 0.1.48 switches the executor to `npx -y @anthropic-ai/claude-code@latest` ([PR 3519](https://github.com/BloopAI/vibe-kanban/pull/3519)).

## OpenCode no longer starts unless selected

On boot, Vibe Kanban used to warm the options cache for every supported agent, which ran `npx -y opencode-ai@1.4.7 serve` even for users who never chose OpenCode. Per the PR, that version left a 4 MB copy of `libopentui.so` in `/tmp` on every run, filling `/tmp` on servers that restart often. Release 0.1.48 warms only the user's selected agent profile at startup ([PR 3520](https://github.com/BloopAI/vibe-kanban/pull/3520)).

## Large and binary tool outputs stop freezing the UI

Release 0.1.48 bounds displayed tool output before rendering, omits binary and PDF-like content from the display path, and preflights structured results before synchronous JSON serialization, while keeping backend and stored payloads intact ([PR 3461](https://github.com/BloopAI/vibe-kanban/pull/3461)). A follow-up treats UTF-16 tool output as binary ([PR 3521](https://github.com/BloopAI/vibe-kanban/pull/3521)).

The summary above comes from Vibe Kanban's GitHub release notes, security advisories, and linked pull requests and was not independently tested.

Evidence:

- [Vibe Kanban v0.1.48 release notes](https://github.com/BloopAI/vibe-kanban/releases/tag/v0.1.48.1796459290) (2026-12-05)
- [Vibe Kanban v0.1.47 release notes](https://github.com/BloopAI/vibe-kanban/releases/tag/v0.1.47.1795936102) (2026-11-29)
- [GHSA-6x2m-grfc-8m6f: Local API DNS rebinding](https://github.com/BloopAI/vibe-kanban/security/advisories/GHSA-6x2m-grfc-8m6f)
- [GHSA-rrhv-24wq-6q5j: Unsigned relayed requests](https://github.com/BloopAI/vibe-kanban/security/advisories/GHSA-rrhv-24wq-6q5j)
- [GHSA-xjpw-fvhj-34hg: OAuth callback page XSS](https://github.com/BloopAI/vibe-kanban/security/advisories/GHSA-xjpw-fvhj-34hg)
- [GHSA-r5v8-r4wp-gwfc: Preview proxy exposing local API](https://github.com/BloopAI/vibe-kanban/security/advisories/GHSA-r5v8-r4wp-gwfc)
- [GHSA-wqwj-87v4-mgm2: /api/preview on main origin](https://github.com/BloopAI/vibe-kanban/security/advisories/GHSA-wqwj-87v4-mgm2)
- [GHSA-x6h4-4gmc-prwv: AppleScript injection in macOS notifications](https://github.com/BloopAI/vibe-kanban/security/advisories/GHSA-x6h4-4gmc-prwv)
- [GHSA-4w59-4jrc-cmf3: Git option injection via remote URLs](https://github.com/BloopAI/vibe-kanban/security/advisories/GHSA-4w59-4jrc-cmf3)
- [PR 3519: Unpin Claude Code](https://github.com/BloopAI/vibe-kanban/pull/3519)
- [PR 3520: Stop starting OpenCode at startup unless selected](https://github.com/BloopAI/vibe-kanban/pull/3520)
- [PR 3461: Prevent large tool outputs from freezing the frontend](https://github.com/BloopAI/vibe-kanban/pull/3461)
- [Vibe Kanban GitHub repository](https://github.com/BloopAI/vibe-kanban)
- [Vibe Kanban on Open Orchestrators](https://openorchestrators.org/players/vibe-kanban/)
