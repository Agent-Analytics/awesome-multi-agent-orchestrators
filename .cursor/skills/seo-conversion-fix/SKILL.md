---
name: seo-conversion-fix
description: >-
  Apply a structured SEO/CRO ticket on openorchestrators.org: inspect the live
  page and repo first, make the minimal copy, meta, CTA, llms.txt, or JSON-LD
  change, verify with npm test and npm run build, and open a PR titled
  SEO/CRO: <concise change>. Use when custom_mode is seo-conversion-fix or the
  task is an [SEO/CRO Ticket] for Agent-Analytics/awesome-multi-agent-orchestrators.
---

# SEO/CRO conversion fix

Repo: `Agent-Analytics/awesome-multi-agent-orchestrators`.
Live site: `https://openorchestrators.org/` (Netlify, static Astro).
Production deploy: merge or push to `main`. Netlify runs `npm run build` and publishes `dist` (`netlify.toml`, Node 24).

Grok Build invokes this skill with `custom_mode: "seo-conversion-fix"`. Follow every step. Do not implement from the ticket text alone.

## 1. Read the ticket

Parse the structured `[SEO/CRO Ticket]` before editing. Required fields:

- `repo/URL`: repository and the live URL to change
- Evidence: GSC or Agent Analytics finding, plus the date window
- Exact proposed change
- Verification metric

If any required field is missing, stop and ask for it. Do not invent evidence, date windows, or metrics.

Keep ticket evidence in working notes. In public copy and PR text:

- Do not paste internal traffic, click, signup, or conversion counts
- Do not disclose Agent Analytics MCP tool names, tokens, project IDs, or other internal plumbing
- You may name the source as GSC or Agent Analytics and name the metric in words (for example CTR or landing-page engagement)

## 2. Inspect current code and the live page

Never implement blind.

1. Fetch the live URL. Record HTTP status, final URL after redirects, `<title>`, meta description, canonical, H1, visible CTA labels, direct-answer block, comparison table, FAQ, and JSON-LD `@type` values.
2. Also fetch related discovery URLs when the ticket can affect them:
   - `https://openorchestrators.org/`
   - `https://openorchestrators.org/news/`
   - `https://openorchestrators.org/players/<slug>/`
   - `https://openorchestrators.org/news/<slug>/`
   - `https://openorchestrators.org/llms.txt`
   - `https://openorchestrators.org/llms-full.txt`
   - `https://openorchestrators.org/sitemap.xml`
   - `https://openorchestrators.org/robots.txt`
3. Read the matching source files (section 4). Confirm the live page matches the current `main` checkout before changing copy.
4. If the live URL already 404s, do not "fix" it by inventing a new path. Restore the previous URL or add an HTTP 301 to the surviving URL.

URL safety:

- Never delete a live URL into a 404
- Never rename a player slug or news id without an HTTP 301 from the old path
- If consolidating two URLs, keep the surviving URL at HTTP 200 and add HTTP 301 from the retired path
- This site has no redirects today. Add them in `public/_redirects` (Netlify) using `301`, for example `/old-path/ /new-path/ 301`. Keep `public/robots.txt` allowing `/` and pointing at the sitemap
- After a slug or path change, update `src/pages/sitemap.xml.ts` inputs (orchestrators and published news), `src/lib/llms.ts` output, and any internal links

## 3. Apply the minimal change

Change only what the ticket asks for. Prefer data and frontmatter over layout rewrites.

Allowed change types:

- Copy, title, meta description, H1
- CTA label or href
- Direct-answer block
- Comparison table
- `llms.txt` / `llms-full.txt` source copy
- JSON-LD: `Organization`, `WebSite`, `CollectionPage`, `SoftwareApplication`, `NewsArticle` (UTC `dateModified`), `FAQPage`, `BreadcrumbList`

Do not add a second JSON-LD block of a type the page already emits. `src/layouts/BaseLayout.astro` prints one `<script type="application/ld+json">` per array item. Keep zero duplicates of the same `@type` on a page.

