---
title: "CrewAI 1.15.34 to 1.15.47: shareable artifacts and PDF reports, chat agents with typed state, and ChromaDB made optional"
description: "A catch-up on CrewAI releases from Nov 1 to Nov 30, 2026: versioned artifacts a run saves for people to download and share, HTML or markdown saved as PDF, experimental conversational agents with typed state, Knowledge moved to local Qdrant with ChromaDB as an extra, and fixes for runs that failed or hung."
date: 2026-12-01T08:30:00Z
playerSlug: "crewai"
sourceName: "CrewAI GitHub releases"
sourceUrl: "https://github.com/crewAIInc/crewAI/releases/tag/1.15.46"
category: "Release"
tags:
  - orchestration
  - artifacts
  - conversational-agents
  - knowledge
  - open-source
draft: false
ogImage: "/images/players/crewai/crewai-platform-context.jpg"
---

CrewAI, the MIT-licensed Python framework for crews of role-based agents and the flows that run them, shipped fourteen releases between Nov 1 and Nov 30, 2026 (`1.15.34` to `1.15.47`). This note covers the user-facing changes from `crewAIInc/crewAI`. Model catalog updates, dependency bumps and most small fixes are omitted.

What a human gets: less time spent getting a crew's output to the people who need it. A run can now save a report as a versioned file with a share link, or as a PDF, without a custom tool. Installs no longer pull in ChromaDB, and runs that used to end on one empty model answer or overrun their time limit now retry or stop on time.

![Screenshot of the crewai.com homepage headline "The open source, multi-agent orchestration framework", not a view of the features below.](/images/players/crewai/crewai-platform-context.jpg)

*crewai.com homepage screenshot from the [CrewAI player page](/players/crewai/) assets, not a test of the features below.*

## Output people can open

