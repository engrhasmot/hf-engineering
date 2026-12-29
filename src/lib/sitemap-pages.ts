import dbConnect from "@/lib/db";
import Blog from "@/models/blog.model";
import Project from "@/models/project.model";
import { DEFAULT_BLOG_POSTS } from "@/lib/default-blogs";
import { SEO_LANDINGS } from "@/lib/seo-landings";

/**
 * Single source of truth for both sitemaps:
 * - /sitemap.xml  (for Google — plain XML, no XSLT styling)
 * - /sitemap      (beautiful human page, grouped + searchable)
 * Both read the same entries, so the human page can never go stale
 * against the XML one. DB blog/project titles come from the DB.
 */

export type SitemapGroup =
  | "main"
  | "services"
  | "bangla"
  | "blog"
  | "projects"
  | "tools";

export interface SitemapEntry {
  /** Site-relative path, e.g. "/about". Home is "/". */
  path: string;
  titleEn: string;
  titleBn: string;
  group: SitemapGroup;
  lastmod: Date;
  changefreq: string;
  priority: string;
}

// Fixed lastmod for static pages: claiming "changed today" on every
// request teaches crawlers to ignore lastmod. Bump this date when the
// static pages actually change. DB pages use their real updatedAt.
export const SITEMAP_STATIC_LASTMOD = new Date("2026-12-29T00:00:00.000Z");

function toDate(value: unknown): Date {
  const date =
    value instanceof Date
      ? value
      : value
        ? new Date(value as string)
        : SITEMAP_STATIC_LASTMOD;
  return Number.isNaN(date.getTime()) ? SITEMAP_STATIC_LASTMOD : date;
}

type StaticDef = [
  path: string,
  titleEn: string,
  titleBn: string,
  group: SitemapGroup,
  changefreq: string,
  priority: string,
];

const STATIC_PAGES: StaticDef[] = [
  ["/", "Home", "হোম", "main", "weekly", "1.0"],
  ["/about", "About Us", "আমাদের সম্পর্কে", "main", "monthly", "0.8"],
  ["/services", "All Services", "সব সেবা", "main", "monthly", "0.9"],
  ["/cost-estimator", "Cost Estimator", "খরচ ক্যালকুলেটর", "tools", "monthly", "0.7"],
  ["/far-calculator", "FAR Calculator", "FAR ক্যালকুলেটর", "tools", "monthly", "0.7"],
  ["/rod-cement-calculator", "Rod & Cement Calculator", "রড ও সিমেন্ট ক্যালকুলেটর", "tools", "monthly", "0.7"],
  ["/track-plan", "Track Your Plan", "প্ল্যান ট্র্যাক করুন", "main", "weekly", "0.6"],
  ["/book-appointment", "Book Appointment", "অ্যাপয়েন্টমেন্ট বুক করুন", "main", "monthly", "0.6"],
  ["/contact", "Contact", "যোগাযোগ", "main", "monthly", "0.7"],
  ["/blog", "Blog", "ব্লগ", "main", "weekly", "0.8"],
  ["/faq", "FAQ", "সাধারণ জিজ্ঞাসা", "main", "monthly", "0.6"],
  ["/team", "Our Team", "আমাদের টিম", "main", "monthly", "0.7"],
  ["/portfolio", "Portfolio", "পোর্টফোলিও", "main", "weekly", "0.8"],
  ["/approval-guide", "Approval Guide", "অনুমোদন গাইড", "main", "monthly", "0.7"],
  ["/notices", "Notices", "নোটিশ", "main", "weekly", "0.5"],
  ["/sketch-upload", "Send Sketch", "স্কেচ পাঠান", "main", "monthly", "0.6"],
  ["/privacy", "Privacy Policy", "গোপনীয়তা নীতি", "main", "yearly", "0.3"],
  ["/terms", "Terms of Service", "সেবার শর্তাবলী", "main", "yearly", "0.3"],
  ["/card", "Digital Card", "ডিজিটাল কার্ড", "main", "monthly", "0.5"],
  ["/work-order", "Work Order", "ওয়ার্ক অর্ডার", "main", "monthly", "0.5"],
  ["/verify", "Verify Document", "ডকুমেন্ট যাচাই", "main", "monthly", "0.6"],
  ["/sitemap", "Sitemap", "সাইটম্যাপ", "main", "monthly", "0.5"],
];

