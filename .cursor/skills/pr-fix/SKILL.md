---
name: pr-fix
description: >-
  Fix a failing pull request or CI check on
  Agent-Analytics/awesome-multi-agent-orchestrators from a structured
  [PR/CI Fix Ticket]. Inspect the live PR diff, head SHA, and failing logs
  first, reproduce with Node 24 npm ci, npm test, and npm run build, apply
  the minimal fix, verify locally, and push or open a fix PR. Never merge
  or close the PR. Use when custom_mode is pr-fix or the task is a
  [PR/CI Fix Ticket] from Repo Maintenance Engineer.
---

# PR/CI fix

Repo: `Agent-Analytics/awesome-multi-agent-orchestrators`.
Live site: `https://openorchestrators.org/` (Netlify, static Astro).
Production deploy: merge or push to `main`. Netlify runs `npm run build` and publishes `dist` (`netlify.toml`, Node 24).

Grok Build invokes this skill with `custom_mode: "pr-fix"`. Follow every step. Do not edit from the ticket text alone.

## 1. Read the ticket

Parse the structured `[PR/CI Fix Ticket]` from Repo Maintenance Engineer before inspecting or editing. Required fields:

- `Repo`
- `PR # / Branch`
- `Head SHA`
- `Failure`
- `Guardrails`

If any required field is missing, empty, or contradictory, stop and ask for it. Never guess a repo, PR number, branch, SHA, failure, or guardrail.

Confirm `Repo` is `Agent-Analytics/awesome-multi-agent-orchestrators`. If it names a different repository, stop and report.

Keep ticket text in working notes. In public copy, commit messages, and PR text:

- Do not paste internal traffic, click, signup, or conversion counts
- Do not disclose Agent Analytics MCP tool names, tokens, project IDs, or other internal plumbing
- You may name a public check, workflow, or command that failed

## 2. Inspect the live PR before editing

Never implement blind. Inspect the live pull request first.

1. Load the PR named in `PR # / Branch`. Record number, title, state, base branch, head branch, head repository, whether the head is a fork (`isCrossRepository`), `maintainerCanModify`, current head SHA, and check status.
2. Read the live diff against the base branch. Note every changed path, especially `package.json`, `package-lock.json`, `scripts/`, `.github/workflows/`, `netlify.toml`, `README.md`, `src/data/orchestrators.ts`, `public/_redirects`, and any new executable file.
3. Read the failing check logs named in `Failure`. Record the check name, workflow file, Node version, command, exit code, and the first failing assertion or build error.
4. Compare the live head SHA to the ticket `Head SHA`. They must match exactly before any edit.

Stop and report, with no edits, when any of these is true:

- The live head SHA no longer matches the ticket `Head SHA` (the branch moved)
- The PR is already green on the failing check named in the ticket
- The PR is closed or merged
- The ticket `Failure` does not match the live failing logs

Hard stops:

- Never approve untrusted fork workflows
- Never run untrusted fork code blindly. Review the diff first. If the PR changes `package.json` scripts, npm lifecycle hooks, `scripts/`, `.github/workflows/`, or adds other executable files, do not run `npm ci`, `npm test`, or `npm run build` until those changes are reviewed and judged safe
- Never close a PR without Danny's explicit yes
- Never merge a PR. The lead reviews and merges on green CI
- Never use `--admin` and never force-push

### Community PRs that add a player or tool

Many open PRs on this repo are community listing submissions from forks. A CI or test failure on those PRs is a code or listing defect to fix. It is not acceptance of the project.

Keep this relevance verification guardrail explicit:

- Do not merge a community player or tool PR
- Do not auto-accept an unrelated project
- Do not add, keep, or expand a listing that fails `CONTRIBUTING.md` scope or submission requirements

A project belongs only when multi-agent coordination, parallel coding-agent execution, workflow or job orchestration, an agent workspace, or an agent-centered operating system is the product. Generic chat apps, thin wrappers around a single model, unrelated AI tooling, and projects that cannot be verified from public sources do not belong.

