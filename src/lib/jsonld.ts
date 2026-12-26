import { siteMeta } from "../data/orchestrators.ts";

export const SITE_URL = siteMeta.canonicalUrl;
export const ORGANIZATION_ID = "https://openorchestrators.org/#organization";
export const WEBSITE_ID = "https://openorchestrators.org/#website";

export const organizationJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: siteMeta.name,
  url: SITE_URL,
  description: siteMeta.description
});

export const websiteJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: siteMeta.name,
  url: SITE_URL,
  description: siteMeta.description,
  publisher: { "@id": ORGANIZATION_ID }
});

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export const breadcrumbJsonLd = (items: BreadcrumbItem[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.url
  }))
});

export const playerBreadcrumbJsonLd = (player: { slug: string; title: string }) =>
  breadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: "Directory", url: "https://openorchestrators.org/#directory" },
    {
      name: player.title,
      url: new URL(`/players/${player.slug}/`, SITE_URL).toString()
    }
  ]);

export const newsBreadcrumbJsonLd = (article: { id: string; title: string }) =>
  breadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: "News", url: new URL("/news/", SITE_URL).toString() },
    {
      name: article.title,
      url: new URL(`/news/${article.id}/`, SITE_URL).toString()
    }
  ]);