const SLUG_OK = /^[a-z0-9][a-z0-9-]*$/i;

export async function getSitemapEntries(): Promise<SitemapEntry[]> {
  const entries: SitemapEntry[] = STATIC_PAGES.map(
    ([path, titleEn, titleBn, group, changefreq, priority]) => ({
      path,
      titleEn,
      titleBn,
      group,
      lastmod: SITEMAP_STATIC_LASTMOD,
      changefreq,
      priority,
    })
  );

  // Service landings: English at /services/<slug>, Bangla at /bn/<slug>.
  for (const landing of SEO_LANDINGS) {
    entries.push({
      path: `/services/${landing.slug}`,
      titleEn: landing.en.h1,
      titleBn: landing.bn.h1,
      group: "services",
      lastmod: SITEMAP_STATIC_LASTMOD,
      changefreq: "monthly",
      priority: "0.8",
    });
  }
  entries.push({
    path: "/bn",
    titleEn: "Bangla Home",
    titleBn: "বাংলা হোম",
    group: "bangla",
    lastmod: SITEMAP_STATIC_LASTMOD,
    changefreq: "weekly",
    priority: "0.9",
  });
  for (const landing of SEO_LANDINGS) {
    entries.push({
      path: `/bn/${landing.slug}`,
      titleEn: landing.en.h1,
      titleBn: landing.bn.h1,
      group: "bangla",
      lastmod: SITEMAP_STATIC_LASTMOD,
      changefreq: "monthly",
      priority: "0.7",
    });
  }

  const seenBlogSlugs = new Set<string>();
  try {
    await dbConnect();
    const [blogs, projects] = await Promise.all([
      // No limit/pagination: every published post belongs in the
      // sitemap. Drafts are excluded by the status filter.
      Blog.find({ status: "published" })
        .select("slug title updatedAt")
        .sort({ updatedAt: -1 })
        .lean(),
      Project.find({ status: "published" })
        .select("slug title updatedAt")
        .sort({ updatedAt: -1 })
        .lean(),
    ]);

    for (const b of blogs as any[]) {
      if (!b.slug || !SLUG_OK.test(b.slug) || seenBlogSlugs.has(b.slug)) continue;
      seenBlogSlugs.add(b.slug);
      const title = (b.title || b.slug) as string;
      entries.push({
        path: `/blog/${b.slug}`,
        titleEn: title,
        titleBn: title,
        group: "blog",
        lastmod: toDate(b.updatedAt),
        changefreq: "monthly",
        priority: "0.6",
      });
    }

    const seenProjectSlugs = new Set<string>();
    for (const project of projects as any[]) {
      if (
        !project.slug ||
        !SLUG_OK.test(project.slug) ||
        seenProjectSlugs.has(project.slug)
      ) {
        continue;
      }
      seenProjectSlugs.add(project.slug);
      const title = (project.title || project.slug) as string;
      entries.push({
        path: `/portfolio/${project.slug}`,
        titleEn: title,
        titleBn: title,
        group: "projects",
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
    entries.push({
      path: `/blog/${b.slug}`,
      titleEn: b.title,
      titleBn: b.title,
      group: "blog",
      lastmod: SITEMAP_STATIC_LASTMOD,
      changefreq: "monthly",
      priority: "0.6",
    });
  }

  // Dedupe by path, keeping the first (highest-priority) entry.
  const seenPaths = new Set<string>();
  return entries.filter((e) => {
    if (seenPaths.has(e.path)) return false;
    seenPaths.add(e.path);
    return true;
  });
}