When a news article or player page copy changes, set `dateModified` to the UTC calendar date of the edit (`YYYY-MM-DD`). News JSON-LD reads `dateModified`, then `updatedDate`, then `date` through `newsDateModified()` in `src/lib/dates.ts`, which emits UTC `YYYY-MM-DD`. Player `SoftwareApplication` JSON-LD currently sets `dateModified` in `src/pages/players/[slug].astro`.

llms files are generated. Edit source data, then rebuild:

- `src/pages/llms.txt.ts` calls `generateLlmsTxt()` in `src/lib/llms.ts`
- `src/pages/llms-full.txt.ts` calls `generateLlmsFullTxt()` in `src/lib/llms.ts`
- `sanitizeLlmsCopy()` replaces em dash U+2014 and en dash U+2013 with ASCII hyphen. Still keep source copy free of those characters

### Standing rules

Apply these to page copy, news Markdown, `src/data/orchestrators.ts`, llms output, commit messages, and PR title/body:

- 0 em dashes (U+2014)
- 0 en dashes (U+2013)
- Dates and timestamps in UTC only, calendar dates as `YYYY-MM-DD`
- No internal Agent Analytics MCP plumbing disclosures
- No internal traffic or signup numbers in public copy or PR text

Use a comma, colon, period, or ASCII hyphen instead of an em dash or en dash. After editing, scan the diff for U+2014 and U+2013.

Factual copy only. Do not add unverifiable claims. Keep player summaries aligned with public sources (`CONTRIBUTING.md`).

## 4. Repo map

| Surface | Source |
| --- | --- |
| Site name, homepage title, homepage description | `siteMeta` in `src/data/orchestrators.ts` (`pageTitle`, `description`, `canonicalUrl`) |
| Homepage layout, directory, FAQ HTML | `src/pages/index.astro` |
| Homepage JSON-LD | `Organization` and `WebSite` from `src/lib/jsonld.ts`; `CollectionPage` inline in `src/pages/index.astro` |
| News archive | `src/pages/news/index.astro` (`CollectionPage`, title `News \| Open Orchestrators`) |
| News article | `src/content/news/<id>.md` plus `src/pages/news/[...slug].astro` |
| News schema | `src/content.config.ts` (`title`, `seoTitle`, `description`, `date`, `dateModified`, `updatedDate`, `directAnswer`, `faqs`, `comparison`, `playerSlug`) |
| News JSON-LD | `NewsArticle` in `src/pages/news/[...slug].astro`; `BreadcrumbList` via `newsBreadcrumbJsonLd()`; `FAQPage` via `faqPageJsonLd()` when `faqs` is non-empty |
| Player profile | entry in `src/data/orchestrators.ts` plus `src/pages/players/[slug].astro` |
| Player SEO fields | `seoTitle`, `seoH1`, `directAnswer`, `summary`, `faqs`, `specs` on the orchestrator entry |
| Player CTA | `links[]`, and Agent Analytics block fields `agentAnalytics.ctaLabel`, `agentAnalytics.ctaHref`, `heading`, `valueProp` |
| Player JSON-LD | `SoftwareApplication` inline; `BreadcrumbList` via `playerBreadcrumbJsonLd()`; `FAQPage` when `faqs` is non-empty |
| Shared head tags | `src/layouts/BaseLayout.astro` (`title`, `description`, canonical, Open Graph, Twitter) |
| Direct-answer UI | `.direct-answer` on player and news pages when `directAnswer` is set |
| Comparison / facts UI | `src/components/FactsTable.astro` (`specs` on players, `comparison` on news) |
| FAQ UI | `src/components/FaqSection.astro` and `src/lib/faq.ts` |
| Dates | `src/lib/dates.ts`, tests in `src/lib/dates.test.mjs` |
| JSON-LD helpers | `src/lib/jsonld.ts`, tests in `src/lib/jsonld.test.mjs` |
| llms generation | `src/lib/llms.ts`, tests in `src/lib/llms.test.mjs` |
| Sitemap | `src/pages/sitemap.xml.ts` |
| Robots | `public/robots.txt` |
| Redirects | `public/_redirects` (create when a 301 is required) |
| Package scripts | `package.json`: `dev`, `clean`, `build`, `rebuild`, `test`, `preview`. There is no lint script |

