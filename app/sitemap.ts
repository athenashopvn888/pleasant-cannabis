import { loadFleetArticles } from "./lib/fleet/articles";
import { SHOW_CIGARETTES, isCigarettePath } from "./lib/siteConfig";
const withoutCigaretteUrls = (entries: MetadataRoute.Sitemap): MetadataRoute.Sitemap =>
  SHOW_CIGARETTES ? entries : entries.filter((entry) => !isCigarettePath(new URL(entry.url).pathname));

import type { MetadataRoute } from "next";
import { TIER_CONFIG, CATEGORY_CONFIG, allFlowers, allItems } from "./lib/products";
import { SEO_PAGES } from "./lib/seoPages";
import { RESOURCE_PAGES } from "./resources/resourceData";
import { GUIDE_REGISTRY } from "./lib/guideRegistry";
import { DELIVERY_GUIDE_REGISTRY } from "./lib/deliveryGuideRegistry";

const BASE = "https://www.pleasantcannabis.ca";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date().toISOString();

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${BASE}/visit`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE}/weed-dispensary-toronto`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/careers/budtender`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/weed-delivery-toronto`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/weed-dispensary-mount-pleasant`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/24-hour-mount-pleasant-dispensary`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/native-cigarettes-mount-pleasant`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/nicotine-vape-mount-pleasant`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/vape-shop-mount-pleasant`, lastModified: now, changeFrequency: "daily", priority: 0.85 },
  ];

  /* Tier pages */
  const tierPages: MetadataRoute.Sitemap = Object.values(TIER_CONFIG).map((t) => ({
    url: `${BASE}/${t.slug}`,
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: 0.9,
  }));

  /* Item category pages */
  const itemPages: MetadataRoute.Sitemap = Object.values(CATEGORY_CONFIG).map((c) => ({
    url: `${BASE}/items/${c.slug}`,
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: 0.8,
  }));

  /* Flower detail pages */
  const flowerPages: MetadataRoute.Sitemap = allFlowers.map((f) => ({
    url: `${BASE}/flower/${f.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  /* Item detail pages */
  const itemDetailPages: MetadataRoute.Sitemap = allItems.map((i) => ({
    url: `${BASE}/item/${i.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  /* SEO landing pages */
  const redirectedSeoPages = new Set([
    "dispensary-near-me-mount-pleasant",
    "mount-pleasant-weed-dispensary",
    "weed-store-near-midtown-toronto",
  ]);
  const seoPages: MetadataRoute.Sitemap = SEO_PAGES.filter((p) => !redirectedSeoPages.has(p.slug)).map((p) => ({
    url: `${BASE}/info/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  const resourcePages: MetadataRoute.Sitemap = RESOURCE_PAGES.map((page) => ({
    url: page.slug ? `${BASE}/resources/${page.slug}` : `${BASE}/weed-resources`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: page.slug ? 0.65 : 0.75,
  }));
  const exoticWeedArticle: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/resources/what-is-exotic-weed`,
      lastModified: "2026-10-28",
      changeFrequency: "weekly",
      priority: 0.65,
    },
  ];
  const bubblerPipeArticle: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/resources/what-is-a-bubbler-pipe`,
      lastModified: "2026-11-04",
      changeFrequency: "weekly",
      priority: 0.65,
    },
  ];
  const strainNamingArticle: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/resources/strain-vs-cultivar-vs-phenotype`,
      lastModified: "2026-11-11",
      changeFrequency: "weekly",
      priority: 0.65,
    },
  ];
  const winterStorageArticle: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/resources/cannabis-winter-storage`,
      lastModified: "2026-11-18",
      changeFrequency: "weekly",
      priority: 0.65,
    },
  ];
  const zaMeaningArticle: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/resources/what-does-za-mean`,
      lastModified: "2026-11-30",
      changeFrequency: "weekly",
      priority: 0.65,
    },
  ];
  const sherlockPipeArticle: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/resources/what-is-a-sherlock-pipe`,
      lastModified: "2026-12-08",
      changeFrequency: "weekly",
      priority: 0.65,
    },
  ];
  const originalPackageArticle: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/resources/should-you-keep-weed-in-the-original-package`,
      lastModified: "2026-12-15",
      changeFrequency: "weekly",
      priority: 0.65,
    },
  ];
  const cleanWeedJarArticle: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/resources/how-to-clean-a-weed-jar`,
      lastModified: "2026-12-22",
      changeFrequency: "weekly",
      priority: 0.65,
    },
  ];
  const freezeWeedArticle: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/resources/should-you-freeze-weed`,
      lastModified: "2026-12-29",
      changeFrequency: "weekly",
      priority: 0.65,
    },
  ];

  const guidePages: MetadataRoute.Sitemap = [...GUIDE_REGISTRY, ...DELIVERY_GUIDE_REGISTRY].map((guide) => ({
    url: `${BASE}/guides/${guide.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  const guideIndex: MetadataRoute.Sitemap = [
    { url: `${BASE}/guides`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
  ];

  let fleetArticlePages: MetadataRoute.Sitemap = [];
  try {
    const loaded = await loadFleetArticles();
    if (loaded.ok) {
      const codedSlugs = new Set(RESOURCE_PAGES.map((page) => page.slug));
      fleetArticlePages = loaded.articles.filter((article) => !codedSlugs.has(article.slug)).map((article) => ({
        url: `${BASE}/articles/${article.slug}`,
        lastModified: article.publishedAt,
        changeFrequency: "weekly" as const,
        priority: 0.6,
      }));
    }
  } catch {
    fleetArticlePages = [];
  }

  return withoutCigaretteUrls([...guideIndex, ...guidePages, ...staticPages, ...tierPages, ...itemPages, ...flowerPages, ...itemDetailPages, ...seoPages, ...resourcePages, ...exoticWeedArticle, ...bubblerPipeArticle, ...strainNamingArticle, ...winterStorageArticle, ...zaMeaningArticle, ...sherlockPipeArticle, ...originalPackageArticle, ...cleanWeedJarArticle, ...freezeWeedArticle, ...fleetArticlePages]);
}
