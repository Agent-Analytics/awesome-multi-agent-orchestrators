---
title: "Mastra core 1.87 to 1.89: Anthropic prompt caching, step-level rolling deploys, and Gateway credit warnings"
description: "A catch-up on Mastra core releases from Dec 3 to Dec 10, 2026: an Anthropic prompt-cache processor, a shutdown mode that hands evented runs to another instance at the next step, runs that keep one model across servers, out-of-credits warnings in Studio, a current-time signal, and Cloudflare AI Gateway and Cohere model IDs."
date: 2026-12-15T08:30:00Z
playerSlug: "mastra"
sourceName: "Mastra GitHub releases"
sourceUrl: "https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.89.0"
category: "Release"
tags:
  - typescript
  - agents
  - workflows
  - release
  - open-source
draft: false
ogImage: "/images/news/mastra-1-89-gateway-credits-picker.webp"
---

[Mastra](https://github.com/mastra-ai/mastra) is a TypeScript framework for building agents and workflows, with a local Studio for chatting with agents and reading their traces. It published three `@mastra/core` releases between Dec 3 and Dec 10, 2026 ([1.87.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.87.0), [1.88.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.88.0) and [1.89.0](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.89.0)). This note covers six changes for teams running agents in production. Knowledge storage, Factory boards and most fixes are omitted.

What a human gets: less money spent on model tokens, and less time lost to deploys and failed runs. An agent on Anthropic can read its instructions, memory and conversation from the prompt cache on each step instead of paying for them again. A rolling deploy can hand an evented run to the next instance without running a model step twice, and Studio is set up to warn that a Gateway key is out of credits before a run fails.

![Mastra Studio: the model picker for an agent shows "No Gateway credits left" with an "Add credits" link above the list of Gateway models.](/images/news/mastra-1-89-gateway-credits-picker.webp)

*Screenshot from Mastra PR 32688, taken against a mock gateway that answers $0.*

## Anthropic prompt caching in one processor

Core 1.88 (Dec 9) adds `AnthropicCacheProcessor`. Added as an input processor, it places Anthropic prompt-cache marks so an agent "reads its instructions, memory and conversation back from the cache on each step instead of paying for them again" ([1.88.0 release](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.88.0)). Per the PR, it marks the last system message, the latest message, the system message before observational memory's context and the last observation chunk, and it leaves out any mark past Anthropic's limit of four. The marks apply to one call and are never stored. Requests to other providers are left unchanged. The cache lifetime is `'5m'` or `'1h'`, with `'1h'` as the default ([PR 32458](https://github.com/mastra-ai/mastra/pull/32458), [reference docs](https://mastra.ai/reference/processors/anthropic-cache-processor)). Mastra Code's main agent now uses the same processor on native Anthropic routes.

## Rolling deploys that hand off at the next step

Core 1.88 adds `drain: 'step'` to `mastra.shutdown()`, and `server.drain` for the generated server. The instance that shuts down stops taking workflow events and finishes only the steps it is running, up to `drainTimeout`. Another instance on the same pubsub continues each evented workflow and agent run from the next step. The PR explains the bug it fixes: during a rolling deploy with two instances on Redis Streams, the old instance kept starting new steps until the deadline, and a model step ran twice. The option is opt-in. With one instance, evented runs would wait for the next boot, and on a pubsub that does not redeliver unacknowledged events it is ignored with a warning ([PR 32215](https://github.com/mastra-ai/mastra/pull/32215)).

## One model per run, on every server

Core 1.89 (Dec 10) fixes a run answering with two models. With several servers running an `AgentController` agent on the evented engine, a server that ran a later step, or resumed the run after a tool approval, used a model the user had switched to mid-run. A model switch now applies from the next run. A new `runPins` record on the controller request context holds JSON values a host resolves once per run, such as a fallback route, and every server that runs or resumes the run reads the same values ([PR 32814](https://github.com/mastra-ai/mastra/pull/32814), [1.89.0 release](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.89.0)).

## Out-of-credits warnings for Mastra Gateway

Core 1.89 adds `MastraGateway.fetchCredits()`, which returns `{ outOfCredits, remainingUsd, byok, topUpUrl }` for a Gateway key. In Studio, the model picker now warns "No Gateway credits left" with an "Add credits" link, and a run the gateway refuses for credits shows "Out of Mastra Gateway credits" instead of the provider's raw error. Keys that route through the organization's own provider keys (BYOK) are never out of credits. The PR notes the warning shows nothing until the gateway's credits route ships ([PR 32688](https://github.com/mastra-ai/mastra/pull/32688)).

![Mastra Studio chat: a run stops with "Out of Mastra Gateway credits. Your organization has no gateway credits left. Add credits, or choose another model." and an "Add credits" button.](/images/news/mastra-1-89-gateway-credits-run-error.webp)

*Screenshot from Mastra PR 32688, taken against a mock gateway that answers $0.*

## The current time without a tool call

Core 1.87 (Dec 3) adds `TimeSignalProvider` to `@mastra/core/signals`. It keeps a `<current-time>` signal in the agent's context: one full snapshot for each configured time zone, then short deltas, so the model knows the time without calling a tool ([PR 31302](https://github.com/mastra-ai/mastra/pull/31302)). A follow-up adds each user's own zone: put it in `attributes.timeZone` on the message and the provider adds a line for it ([PR 32021](https://github.com/mastra-ai/mastra/pull/32021), [reference docs](https://mastra.ai/reference/signals/time-signal-provider)).

## Cloudflare AI Gateway and Cohere model IDs

Core 1.88 adds string model IDs for Cloudflare AI Gateway and Cohere in the model router, such as `cloudflare-ai-gateway/anthropic/claude-haiku-4.5` with `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_GATEWAY_ID` and `CLOUDFLARE_API_TOKEN`, or `cohere/command-a-03-2025` with `COHERE_API_KEY`. Blank credentials now raise a configuration error before the request is sent ([PR 32333](https://github.com/mastra-ai/mastra/pull/32333)).

## Breaking changes to check

`Agent.cancelQueuedMessages()` now returns a promise, so call sites must `await` it (1.87). `@mastra/platform-workspace` 2.0.0 removes the Railway backend: Platform sandboxes always run on E2B, and `SANDBOX_PROVIDER` is no longer supported (1.88). `@mastra/auth` now verifies tokens with `jose`, so error codes change, for example `ERR_JWT_EXPIRED` instead of `TokenExpiredError` (1.88). The full lists are in each release's Breaking Changes section.

The summary above comes from Mastra's release notes, docs and the linked pull requests and was not independently tested.

Evidence:

- [@mastra/core 1.89.0 release notes](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.89.0) (2026-12-10)
- [@mastra/core 1.88.0 release notes](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.88.0) (2026-12-09)
- [@mastra/core 1.87.0 release notes](https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.87.0) (2026-12-03)
- [PR 32458: AnthropicCacheProcessor](https://github.com/mastra-ai/mastra/pull/32458)
- [PR 32215: hand evented runs to another instance on shutdown](https://github.com/mastra-ai/mastra/pull/32215)
- [PR 32814: keep a run on the model it started with on every server](https://github.com/mastra-ai/mastra/pull/32814)
- [PR 32688: Mastra Gateway out-of-credits warnings in Studio](https://github.com/mastra-ai/mastra/pull/32688)
- [PR 31302: TimeSignalProvider](https://github.com/mastra-ai/mastra/pull/31302)
- [PR 32021: users' own time zones in the current-time signal](https://github.com/mastra-ai/mastra/pull/32021)
- [PR 32333: Cloudflare AI Gateway and Cohere in the model router](https://github.com/mastra-ai/mastra/pull/32333)
- [AnthropicCacheProcessor reference](https://mastra.ai/reference/processors/anthropic-cache-processor)
- [TimeSignalProvider reference](https://mastra.ai/reference/signals/time-signal-provider)
- [Mastra GitHub repository](https://github.com/mastra-ai/mastra)
- [Mastra on Open Orchestrators](https://openorchestrators.org/players/mastra/)
