import type { OrchestratorEntry } from "../data/orchestrators.ts";
import { siteMeta } from "../data/orchestrators.ts";
import { toUtcDateString } from "./dates.ts";

export interface LlmsNewsPost {
  id: string;
  title: string;
  description: string;
  date: Date | string;
  body?: string;
  category?: string;
  tags?: string[];
  playerSlug?: string;
  sourceName?: string;
  sourceUrl?: string;
  directAnswer?: string;
}

const SITE = siteMeta.canonicalUrl;

export const sanitizeLlmsCopy = (value: string) =>
  value.replaceAll("\u2014", "-").replaceAll("\u2013", "-");

const oneLine = (value: string) => sanitizeLlmsCopy(value).replace(/\s+/g, " ").trim();

const playerUrl = (slug: string) => new URL(`/players/${slug}/`, SITE).toString();
const newsUrl = (id: string) => new URL(`/news/${id}/`, SITE).toString();

const playerIndexLine = (entry: OrchestratorEntry) =>
  `- [${entry.title}](${playerUrl(entry.slug)}): ${oneLine(entry.summary)}`;

const newsIndexLine = (post: LlmsNewsPost) =>
  `- [${post.title}](${newsUrl(post.id)}): ${oneLine(post.description)}`;

const optionalLine = (label: string, value?: string) =>
  value ? `${label}: ${sanitizeLlmsCopy(value)}` : null;

export const generateLlmsTxt = (players: OrchestratorEntry[], posts: LlmsNewsPost[]) => {
  const lines = [
    `# ${siteMeta.name}`,
    "",
    `> ${oneLine(siteMeta.description)}`,
    "",
    `${siteMeta.name} is a directory and news site for open-source or publicly documented multi-agent orchestration platforms. Player profiles are published at /players/<slug>/. News articles are published at /news/<slug>/.`,
    "",
    "## Site",
    "",
    `- [Home](${SITE}): ${oneLine(siteMeta.description)}`,
    `- [News](${new URL("/news/", SITE).toString()}): News and directory updates from the multi-agent orchestration category.`,
    "",
    "## Players",
    "",
    ...players.map(playerIndexLine),
    "",
    "## News articles",
    "",
    ...posts.map(newsIndexLine),
    ""
  ];

  return sanitizeLlmsCopy(lines.join("\n"));
};

const playerFullSection = (entry: OrchestratorEntry) => {
  const facts = [
    optionalLine("URL", playerUrl(entry.slug)),
    optionalLine("Summary", entry.summary),
    optionalLine("Direct answer", entry.directAnswer),
    optionalLine("Category", entry.category),
    optionalLine("Visibility", entry.visibility),
    optionalLine("GitHub repository", entry.githubRepo),
    entry.tags.length > 0 ? `Tags: ${entry.tags.join(", ")}` : null,
    entry.links.length > 0
      ? `Links: ${entry.links.map((link) => `${link.label} ${link.href}`).join("; ")}`
      : null,
    optionalLine("Note", entry.note)
  ].filter((line): line is string => Boolean(line));

  const specLines =
    entry.specs && entry.specs.length > 0
      ? ["", "Facts:", ...entry.specs.map((spec) => `- ${spec.label}: ${spec.value}`)]
      : [];
  const bestForLines =
    entry.bestFor.length > 0 ? ["", "Best for:", ...entry.bestFor.map((item) => `- ${item}`)] : [];
  const overviewLines =
    entry.overview.length > 0 ? ["", "Overview:", ...entry.overview.map((paragraph) => paragraph)] : [];

  return [
    `## Player: ${entry.title}`,
    "",
    ...facts,
    ...specLines,
    ...bestForLines,
    ...overviewLines,
    ""
  ].join("\n");
};

const newsFullSection = (post: LlmsNewsPost) => {
  const facts = [
    optionalLine("URL", newsUrl(post.id)),
    optionalLine("Published", toUtcDateString(post.date)),
    optionalLine("Summary", post.description),
    optionalLine("Direct answer", post.directAnswer),
    optionalLine("Category", post.category),
    post.tags && post.tags.length > 0 ? `Tags: ${post.tags.join(", ")}` : null,
    optionalLine("Player", post.playerSlug),
    post.sourceName || post.sourceUrl
      ? `Source: ${[post.sourceName, post.sourceUrl].filter(Boolean).join(" ")}`
      : null
  ].filter((line): line is string => Boolean(line));

  const body = post.body?.trim() ? ["", "Body:", post.body.trim()] : [];

  return [`## News: ${post.title}`, "", ...facts, ...body, ""].join("\n");
};

export const generateLlmsFullTxt = (players: OrchestratorEntry[], posts: LlmsNewsPost[]) => {
  const lines = [
    `# ${siteMeta.name} full reference`,
    "",
    `> ${oneLine(siteMeta.description)}`,
    "",
    `${siteMeta.name} publishes player profiles at /players/<slug>/ and news articles at /news/<slug>/. This file is generated from the site directory data and published news collection.`,
    "",
    "## Site overview",
    "",
    oneLine(siteMeta.description),
    `Canonical URL: ${SITE}`,
    `News archive: ${new URL("/news/", SITE).toString()}`,
    `Published players: ${players.length}`,
    `Published news articles: ${posts.length}`,
    "",
    ...players.map(playerFullSection),
    ...posts.map(newsFullSection)
  ];

  return sanitizeLlmsCopy(lines.join("\n"));
};