New submissions must also have:

- At least 10 GitHub stars on the qualifying public repository
- A dedicated project website on its own custom domain (a GitHub-only presence or `github.io` site without a custom domain does not qualify)

If the PR adds a player or tool that is out of scope or unverifiable, stop and report. Do not "fix" CI by completing an unrelated listing. External listing PRs usually change only `README.md`. Maintainers keep `src/data/orchestrators.ts` in sync after an accepted listing (`CONTRIBUTING.md`).

## 3. Reproduce the failure locally

Use Node 24 to match CI (`.github/workflows/test.yml`) and Netlify (`NODE_VERSION = "24"` in `netlify.toml`). Confirm with `node -v` before installing.

Check out the ticket head SHA, then reproduce the exact failing command from the live logs.

Default PR CI on this repo (`.github/workflows/test.yml`, job `test`, Node 24):

```bash
npm ci
npm test
npm run build
```

Exact scripts from `package.json`:

- `npm test` runs `node --test` (picks up `*.test.mjs`, including `src/lib/dates.test.mjs`, `src/lib/jsonld.test.mjs`, `src/lib/llms.test.mjs`, `src/lib/player-analytics.test.mjs`, `src/lib/player-media.test.mjs`, `src/lib/player-outbound.test.mjs`, `scripts/fetch-github-stars.test.mjs`, and `scripts/orchestrator-classification.test.mjs`)
- `npm run build` runs `astro build && node scripts/check-player-outbound.mjs`
- There is no lint script. Do not invent one

Other real commands, only when the failing check actually ran them:

- Netlify production and deploy previews: `npm run build` on Node 24 (`netlify.toml`)
- Star refresh workflow (`.github/workflows/refresh-github-stars.yml`, `main` only, not a PR check): `npm ci` then `node scripts/fetch-github-stars.mjs` with `GITHUB_TOKEN`. That workflow commits `src/data/github-stars.json` when counts change

If the live failure is a Netlify build, still run `npm ci`, `npm test`, and `npm run build` so the same CI surface stays green.

Record the exact local command, Node version, and failing output. If the failure does not reproduce on the ticket SHA, stop and report. Do not invent a different bug.

## 4. Apply the minimal fix

Change only the files required to fix the reproduced failure. Do not reformat, rename, or "clean up" unrelated files.

Respect the ticket `Guardrails` plus these standing repo rules on source, generated copy, commit messages, and PR title or body:

- 0 em dashes (U+2014)
- 0 en dashes (U+2013)
- Dates and timestamps in UTC only, calendar dates as `YYYY-MM-DD`
- No internal Agent Analytics MCP plumbing disclosures
- No internal traffic or signup numbers in public copy or PR text
- No `--admin` and no force-push
- Never delete a live URL into a 404. Keep the surviving URL at HTTP 200 and add an HTTP 301 in `public/_redirects` (Netlify), for example `/old-path/ /new-path/ 301`. This site has no `public/_redirects` file today; create it when a 301 is required. Keep `public/robots.txt` allowing `/` and pointing at the sitemap
- Keep a single JSON-LD block per `@type` on a page. `src/layouts/BaseLayout.astro` prints one `<script type="application/ld+json">` per array item. Do not add a second block of a type the page already emits (`Organization`, `WebSite`, `CollectionPage`, `SoftwareApplication`, `NewsArticle`, `FAQPage`, `BreadcrumbList`)

Use a comma, colon, period, or ASCII hyphen instead of an em dash or en dash. `sanitizeLlmsCopy()` in `src/lib/llms.ts` replaces U+2014 and U+2013 with ASCII hyphen in llms output. Still keep source copy free of those characters.

When a news article or player page date changes, use UTC `YYYY-MM-DD`. News JSON-LD reads `dateModified`, then `updatedDate`, then `date` through `newsDateModified()` in `src/lib/dates.ts`. Player `SoftwareApplication` JSON-LD sets `dateModified` in `src/pages/players/[slug].astro`.

