import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";
import { getSitemapEntries } from "@/lib/sitemap-pages";
import SitemapClient, { type SitemapItem } from "./SitemapClient";

export const metadata: Metadata = generateSEOMeta({
  title: "Sitemap — All Pages",
  description:
    "Every page of HF Design & Engineering Solutions in one place: services, Bangla pages, blog guides, projects and calculators for clients across Bangladesh and expatriate Bangladeshis.",
  path: "/sitemap",
});

// Same dynamic source as /sitemap.xml (DB blog/project titles), so
// this human page never goes stale after publishing.
export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function SitemapPage() {
  const entries = await getSitemapEntries();
  const items: SitemapItem[] = entries.map((e) => ({
    path: e.path,
    titleEn: e.titleEn,
    titleBn: e.titleBn,
    group: e.group,
  }));

  return <SitemapClient items={items} />;
}
