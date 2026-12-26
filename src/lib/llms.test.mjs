import test from "node:test";
import assert from "node:assert/strict";
import { orchestrators } from "../data/orchestrators.ts";
import { generateLlmsFullTxt, generateLlmsTxt, sanitizeLlmsCopy } from "./llms.ts";

const posts = [
  {
    id: "t3-code-0-1-10-native-resume-device-approval",
    title: "T3 Code v0.1.9 and v0.1.10: native resume, keep-awake agents, and T3 Connect approvals",
    description: "A catch-up on T3 Code releases from Nov 11 to Nov 17, 2026.",
    date: "2026-11-17T08:30:00Z",
    body: "T3 Code shipped two stable releases.",
    category: "Release",
    tags: ["coding-agents"],
    playerSlug: "t3-code"
  }
];

test("llms.txt lists every player and news URL from repo data", () => {
  const text = generateLlmsTxt(orchestrators, posts);

  assert.match(text, /^# Open Orchestrators/m);
  assert.match(text, /https:\/\/openorchestrators\.org\/news\//);
  for (const entry of orchestrators) {
    assert.match(text, new RegExp(`https://openorchestrators\\.org/players/${entry.slug}/`));
    assert.match(text, new RegExp(entry.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
  assert.match(
    text,
    /https:\/\/openorchestrators\.org\/news\/t3-code-0-1-10-native-resume-device-approval\//
  );
  assert.equal(text.includes("\u2014"), false);
  assert.equal(text.includes("\u2013"), false);
});

test("llms-full.txt includes player facts and news body from repo data", () => {
  const orca = orchestrators.find((entry) => entry.slug === "orca");
  const text = generateLlmsFullTxt(orchestrators, posts);

  assert.match(text, /## Player: Orca/);
  assert.match(text, /https:\/\/openorchestrators\.org\/players\/orca\//);
  assert.match(text, new RegExp(orca.summary.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.match(text, /License: MIT/);
  assert.match(text, /## News: T3 Code v0\.1\.9 and v0\.1\.10/);
  assert.match(text, /Published: 2026-11-17/);
  assert.match(text, /T3 Code shipped two stable releases\./);
  assert.equal(text.includes("\u2014"), false);
  assert.equal(text.includes("\u2013"), false);
});

test("sanitizeLlmsCopy replaces em dashes and en dashes", () => {
  assert.equal(sanitizeLlmsCopy("alpha\u2014beta\u2013gamma"), "alpha-beta-gamma");
});
