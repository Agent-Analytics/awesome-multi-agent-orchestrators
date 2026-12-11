---
title: "Sim 0.9.72 to 0.9.79: Kubernetes sandboxes, required two-factor sign-in, and your own model endpoints"
description: "A catch-up on Sim releases from Dec 3 to Dec 10, 2026: a self-hosted Kubernetes sandbox provider that stays off the network until contained, authenticator-app two-factor with an organization requirement, a workspace LiteLLM endpoint and Vercel AI Gateway through BYOK, MiniMax and Qwen providers, and Windows desktop code that has not shipped an installer yet."
date: 2026-12-11T08:30:00Z
playerSlug: "sim"
sourceName: "Sim GitHub releases"
sourceUrl: "https://github.com/simstudioai/sim/releases/tag/v0.9.79"
category: "Release"
tags:
  - workflows
  - self-hosted
  - sandbox
  - security
  - open-source
draft: false
ogImage: "/images/news/sim-0-9-79-desktop-workflow.webp"
---

[Sim](https://github.com/simstudioai/sim) is an [Apache-2.0](https://github.com/simstudioai/sim/blob/main/LICENSE) workspace for building agent workflows in the browser or a Mac app, then running them on a schedule, as an API, or as MCP tools. It shipped eight releases between Dec 3 and Dec 10, 2026 ([v0.9.72](https://github.com/simstudioai/sim/releases/tag/v0.9.72) to [v0.9.79](https://github.com/simstudioai/sim/releases/tag/v0.9.79)). This note covers the user-facing changes. New integration tools, library articles, CI work and most small fixes are omitted.

What a human gets: less money spent on outside services. A Helm install can run code sandboxes as pods in its own cluster instead of paying E2B or Daytona per sandbox, and a workspace can send Agent block runs to its own LiteLLM or other OpenAI-compatible server without Sim billing that usage. Admins also save time on account security: one switch makes every member set up two-factor sign-in.

![Sim Desktop: a chat opens the workflow "Summarize an update" beside it and reports its latest run, with the Start and Agent blocks, logs and output on the right.](/images/news/sim-0-9-79-desktop-workflow.webp)

*Image from the Sim repository (apps/sim/public/email/broadcast/desktop-cli-search/desktop-overview.jpg), a macOS desktop view. Not a view of the features below.*

## Sandboxes in your own cluster

**Kubernetes sandbox provider.** v0.9.73 (Dec 3) adds a `kubernetes` sandbox provider, so self-hosters get Python, shell, JavaScript imports and file mounts without E2B or Daytona. Each sandbox is one pod in a dedicated namespace under an isolating RuntimeClass (EKS Nitro `isolated-sandbox`, gVisor or Kata). Shared-kernel runtimes are refused unless allowed, the sandbox holds no `pods/exec` permission and no service-account token, and each sandbox has a 24 hour hard cap. It is off by default in the Helm chart ([PR 10683](https://github.com/simstudioai/sim/pull/10683)). The docs say user code and its files stay on your nodes and "there is no per-sandbox charge beyond those nodes" ([Sandboxes docs](https://docs.sim.ai/platform/self-hosting/sandboxes)).

**No network until contained.** v0.9.76 (Dec 9) makes a new sandbox run nothing until Sim has seen its NetworkPolicy enforced in both directions. The PR notes that some CNIs, the AWS VPC CNI by default, allow all of a new pod's traffic for its first seconds. Clusters that do not enforce NetworkPolicy now refuse sandboxes unless `sandbox.kubernetes.networkGate` is relaxed ([PR 10812](https://github.com/simstudioai/sim/pull/10812)).

## Two-factor sign-in

v0.9.74 (Dec 5) adds authenticator-app (TOTP) two-factor with backup codes under Settings, General. Once on, Sim asks for a code after every sign-in method, including Google, GitHub, Microsoft and SSO. Organization owners and admins can turn on Require two-factor authentication under Organization, Security. That signs out members without 2FA and disconnects apps they authorized, such as MCP clients. On Sim Cloud this needs an Enterprise organization; self-hosted deployments always have it. API keys keep working either way ([PR 10723](https://github.com/simstudioai/sim/pull/10723), [2FA docs](https://docs.sim.ai/platform/two-factor-authentication)).

## Bring your own model endpoint

**A workspace LiteLLM endpoint.** v0.9.77 (Dec 9) lets a workspace or organization admin add a LiteLLM endpoint under Settings, BYOK: a base URL and an optional key. The PR says it works for any OpenAI-compatible server, such as vLLM or LM Studio. The Agent block lists that server's models as `litellm/<model>`, and usage is unbilled. The URL is treated as untrusted: private, loopback and metadata addresses are refused, and the deployment's own `LITELLM_API_KEY` is never sent to it ([PR 10860](https://github.com/simstudioai/sim/pull/10860)).

**Vercel AI Gateway.** v0.9.76 adds Vercel AI Gateway as a BYOK-only provider for the Agent block, with chat models discovered per workspace from the workspace's key. Gateway ids that only work through its Batch API are hidden, 45 of the 328 listed models per the PR ([PR 10822](https://github.com/simstudioai/sim/pull/10822)).

**MiniMax and Qwen.** v0.9.72 (Dec 3) adds MiniMax and Alibaba Cloud Model Studio (Qwen) as native BYOK providers and groups an open model served by several hosts under one name with a host tag in the picker. The same PR stops hosted Sim from serving unpriced Together and Baseten models, which had gone unmetered ([PR 10629](https://github.com/simstudioai/sim/pull/10629)).

## Windows desktop, merged but not shipped

v0.9.79 (Dec 10) lists "ship the desktop app on Windows". The PR adds Windows x64 support with a per-user installer, a terminal for PowerShell 7, Windows PowerShell 5.1 and Git Bash, and native file tools that refuse network paths. Computer use, browser import and tmux stay off on Windows. The PR also says no Windows artifacts are published until signing is set up, and the docs do not advertise Windows yet ([PR 10916](https://github.com/simstudioai/sim/pull/10916)). The v0.9.79 release assets are macOS installers only, and the [desktop docs](https://docs.sim.ai/desktop) still describe a macOS app.

![Sim Desktop with a chat home screen on the left and the built-in browser open to the simstudioai/sim GitHub repository on the right.](/images/news/sim-0-9-79-desktop-browser.webp)

*Image from the Sim docs (apps/docs/public/static/desktop/sim-desktop.png), a macOS desktop view, not a Windows build.*

The summary above comes from Sim's release notes, docs and the linked pull requests and was not independently tested.

Evidence:

- [Sim v0.9.79 release notes](https://github.com/simstudioai/sim/releases/tag/v0.9.79) (2026-12-10)
- [Sim v0.9.77 release notes](https://github.com/simstudioai/sim/releases/tag/v0.9.77) (2026-12-09)
- [Sim v0.9.76 release notes](https://github.com/simstudioai/sim/releases/tag/v0.9.76) (2026-12-09)
- [Sim v0.9.74 release notes](https://github.com/simstudioai/sim/releases/tag/v0.9.74) (2026-12-05)
- [Sim v0.9.73 release notes](https://github.com/simstudioai/sim/releases/tag/v0.9.73) (2026-12-03)
- [Sim v0.9.72 release notes](https://github.com/simstudioai/sim/releases/tag/v0.9.72) (2026-12-03)
- [PR 10683: self-hosted Kubernetes sandbox provider](https://github.com/simstudioai/sim/pull/10683)
- [PR 10812: Kubernetes sandboxes off the network until contained](https://github.com/simstudioai/sim/pull/10812)
- [PR 10723: two-factor authentication and organization requirement](https://github.com/simstudioai/sim/pull/10723)
- [PR 10860: workspace LiteLLM endpoint through BYOK](https://github.com/simstudioai/sim/pull/10860)
- [PR 10822: Vercel AI Gateway provider](https://github.com/simstudioai/sim/pull/10822)
- [PR 10629: MiniMax and Qwen providers, grouped model picker](https://github.com/simstudioai/sim/pull/10629)
- [PR 10916: desktop app on Windows](https://github.com/simstudioai/sim/pull/10916)
- [Sim sandboxes docs](https://docs.sim.ai/platform/self-hosting/sandboxes)
- [Sim two-factor authentication docs](https://docs.sim.ai/platform/two-factor-authentication)
- [Sim GitHub repository](https://github.com/simstudioai/sim)
- [Sim on Open Orchestrators](https://openorchestrators.org/players/sim/)
