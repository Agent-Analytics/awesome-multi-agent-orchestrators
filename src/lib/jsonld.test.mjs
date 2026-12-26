import test from "node:test";
import assert from "node:assert/strict";
import {
  ORGANIZATION_ID,
  WEBSITE_ID,
  newsBreadcrumbJsonLd,
  organizationJsonLd,
  playerBreadcrumbJsonLd,
  websiteJsonLd
} from "./jsonld.ts";

test("homepage organization and website JSON-LD use stable ids", () => {
  const organization = organizationJsonLd();
  const website = websiteJsonLd();

  assert.equal(organization["@type"], "Organization");
  assert.equal(organization["@id"], ORGANIZATION_ID);
  assert.equal(website["@type"], "WebSite");
  assert.equal(website["@id"], WEBSITE_ID);
  assert.equal(website.publisher["@id"], ORGANIZATION_ID);
});

test("player breadcrumbs use Home, Directory, and the player URL", () => {
  const breadcrumb = playerBreadcrumbJsonLd({ slug: "orca", title: "Orca" });
  assert.equal(breadcrumb["@type"], "BreadcrumbList");
  assert.deepEqual(
    breadcrumb.itemListElement.map((item) => item.item),
    [
      "https://openorchestrators.org/",
      "https://openorchestrators.org/#directory",
      "https://openorchestrators.org/players/orca/"
    ]
  );
});

test("news breadcrumbs use Home, News, and the article URL", () => {
  const breadcrumb = newsBreadcrumbJsonLd({
    id: "t3-code-0-1-10-native-resume-device-approval",
    title: "T3 Code v0.1.9 and v0.1.10: native resume, keep-awake agents, and T3 Connect approvals"
  });
  assert.deepEqual(
    breadcrumb.itemListElement.map((item) => item.item),
    [
      "https://openorchestrators.org/",
      "https://openorchestrators.org/news/",
      "https://openorchestrators.org/news/t3-code-0-1-10-native-resume-device-approval/"
    ]
  );
});
