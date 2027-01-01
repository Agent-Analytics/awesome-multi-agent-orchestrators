---
title: "Orca 1.4.285 to 1.4.329: account switching, MCP apps, multi-window, and custom agents"
description: "A catch-up on Orca stablyai/orca from Dec 1 to Dec 31, 2026: multi-repo projects and WSL on by default, automatic account switching at usage limits, mid-chat agent switches, MCP apps in Claude and Codex chats, multi-window, and custom ACP or CLI agents."
date: 2027-01-01T08:00:00Z
playerSlug: "orca"
sourceName: "Orca GitHub releases"
sourceUrl: "https://github.com/stablyai/orca/releases/tag/v1.4.329"
category: "Release"
tags:
  - orchestration
  - coding-agents
  - mcp
  - bots
  - agent-ide
  - local-first
draft: false
ogImage: "/images/news/orca-1-4-329-desktop.webp"
---

[Orca](https://github.com/stablyai/orca) is an MIT-licensed desktop app that runs coding-agent CLIs in separate git worktrees. Since our [Oct-Nov 2026 Orca catch-up](/news/orca-oct-nov-2026-catch-up/), which ended at [v1.4.251](https://github.com/stablyai/orca/releases/tag/v1.4.251) on 2026-11-06, Orca published 42 desktop releases between 2026-12-01 and 2026-12-31, from [v1.4.285](https://github.com/stablyai/orca/releases/tag/v1.4.285) through [v1.4.329](https://github.com/stablyai/orca/releases/tag/v1.4.329). Tags v1.4.289, v1.4.303, and v1.4.325 were not published. This note covers six user-facing changes from those December notes. Patch-level fixes, most phone-app polish, and `mobile-ios-symbols-*` tags are omitted.

What a human gets: saved time and less wasted agent spend. A folder of several repositories can run as one project. When a saved Claude, Codex, or Antigravity account hits a usage limit, Orca can move the chat or terminal to the next saved account. A conversation can move to another installed agent and keep going. Interactive MCP apps open under tool calls. Work can sit in more than one window. Custom ACP and CLI agents can be installed in Settings.

All details below come from Orca's GitHub release notes and the [official changelog](https://orca.dev/changelog). No runtime testing was done for this catch-up.

![Orca desktop with a bots sidebar, a coordinator chat, a diff of checkout tax files, and the phone companion over the corner.](/images/news/orca-1-4-329-desktop.webp)

*Screenshot from the Orca README (`docs/assets/readme-hero.jpg`).*

## Multi-repo projects and WSL on by default

[v1.4.292](https://github.com/stablyai/orca/releases/tag/v1.4.292) (2026-12-06) lets you add a plain folder that holds several repositories as one project. Each workspace gets a worktree for every repository, one Source Control view across all of them, a combined pull request and CI badge, and project environment variables. The same release takes WSL hosts out of Experimental and turns them on by default on Windows. WSL distros connect when Orca starts, can be opened from paired desktops and phones, and have their own WSL hosts settings page. Existing Windows-drive projects keep using Windows Git.

[v1.4.305](https://github.com/stablyai/orca/releases/tag/v1.4.305) (2026-12-11) adds a related Windows option: a project can stay on `C:` while its agents, terminals, and hooks run in a chosen WSL distro.

## Automatic account switching at usage limits

[v1.4.291](https://github.com/stablyai/orca/releases/tag/v1.4.291) (2026-12-05) adds experimental automatic account switching. Turn on Account order and auto-switching in Experimental, then Switch accounts automatically in Accounts, and Orca picks the next eligible saved account when an agent runs out of usage. [v1.4.292](https://github.com/stablyai/orca/releases/tag/v1.4.292) (2026-12-06) moves that switch to Beta, adds a cooldown, and lets saved accounts have custom names. Enable it in Settings > AI Provider Accounts > Switch accounts automatically.

Later December releases widen the same control:

- [v1.4.302](https://github.com/stablyai/orca/releases/tag/v1.4.302) (2026-12-09): a Claude terminal or terminal worker that hits its usage limit starts the switch within seconds and picks up on the new account. Idle Claude and Antigravity terminals move in place; busy ones move when their turn ends.
- [v1.4.304](https://github.com/stablyai/orca/releases/tag/v1.4.304) (2026-12-10): the same terminal switching covers Codex and Antigravity.
- [v1.4.313](https://github.com/stablyai/orca/releases/tag/v1.4.313) (2026-12-17): each terminal moves to the next saved account only when it reaches its own usage limit. A limit on one model leaves other models free.
- [v1.4.329](https://github.com/stablyai/orca/releases/tag/v1.4.329) (2026-12-31): the account popover shows every limit and reset time for saved accounts. Settings > AI Provider Accounts can turn automatic switching off for one provider and leave it on for the rest.

This uses subscriptions you already pay for. When one saved account hits its cap, work can continue on another saved account.

## Switch agents in the middle of a chat

[v1.4.302](https://github.com/stablyai/orca/releases/tag/v1.4.302) (2026-12-09) lets the composer's agent picker move a conversation to another installed agent. A switch made while an agent is still replying waits its turn. Queued cards show which agent they will go to. The chat keeps its approval setting across the switch. Agents a remote host is too old to run stay visible with an update hint. [v1.4.304](https://github.com/stablyai/orca/releases/tag/v1.4.304) (2026-12-10) restates the same change: move a conversation from Claude to Codex, Antigravity, or any installed agent and keep going.

![Orca Chat UI beside a Claude Code terminal for the same shipping-check task.](/images/news/orca-1-4-329-chat-or-terminal.webp)

*Screenshot from the Orca README (`docs/assets/readme-features/chat-or-terminal.poster.jpg`).*

## MCP apps inside Claude and Codex chats

[v1.4.307](https://github.com/stablyai/orca/releases/tag/v1.4.307) (2026-12-12) and the same-day follow-up [v1.4.308](https://github.com/stablyai/orca/releases/tag/v1.4.308) add MCP Apps in chat. When Claude or Codex runs a tool that comes with its own app, such as an Excalidraw diagram, the app appears under the tool call. Apps can send a message into the chat, tell the agent what is happening, save a file, and go full screen. The [v1.4.308 changelog](https://orca.dev/changelog/1-4-308) describes the same feature as interactive MCP apps under tool calls in Claude and Codex chats.

Earlier in the month, [v1.4.285](https://github.com/stablyai/orca/releases/tag/v1.4.285) (2026-12-01) let you add MCP servers directly in Orca and keep shared Codex servers across restarts.

## Multi-window for bots, projects, workspaces, and tabs

[v1.4.310](https://github.com/stablyai/orca/releases/tag/v1.4.310) (2026-12-14) runs Orca in multiple windows. Right-click a bot, project, or workspace and open it in a new window, or move a tab to a new window and back. Each window keeps its own sidebars. Single-tab windows start with the sidebars tucked away. Windows reopen where you left them. [v1.4.311](https://github.com/stablyai/orca/releases/tag/v1.4.311) (2026-12-15) adds drag-out: drag a tab, workspace, project, or bot past the window edge to open it in its own window, then drag it back to return it.

## Custom ACP and CLI agents

[v1.4.328](https://github.com/stablyai/orca/releases/tag/v1.4.328) (2026-12-30) lets you install agents from the Official ACP Registry or add custom ACP and CLI agents in Settings > Agents. Those agents work in chats, terminals, bots, and history. Custom ACP agents show subagents. The [v1.4.328 changelog](https://orca.dev/changelog/1-4-328) lists the same Settings path. [v1.4.329](https://github.com/stablyai/orca/releases/tag/v1.4.329) (2026-12-31) adds model and effort pickers for custom ACP agents in chats and bots.

![Orca Bots view with Scout selected, a Needs you item, and the Home Chat activity list.](/images/news/orca-1-4-329-bots.webp)

*Screenshot from the Orca README (`docs/assets/readme-features/bots.poster.jpg`).*

## Limitations and notes

- All changes above are sourced from Orca's official GitHub release notes and changelog. None were runtime-tested for this article.
- Orca remains MIT-licensed open source. The app is free to run. Agent spend still depends on the Claude, Codex, OpenCode, Grok, or other subscriptions you bring.
- December notes also cover Threads, bot folders, Telegram and Feishu or Lark connectors, background compaction, editor code navigation, and a redesigned phone app in [v1.4.329](https://github.com/stablyai/orca/releases/tag/v1.4.329). Those items are listed on the changelog and sit outside the six changes above.

![Orca phone app screens for Feed, Threads, Bots, Workspaces, and More after the v1.4.329 redesign.](/images/news/orca-1-4-329-mobile.webp)

*Screenshot from the [v1.4.329 GitHub release](https://github.com/stablyai/orca/releases/tag/v1.4.329) (`mobile-new-look.png`). The notes say this look needs a mobile app update.*

## Evidence

- [Orca v1.4.329](https://github.com/stablyai/orca/releases/tag/v1.4.329) (2026-12-31)
- [Orca v1.4.328](https://github.com/stablyai/orca/releases/tag/v1.4.328) (2026-12-30)
- [Orca v1.4.313](https://github.com/stablyai/orca/releases/tag/v1.4.313) (2026-12-17)
- [Orca v1.4.311](https://github.com/stablyai/orca/releases/tag/v1.4.311) (2026-12-15)
- [Orca v1.4.310](https://github.com/stablyai/orca/releases/tag/v1.4.310) (2026-12-14)
- [Orca v1.4.308](https://github.com/stablyai/orca/releases/tag/v1.4.308) (2026-12-12)
- [Orca v1.4.307](https://github.com/stablyai/orca/releases/tag/v1.4.307) (2026-12-12)
- [Orca v1.4.305](https://github.com/stablyai/orca/releases/tag/v1.4.305) (2026-12-11)
- [Orca v1.4.304](https://github.com/stablyai/orca/releases/tag/v1.4.304) (2026-12-10)
- [Orca v1.4.302](https://github.com/stablyai/orca/releases/tag/v1.4.302) (2026-12-09)
- [Orca v1.4.292](https://github.com/stablyai/orca/releases/tag/v1.4.292) (2026-12-06)
- [Orca v1.4.291](https://github.com/stablyai/orca/releases/tag/v1.4.291) (2026-12-05)
- [Orca v1.4.285](https://github.com/stablyai/orca/releases/tag/v1.4.285) (2026-12-01)
- [Orca releases index](https://github.com/stablyai/orca/releases)
- [Orca GitHub repository](https://github.com/stablyai/orca)
- [Orca website](https://orca.dev/)
- [Orca website changelog](https://orca.dev/changelog)
- [Orca on Open Orchestrators](https://openorchestrators.org/players/orca/)
- Previous catch-up: [Orca Oct-Nov 2026](/news/orca-oct-nov-2026-catch-up/)