**Artifacts.** `1.15.44` (Nov 19) adds artifacts: named, versioned files a run saves for people to preview, download and share. The PR states the problem directly: "A run can only return plain text today." A task can save its output with `Task(artifact=Artifact(...))` and no tool call, `Crew(artifacts=True)` gives agents a `save_artifact` tool that returns the link, and saving the same identifier again creates the next version. Locally, files go to `./artifacts/<run id>/<identifier>/` ([PR 9551](https://github.com/crewAIInc/crewAI/pull/9551)).

**PDF from HTML or markdown.** `1.15.45` (Nov 24) renders an agent's HTML or markdown into a PDF on save with `kind="pdf"`. Before, a PDF artifact needed a file already on disk, which meant a custom tool or a PDF library in each project. It needs the new `crewai[pdf]` extra and Pango on the system, and resources load only from `http`, `https` and `data` URLs, so local files cannot be pulled into the PDF ([PR 9686](https://github.com/crewAIInc/crewAI/pull/9686)). `1.15.46` (Nov 30) refuses hidden files in `save_artifact` ([PR 9737](https://github.com/crewAIInc/crewAI/pull/9737)).

## Agents you can talk to, with state

**Conversational agents, experimental.** `1.15.36` (Nov 6) adds `Agent(conversational=True)`, `agent.handle_turn()` and `agent.chat()`, so a standalone agent keeps a conversation without building a Flow ([PR 9017](https://github.com/crewAIInc/crewAI/pull/9017)). `1.15.37` (Nov 7) adds `crewai create agent` to scaffold a standalone agent project in YAML, JSON or Python, and `crewai run` opens it in a chat TUI ([PR 8687](https://github.com/crewAIInc/crewAI/pull/8687)). `1.15.40` makes JSON the default scaffold format and `1.15.42` lets you pick tools for a standalone agent and add them later ([PR 9300](https://github.com/crewAIInc/crewAI/pull/9300), [PR 9339](https://github.com/crewAIInc/crewAI/pull/9339)).

**Typed state.** `1.15.46` lets a conversational agent declare a typed state, such as a todo list or a plan tier, kept between turns and changed through `update_state` and `patch_state` tools. The developer lists which fields stay hidden from the model, which it can only read, and which callers may set; every change is validated against the developer's model ([PR 9914](https://github.com/crewAIInc/crewAI/pull/9914), [PR 9913](https://github.com/crewAIInc/crewAI/pull/9913)). The same release answers human feedback in chat and skips classification when the reply matches an option exactly ([PR 9912](https://github.com/crewAIInc/crewAI/pull/9912)).

## A lighter install, with a breaking default

**ChromaDB becomes an extra.** `1.15.40` (Nov 11) and `1.15.42` (Nov 18) remove ChromaDB from the embedding layer and move Knowledge to local Qdrant, and `pip install crewai` no longer installs `chromadb` ([PR 8934](https://github.com/crewAIInc/crewAI/pull/8934), [PR 8937](https://github.com/crewAIInc/crewAI/pull/8937), [PR 8941](https://github.com/crewAIInc/crewAI/pull/8941)). This is breaking: existing Chroma-backed Knowledge collections are not read and nothing is migrated. Re-run the crew to re-index, or keep Chroma with `crewai[chromadb]` and `set_rag_config(ChromaDBConfig())`. `RagTool` and the search tools also default to Qdrant. The PR notes that local Qdrant allows one process per storage folder.

## Fewer runs that end badly

**Empty answers and repeated tool calls.** `1.15.34` (Nov 1) resends a model call once when the answer is empty, then raises `EmptyLLMResponseError` naming the model, where one empty answer used to end the run ([PR 8729](https://github.com/crewAIInc/crewAI/pull/8729)). An agent that calls the same tool with the same arguments and result five times now gets a warning on the fourth and is made to give a final answer on the fifth, instead of raising an error and losing its work ([PR 8706](https://github.com/crewAIInc/crewAI/pull/8706)).

**Time limits and human review.** `1.15.42` makes `max_execution_time` report the timeout at the deadline. Before, a task with a 1 second limit and a tool sleeping 10 seconds raised only after 10 seconds ([PR 9324](https://github.com/crewAIInc/crewAI/pull/9324)). `1.15.41` (Nov 12) keeps earlier step outputs when a flow resumes after a human rejects a step, which used to fail declared flows that read `outputs.<step>` ([PR 9400](https://github.com/crewAIInc/crewAI/pull/9400)).

**Credentials.** `1.15.45` drops auth, client certificates, query parameters and request bodies when a tool's request is redirected to another origin ([PR 9516](https://github.com/crewAIInc/crewAI/pull/9516)), and A2A server auth now rejects empty credentials and compares them in constant time ([PR 9638](https://github.com/crewAIInc/crewAI/pull/9638)).

## Evals and logins for coding agents

`1.15.38` (Nov 8) adds `crewai eval --no-open` for headless use and makes `gpt-6-luna` the default model ([PR 9220](https://github.com/crewAIInc/crewAI/pull/9220), [PR 9272](https://github.com/crewAIInc/crewAI/pull/9272)). `1.15.46` keeps `crewai login` signed in with a refresh token ([PR 9808](https://github.com/crewAIInc/crewAI/pull/9808)) and adds a temporary account when `crewai deploy` or `crewai eval --models` needs a login a coding agent cannot complete. The PR says this stays off until a flag is turned on in CrewAI AMP, and CI still gets the login-required message ([PR 9892](https://github.com/crewAIInc/crewAI/pull/9892)).

The summary above comes from CrewAI's release notes and the linked pull requests and was not independently tested.

Evidence:

- [CrewAI 1.15.47 release notes](https://github.com/crewAIInc/crewAI/releases/tag/1.15.47) (2026-11-30)
- [CrewAI 1.15.46 release notes](https://github.com/crewAIInc/crewAI/releases/tag/1.15.46) (2026-11-30)
- [CrewAI 1.15.45 release notes](https://github.com/crewAIInc/crewAI/releases/tag/1.15.45) (2026-11-24)
- [CrewAI 1.15.44 release notes](https://github.com/crewAIInc/crewAI/releases/tag/1.15.44) (2026-11-19)
- [CrewAI 1.15.42 release notes](https://github.com/crewAIInc/crewAI/releases/tag/1.15.42) (2026-11-18)
- [CrewAI 1.15.41 release notes](https://github.com/crewAIInc/crewAI/releases/tag/1.15.41) (2026-11-12)
- [CrewAI 1.15.40 release notes](https://github.com/crewAIInc/crewAI/releases/tag/1.15.40) (2026-11-11)
- [CrewAI 1.15.38 release notes](https://github.com/crewAIInc/crewAI/releases/tag/1.15.38) (2026-11-08)
- [CrewAI 1.15.37 release notes](https://github.com/crewAIInc/crewAI/releases/tag/1.15.37) (2026-11-07)
- [CrewAI 1.15.36 release notes](https://github.com/crewAIInc/crewAI/releases/tag/1.15.36) (2026-11-06)
- [CrewAI 1.15.34 release notes](https://github.com/crewAIInc/crewAI/releases/tag/1.15.34) (2026-11-01)
- [CrewAI GitHub repository](https://github.com/crewAIInc/crewAI)
- [CrewAI on Open Orchestrators](https://openorchestrators.org/players/crewai/)
