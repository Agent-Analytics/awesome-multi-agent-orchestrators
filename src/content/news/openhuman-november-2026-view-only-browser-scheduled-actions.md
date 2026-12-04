---
title: "OpenHuman, November 2026: a view-only browser, scheduled actions, and capped automated payments"
description: "A catch-up on OpenHuman changes merged to main from Nov 10 to Nov 24, 2026. The latest GitHub release is still v0.64.15 (Oct 9). Covered here: a per-agent view-only browser on a fresh profile, keychain fills and upstream proxies, opt-in scheduled actions for cron turns, a files-only jail for a sandboxed shell, and a spend policy for automated SOL and USDC payments."
date: 2026-12-04T08:30:00Z
playerSlug: "openhuman"
sourceName: "OpenHuman GitHub"
sourceUrl: "https://github.com/tinyhumansai/openhuman"
category: "Release"
tags:
  - orchestration
  - browser
  - scheduling
  - wallet
  - open-source
draft: false
ogImage: "/images/players/openhuman/openhuman-desktop.webp"
---

[OpenHuman](https://github.com/tinyhumansai/openhuman) is a [GPL-3.0](https://github.com/tinyhumansai/openhuman/blob/main/LICENSE) Rust desktop app and library for personal agents. The [README](https://github.com/tinyhumansai/openhuman/blob/main/README.md) marks it early beta. The latest GitHub release is still [v0.64.15](https://github.com/tinyhumansai/openhuman/releases/tag/v0.64.15), published Oct 9. This note covers user-facing changes merged to `main` from Nov 10 to Nov 24, 2026. They are not in that tagged release. Dependency bumps and smaller runtime options are omitted.

What a human gets: less time spent stepping through scheduled work, and a ceiling on automated spend. A cron agent can opt in to write files, run a shell and use the browser in its own workspace. Automated SOL and USDC transfers stay inside per-transaction, daily and per-recipient caps, and each attempt is written to a ledger. A second agent can read the web on a fresh browser profile, separate from the host's signed-in session.

![OpenHuman desktop home with a sidebar for Chat, Workflows, and Connections, and a model picker. Existing player-page screenshot, not a view of the features below.](/images/players/openhuman/openhuman-desktop.webp)

*Existing screenshot from the [OpenHuman player page](/players/openhuman/), the first frame of the demo GIF in the OpenHuman README. Not a view of the features below.*

## A browser that only looks

**View-only, on a fresh profile.** On Nov 23, an agent definition can set `browser_view_only = true`. That agent gets only the viewing actions of the `browser` tool, and its sessions open on a fresh profile. The flag defaults to false. With it unset, nothing changes ([PR 8770](https://github.com/tinyhumansai/openhuman/pull/8770)).

Browser config is global: one profile, often persistent and signed in, and one `unattended_actions` list. The security gate treats every `browser` action as read-only, so an agent with `browser` in its tool scope, including a read-only cron child, could click and type in the signed-in profile when the host listed those actions as unattended for another agent.

A view-only run may `open`, `snapshot`, `read_page`, `get_text`, `get_title`, `get_url`, `wait`, `hover`, `scroll`, `is_visible`, `list_downloads`, `close`, and `find` with `text` or `hover`. Clicks, typing, key presses, tasks, `confirm_pending` and downloads are refused before the approval gate and `unattended_actions`, so neither can re-allow them. The flag only tightens. A run is view-only when its own definition sets the flag or its parent run is view-only, and a child cannot clear it. View-only sessions never attach to the persistent profile. They pool under a `view-only:` key. Host allow and deny rules, https-only and the payment checkpoint stay as they were. The capability catalog now describes the flag ([PR 8773](https://github.com/tinyhumansai/openhuman/pull/8773)). The PR says no test drives a real Chrome. The fresh-profile behaviour is tested at the client's profile choice and the pool key, and it relies on TinyComputer starting a fresh profile when a session names none.

## Passwords and a route around a blocked address

**A password the model is not shown.** On Nov 14, a `fill` or `type` action can send `{{keychain:<site>}}` in place of a password. Just before the action goes to TinyComputer, the browser tool swaps in the password, and only when the session's page is https on that site or one of its subdomains. A look-alike host (`example.com.evil.io`, `notexample.com`) is refused, and no password is fetched. The password comes from `[browser] keychain_command`, an absolute path set in the config file, run without a shell as `<command> <page host>`. Stdout is one line, at most 1 KiB, with a 10 second timeout. Unset, the feature is off and a placeholder is refused. The settings RPC does not expose the command. The approval gate and the logs see the placeholder. The action's reply and any error replace the password with `[keychain]`. A placeholder that is only part of a value is refused. This covers direct `fill` and `type` only. TinyComputer's agentic `task` path is not wired ([PR 8708](https://github.com/tinyhumansai/openhuman/pull/8708)).

A password typed this way stays on the page. The tool now remembers every password it typed from the keychain, at most 64, for 6 hours, and masks each one as `[keychain]` in every later reply and error the tool returns ([PR 8709](https://github.com/tinyhumansai/openhuman/pull/8709)).

**Chosen domains through a proxy.** On Nov 16, `[browser] upstream_proxies` routes listed domains through an upstream HTTP proxy, for sites that block the machine's own address. The host stores the list and passes it to TinyComputer, which sends `CONNECT` to the proxy for an address it has already approved. Browser policy still sees every routed page, and the proxy's own host and port. The proxy URL is redacted in debug output and in the config snapshot. The setting applies when browser egress enforcement is on. An edit while the core is running keeps the list admitted at load, so later browser calls keep working, and the new list takes effect at the next core start. The capability catalog names the proxy ([PR 8743](https://github.com/tinyhumansai/openhuman/pull/8743), [PR 8744](https://github.com/tinyhumansai/openhuman/pull/8744)).

## Scheduled turns that can act

**Opt in, or the cron turn stays read-only.** On Nov 10, an agent definition can set `scheduled_actions = true`. A cron job then runs as `TrustedAutomationSource::CronActions` only when all of these hold: the job names that agent in `agent_id` (the default orchestrator never qualifies), the definition sets the flag, the tool scope is `named` (a wildcard scope is refused), and the process is not in SaaS mode. The security gate skips its read-only cron stage only for that origin, on a marked session, at the root of the run. A sub-agent the run spawns stays read-only. Channel jobs, the model-facing cron tools and `cron_update` are unchanged. Without the flag, a cron turn is still denied `shell` and every acting tool. `[cron] shell_timeout_secs` sets the shell-job timeout. The default is 120 seconds, the old hard-coded value, and 0 is treated as 1 ([PR 8648](https://github.com/tinyhumansai/openhuman/pull/8648)).

**A workspace of its own.** On Nov 12, `scheduled_workspace` on the agent definition is a path, relative to `action_dir` or absolute. Each scheduled run resolves it again and roots the shell and file tools there, so the sandbox grant is that one directory. The run fails before it starts, with an error naming the agent, when the path is missing, is not a directory, overlaps the core workspace in either direction, or holds a core credential store ([PR 8675](https://github.com/tinyhumansai/openhuman/pull/8675)).

**One sandboxed child may act.** On Nov 23, a direct child of a scheduled-actions run may use acting tools when its own definition also sets `scheduled_actions = true`, names its tools, is not SaaS, sets `sandbox_mode = "sandboxed"`, and runs in exactly the root's workspace. Depth 2 and every other sub-agent stay read-only. A root without `scheduled_workspace` never grants the child. A granted child keeps the root's `sandbox_filesystem_only` and does not apply its own, because that flag also gives the shell the host network. Several acting children share one workspace and one tool registry, with nothing serialising their writes, and they spend from the same hourly action budget as the root ([PR 8769](https://github.com/tinyhumansai/openhuman/pull/8769)).

**A files-only jail, then a shell that can finish a turn.** On Nov 12, `sandbox_filesystem_only = true` opts an agent's sandboxed shell into a files-only jail. It is off by default. The option is sent only for the operator's own agent spawn with the host network. Untrusted spawns, cron shell jobs and hooks never ask. Sub-agents and channel turns never set the flag on their own. The PR's case: inside a container, bubblewrap could not create a user namespace, so the only jail was Landlock, and TinySecurity refused every plan because the plan required network enforcement that Landlock does not declare ([PR 8678](https://github.com/tinyhumansai/openhuman/pull/8678)).

On Nov 23, a shell already inside that kernel jail (`sandbox_mode = "sandboxed"`, Landlock or bubblewrap through TinyBox) stopped ending the turn on host checks the jail already covers ([PR 8776](https://github.com/tinyhumansai/openhuman/pull/8776)). A second refused shell command, of any kind, used to end the run. A refused shell command now gets eight refusals of different commands, and any command that runs resets the count. The same command refused a second time still ends the run. In read-only mode the budget stays at one. Commands whose text contains `..`, `/etc`, `/proc` or a credential-store name were refused even inside the jail. That protected-path refusal is waived only for a jailed shell. Read-only refusals, the hidden-execution check, approval prompts and the hourly budget still apply. If the plan falls back to the host, the waived command is refused. Secrets, the keyring and `config.toml` stay on the jail's deny list. File tools are unchanged. `[runtime.local_jail]` grants (`extra_read_write`, `extra_read_only`, `toolchain_homes` and `allow_proc`) now reach the sandboxed shell. On Nov 24, the waiver was narrowed: it applies only when the backend confines reads. The macOS native jail allows reads by default, so the protected-path floor stays there ([PR 8777](https://github.com/tinyhumansai/openhuman/pull/8777)).

## Caps on automated SOL and USDC payments

**A policy and a ledger.** On Nov 10, `[wallet_policy]` adds an asset allowlist with per-transaction, rolling 24 hour and per-recipient rolling 7 day caps, in atomic units, checked against the module's prepared quote before it is signed. There is no price oracle, so a dollar limit is written as an atomic amount. Every execute is stored as `pending` before the module signs, then `broadcast` (with the signature) or `in_doubt`. A refusal is stored as `refused`. `pending` and `in_doubt` records count as spent. Fees are not counted. The record lives on the storage port and survives a restart. New tools are `wallet_balances` and `wallet_execute_prepared`. With `automation_enabled` set, trusted automation (a background job, or a workflow with `require_approval: false`) can pay inside the caps. The default, `automation_enabled = false` and no assets, lets no agent or automation move funds. The wallet UI stays uncapped unless `apply_to_interactive` is set. A quote that may already have moved funds is refused, including from the UI. `web3_swap_execute`, `web3_bridge_execute` and `web3_dapp_execute` now declare `Write` and an external effect. They had inherited read-only from the tool default, so the approval gate treated a swap as a read. This change left scheduled cron turns read-only at the harness gate ([PR 8649](https://github.com/tinyhumansai/openhuman/pull/8649)).

**An opted-in cron turn can pay. A plain one cannot.** On Nov 11, `CronActions` counts as trusted automation for the wallet policy and for x402. It needs `automation_enabled`, the allowlist, and the per-transaction, daily and per-recipient caps. A payment inside the per-request budget is approved. One above it is refused. Plain `Cron` is refused ([PR 8651](https://github.com/tinyhumansai/openhuman/pull/8651)).

**One capped paid request from a local caller.** On Nov 12, the `openhuman.x402_fetch` JSON-RPC call makes one HTTPS request and, on HTTP 402, pays the x402 challenge from the wallet. The caller passes `maxAmountAtomic` (required, at least 1). The URL must be https. Private and loopback destinations are refused, including names that resolve to them. Callers cannot set `PAYMENT-SIGNATURE` or `X-PAYMENT`. Redirects are not followed. A one-shot permit, matched to the exact URL, is the only thing that lets the payment through, and only when the amount is within both `maxAmountAtomic` and the per-request budget. The response body is cut at 256 KiB. The PR says the end-to-end network and payment path has no automated test ([PR 8690](https://github.com/tinyhumansai/openhuman/pull/8690)). On Nov 13, the same call takes an optional `network` pin (a CAIP-2 id such as `eip155:8453`, or a namespace such as `eip155` or `solana`) and `signIn: true`. With `signIn`, a 402 is answered with a Sign-In-With-X credential and the request is retried once with `SIGN-IN-WITH-X`. That retry does not pay. Callers cannot set `SIGN-IN-WITH-X` themselves ([PR 8692](https://github.com/tinyhumansai/openhuman/pull/8692)).

These changes are on `main`. The [v0.64.15](https://github.com/tinyhumansai/openhuman/releases/tag/v0.64.15) installers published Oct 9 do not include them. `browser_view_only`, `scheduled_actions`, `sandbox_filesystem_only`, `keychain_command`, `upstream_proxies` and `automation_enabled` default to off.

The summary above comes from the linked pull requests and the v0.64.15 release page and was not independently tested.

Evidence:

- [OpenHuman v0.64.15 release](https://github.com/tinyhumansai/openhuman/releases/tag/v0.64.15) (2026-10-09)
- [OpenHuman releases index](https://github.com/tinyhumansai/openhuman/releases)
- [PR 8770: per-agent view-only browser](https://github.com/tinyhumansai/openhuman/pull/8770)
- [PR 8773: view-only browser in the capability catalog](https://github.com/tinyhumansai/openhuman/pull/8773)
- [PR 8708: origin-bound keychain placeholder](https://github.com/tinyhumansai/openhuman/pull/8708)
- [PR 8709: mask a keychain password in later replies](https://github.com/tinyhumansai/openhuman/pull/8709)
- [PR 8743: upstream proxies for chosen domains](https://github.com/tinyhumansai/openhuman/pull/8743)
- [PR 8744: keep admitted proxies across refreshes](https://github.com/tinyhumansai/openhuman/pull/8744)
- [PR 8648: opt-in scheduled actions and shell-job timeout](https://github.com/tinyhumansai/openhuman/pull/8648)
- [PR 8675: scheduled run rooted at scheduled_workspace](https://github.com/tinyhumansai/openhuman/pull/8675)
- [PR 8769: sandboxed child of a scheduled-actions run](https://github.com/tinyhumansai/openhuman/pull/8769)
- [PR 8678: files-only jail for a sandboxed shell](https://github.com/tinyhumansai/openhuman/pull/8678)
- [PR 8776: kernel-sandboxed shell relies on its jail](https://github.com/tinyhumansai/openhuman/pull/8776)
- [PR 8777: follow-ups to the jailed-shell waiver](https://github.com/tinyhumansai/openhuman/pull/8777)
- [PR 8649: spend policy and ledger](https://github.com/tinyhumansai/openhuman/pull/8649)
- [PR 8651: CronActions as trusted automation for the wallet](https://github.com/tinyhumansai/openhuman/pull/8651)
- [PR 8690: x402_fetch for capped paid requests](https://github.com/tinyhumansai/openhuman/pull/8690)
- [PR 8692: network pin and Sign-In-With-X on x402_fetch](https://github.com/tinyhumansai/openhuman/pull/8692)
- [OpenHuman GitHub repository](https://github.com/tinyhumansai/openhuman)
- [OpenHuman README](https://github.com/tinyhumansai/openhuman/blob/main/README.md)
- [OpenHuman license](https://github.com/tinyhumansai/openhuman/blob/main/LICENSE)
- [OpenHuman on Open Orchestrators](https://openorchestrators.org/players/openhuman/)