Factual copy only. Do not add unverifiable claims (`CONTRIBUTING.md`).

### Repo map for common CI failures

| Surface | Source |
| --- | --- |
| Package scripts | `package.json`: `dev`, `clean`, `build`, `rebuild`, `fetch:github-stars`, `test`, `preview` |
| PR CI | `.github/workflows/test.yml` (`npm ci`, `npm test`, `npm run build`, Node 24) |
| Star refresh | `.github/workflows/refresh-github-stars.yml` and `scripts/fetch-github-stars.mjs` |
| Netlify | `netlify.toml` (`npm run build`, publish `dist`, Node 24) |
| Player outbound audit | `scripts/check-player-outbound.mjs`, `scripts/player-outbound-integration.mjs`, `src/lib/player-outbound.mjs` |
| Directory data | `src/data/orchestrators.ts`, `src/data/github-stars.json`, `README.md` |
| Classification tests | `scripts/orchestrator-classification.test.mjs` |
| JSON-LD helpers | `src/lib/jsonld.ts`, `src/lib/faq.ts`, `src/layouts/BaseLayout.astro` |
| Dates | `src/lib/dates.ts` |
| llms generation | `src/lib/llms.ts`, `src/pages/llms.txt.ts`, `src/pages/llms-full.txt.ts` |
| Sitemap | `src/pages/sitemap.xml.ts` |
| Robots | `public/robots.txt` |
| Redirects | `public/_redirects` (create when a 301 is required) |
| News | `src/content/news/<id>.md`, `src/content.config.ts`, `src/lib/news.ts` |
| Player pages | `src/pages/players/[slug].astro` |

Canonical URL patterns (trailing slash on HTML routes): `/`, `/news/`, `/news/<id>/`, `/players/<slug>/`, `/llms.txt`, `/llms-full.txt`, `/sitemap.xml`.

## 5. Verify locally

Re-run the same Node 24 commands. All three must exit 0:

```bash
npm ci
npm test
npm run build
```

If a test or the player outbound audit fails, fix the source. Do not skip tests.

Also confirm:

- `git diff` contains only the files required for this failure
- `git status` shows no stray generated files that should stay untracked (`node_modules/`, `dist/`, `.astro/`)
- The diff and any new or edited text contain 0 em dashes (U+2014) and 0 en dashes (U+2013)
- Dates in the change are UTC
- No live URL was removed without a 301 in `public/_redirects`
- JSON-LD on touched pages still has one block per `@type`
- For a community player or tool PR, relevance verification is still unresolved for the lead: this skill did not merge or accept the listing

Record Node version, `npm test` result, and `npm run build` result for the summary.

## 6. Push the fix or open a fix PR

Re-check the live PR head SHA one last time. If it moved after the ticket SHA, stop and report. Do not push onto a moved branch.

When the target branch is writable in this repo (same-repo PR, or a fork PR with `maintainerCanModify` true):

1. Commit the minimal fix on the target PR branch
2. Push with a normal fast-forward push: `git push -u origin <branch-name>`
3. Do not force-push

When the PR is from a fork and the branch is not writable:

1. Create a fix branch from the target PR head, or from `main` if that is the only writable base
2. Push the fix branch to `Agent-Analytics/awesome-multi-agent-orchestrators`
3. Open a fix PR against the target branch when that base is in this repo, otherwise against `main`
4. In the fix PR body, name the original PR number and head SHA

Write a concise summary on the target PR (or in the fix PR body) that includes:

1. Root cause
2. Minimal diff (files and the actual change)
3. Exact local verification output: Node version, `npm ci`, `npm test`, `npm run build`
4. Remaining guardrails, including: no merge, no close without Danny's explicit yes, no `--admin`, no force-push, and for community player or tool PRs the relevance verification guardrail (do not merge or auto-accept unrelated projects)

Never merge the PR. Never close the PR. The lead reviews and merges on green CI.

The implementing agent stops after the fix is pushed or the fix PR is open, local verification is recorded, and remaining guardrails are documented.