Canonical URL patterns (trailing slash on HTML routes):

- `/`
- `/news/`
- `/news/<id>/` where `<id>` is the Markdown filename without `.md`
- `/players/<slug>/` where `<slug>` is `orchestrators[].slug`
- `/llms.txt`, `/llms-full.txt`, `/sitemap.xml`

News `playerSlug` must match an `orchestrators[].slug`. Draft news (`draft: true`) is omitted from pages, sitemap, and llms output (`getPublishedNewsPosts()` in `src/lib/news.ts`).

## 5. Local verification

Use Node 24 to match CI (`.github/workflows/test.yml`) and Netlify (`NODE_VERSION = "24"`).

```bash
npm ci
npm test
npm run build
```

`npm test` runs `node --test` (includes `src/lib/dates.test.mjs`, `src/lib/jsonld.test.mjs`, `src/lib/llms.test.mjs`, and the other `*.test.mjs` files). `npm run build` runs `astro build && node scripts/check-player-outbound.mjs`.

There is no lint script. Do not invent one.

Both `npm test` and `npm run build` must exit 0. If a JSON-LD, date, or llms test fails, fix the source. Do not skip tests.

Optional local preview after a green build: `npm run preview`. Then confirm the touched route in `dist/` contains the new title or copy and a single JSON-LD block per `@type`.

Also confirm:

- Touched HTML routes would still be generated (player slug still in `getStaticPaths()`, news file still published)
- `dist/llms.txt` and `dist/llms-full.txt` contain no U+2014 or U+2013
- Any new redirect is present in the publish output

## 6. Open the PR

Branch from latest `main`. Open a pull request against `main`.

PR title must be:

```text
SEO/CRO: <concise change>
```

PR body must include:

1. Before/after diff summary (files and the visible or metadata change)
2. Ticket evidence: live URL, GSC or Agent Analytics source, date window as `YYYY-MM-DD` to `YYYY-MM-DD`, proposed change, verification metric. No internal counts
3. Local verification output: commands run, Node version, `npm test` result, `npm run build` result
4. Live URLs touched, including any 301 source and target
5. Post-merge handoff for the lead (section 7)

Do not merge the PR. Wait for green CI and lead review.

## 7. Post-merge handoff for the lead

Put this checklist in the PR body so the lead can run it after merge.

Once the PR is merged to `main` (green CI and lead review) and Netlify has deployed from that `main` push:

1. Live-verify every touched URL on `https://openorchestrators.org`:
   - Surviving pages return HTTP 200
   - Retired paths return HTTP 301 to the surviving URL, then that URL returns HTTP 200
   - No touched URL returns 404
   - `<title>`, meta description, canonical, direct-answer, CTA, FAQ, and comparison table match the merged change
   - JSON-LD parses, expected `@type` values are present, each `@type` appears once, and `NewsArticle.dateModified` is UTC `YYYY-MM-DD`
   - If discovery files were in scope, `https://openorchestrators.org/llms.txt`, `https://openorchestrators.org/llms-full.txt`, and `https://openorchestrators.org/sitemap.xml` list the surviving URLs
2. Log an Agent Analytics annotation on project `openorchestrators.org`:
   - `category`: `seo` or `cro` (match the ticket)
   - Note: UTC date `YYYY-MM-DD`, live URL, one-line change summary, PR URL
   - Do not put internal traffic or signup numbers in the annotation text that could be copied into public channels

The implementing agent stops after the PR is open, CI is green, and the handoff is documented. The lead owns merge, live verification, and the annotation.
