import test from "node:test";
import assert from "node:assert/strict";
import { newsDateModified, toUtcDateString } from "./dates.ts";

test("toUtcDateString emits UTC YYYY-MM-DD", () => {
  assert.equal(toUtcDateString("2026-11-17T08:30:00Z"), "2026-11-17");
  assert.equal(toUtcDateString(new Date("2026-04-11T00:00:00Z")), "2026-04-11");
});

test("newsDateModified prefers frontmatter dateModified, then updatedDate, then datePublished", () => {
  assert.equal(
    newsDateModified({
      date: "2026-11-17T08:30:00Z",
      dateModified: "2026-12-01T00:00:00Z",
      updatedDate: "2026-11-20T00:00:00Z"
    }),
    "2026-12-01"
  );
  assert.equal(
    newsDateModified({
      date: "2026-11-17T08:30:00Z",
      updatedDate: "2026-11-20T00:00:00Z"
    }),
    "2026-11-20"
  );
  assert.equal(newsDateModified({ date: "2026-11-17T08:30:00Z" }), "2026-11-17");
});
