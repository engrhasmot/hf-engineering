import dbConnect from "@/lib/db";
import Blog from "@/models/blog.model";
import Project from "@/models/project.model";
import { getSiteUrl } from "@/lib/constants";
import { DEFAULT_BLOG_POSTS } from "@/lib/default-blogs";

const BASE_URL = getSiteUrl();

// The sitemap lists every published DB blog post and project, so it
// must never be served from a stale route cache after publishing.
export const dynamic = "force-dynamic";
export const revalidate = 0;

// Fixed lastmod for static pages: claiming "changed today" on every
// request teaches crawlers to ignore lastmod. Bump this date when the
// static pages actually change. DB pages use their real updatedAt.
const STATIC_LASTMOD = new Date("2026-12-29T00:00:00.000Z");

// Service landing pages (English at /services/<slug>, Bangla at
// /bn/<slug> — matches src/lib/seo-landings.ts route structure).
const SERVICE_SLUGS = [
  "house-plan-design",
  "complete-building-design",
  "3d-design",
  "structural-design",
  "boq-estimation",
  "soil-test-survey",
  "plan-preparation-submission-support",
  "site-supervision",
  // Next SEO batch: topic landings, English at /services/<slug> and
  // Bangla at /bn/<slug> (same route structure as above).
  "3-katha-house-design",
  "small-plot-house-design",
  "village-house-design",
  "2-storey-house-cost",
  "3-storey-house-cost",
  "mosque-design",
  "nrb-house-design",
  "duplex-house-design",
];

// Standalone calculator tools (English routes).
const CALCULATOR_PATHS = ["/far-calculator", "/rod-cement-calculator"];

function xmlEscape(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function toDate(value: unknown): Date {
  const date = value instanceof Date ? value : value ? new Date(value as string) : STATIC_LASTMOD;
  return Number.isNaN(date.getTime()) ? STATIC_LASTMOD : date;
}

interface SitemapPage {
  loc: string;
  lastmod: Date;
  changefreq: string;
  priority: string;
}

export async function GET() {
  const staticPages: SitemapPage[] = [
    { loc: BASE_URL, lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "1.0" },
    { loc: `${BASE_URL}/about`, lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.8" },
    { loc: `${BASE_URL}/services`, lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.9" },
    { loc: `${BASE_URL}/cost-estimator`, lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
    ...CALCULATOR_PATHS.map((path) => ({
      loc: `${BASE_URL}${path}`,
      lastmod: STATIC_LASTMOD,
      changefreq: "monthly",
      priority: "0.7",
    })),
    { loc: `${BASE_URL}/track-plan`, lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.6" },
    { loc: `${BASE_URL}/book-appointment`, lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.6" },
    { loc: `${BASE_URL}/contact`, lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
    { loc: `${BASE_URL}/blog`, lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.8" },
    { loc: `${BASE_URL}/faq`, lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.6" },
    { loc: `${BASE_URL}/team`, lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
    { loc: `${BASE_URL}/portfolio`, lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.8" },
    { loc: `${BASE_URL}/approval-guide`, lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.7" },
    { loc: `${BASE_URL}/notices`, lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.5" },
    { loc: `${BASE_URL}/sketch-upload`, lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.6" },
    { loc: `${BASE_URL}/privacy`, lastmod: STATIC_LASTMOD, changefreq: "yearly", priority: "0.3" },
    { loc: `${BASE_URL}/terms`, lastmod: STATIC_LASTMOD, changefreq: "yearly", priority: "0.3" },
    { loc: `${BASE_URL}/card`, lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.5" },
    { loc: `${BASE_URL}/work-order`, lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.5" },
    { loc: `${BASE_URL}/verify`, lastmod: STATIC_LASTMOD, changefreq: "monthly", priority: "0.6" },
    ...SERVICE_SLUGS.map((slug) => ({
      loc: `${BASE_URL}/services/${slug}`,
      lastmod: STATIC_LASTMOD,
      changefreq: "monthly",
      priority: "0.8",
    })),
    { loc: `${BASE_URL}/bn`, lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.9" },
    ...SERVICE_SLUGS.map((slug) => ({
      loc: `${BASE_URL}/bn/${slug}`,
      lastmod: STATIC_LASTMOD,
      changefreq: "monthly",
      priority: "0.7",
    })),
  ];

  const pages: SitemapPage[] = [...staticPages];
  const seenBlogSlugs = new Set<string>();

  try {
    await dbConnect();
    const [blogs, projects] = await Promise.all([
      // No limit/pagination: every published post belongs in the
      // sitemap. Drafts are excluded by the status filter.
      Blog.find({ status: "published" }).select("slug updatedAt").sort({ updatedAt: -1 }).lean(),
      Project.find({ status: "published" }).select("slug updatedAt").sort({ updatedAt: -1 }).lean(),
    ]);

    for (const b of blogs as any[]) {
      if (!b.slug || !/^[a-z0-9][a-z0-9-]*$/i.test(b.slug) || seenBlogSlugs.has(b.slug)) continue;
      seenBlogSlugs.add(b.slug);
      pages.push({
        loc: `${BASE_URL}/blog/${b.slug}`,
        lastmod: toDate(b.updatedAt),
        changefreq: "monthly",
        priority: "0.6",
      });
    }

    const seenProjectSlugs = new Set<string>();
    for (const project of projects as any[]) {
      if (
        !project.slug ||
        !/^[a-z0-9][a-z0-9-]*$/i.test(project.slug) ||
        seenProjectSlugs.has(project.slug)
      ) {
        continue;
      }
      seenProjectSlugs.add(project.slug);
      pages.push({
        loc: `${BASE_URL}/portfolio/${project.slug}`,
        lastmod: toDate(project.updatedAt),
        changefreq: "monthly",
        priority: "0.6",
      });
    }
  } catch {
    // DB unavailable: static pages plus the default blog posts below
    // still go out.
  }

  // Default blog posts are always listed, even when the DB lookup failed.
  for (const b of DEFAULT_BLOG_POSTS) {
    if (seenBlogSlugs.has(b.slug)) continue;
    seenBlogSlugs.add(b.slug);
    pages.push({
      loc: `${BASE_URL}/blog/${b.slug}`,
      lastmod: STATIC_LASTMOD,
      changefreq: "monthly",
      priority: "0.6",
    });
  }

  // Dedupe by URL, keeping the first (highest-priority) entry.
  const seenLocs = new Set<string>();
  const uniquePages = pages.filter((p) => {
    if (seenLocs.has(p.loc)) return false;
    seenLocs.add(p.loc);
    return true;
  });

  const urlset = uniquePages
    .map(
      (p) => `  <url>
    <loc>${xmlEscape(p.loc)}</loc>
    <lastmod>${p.lastmod.toISOString()}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlset}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      // Short CDN cache only, so a newly published blog/project
      // appears in the sitemap within minutes, not after an hour.
      "Cache-Control": "public, max-age=0, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
