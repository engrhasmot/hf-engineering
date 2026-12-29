import { getSiteUrl } from "@/lib/constants";
import { getSitemapEntries } from "@/lib/sitemap-pages";

const BASE_URL = getSiteUrl();

// The sitemap lists every published DB blog post and project, so it
// must never be served from a stale route cache after publishing.
export const dynamic = "force-dynamic";
export const revalidate = 0;

function xmlEscape(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * sitemap.xml is for Google/Search Console — plain standard XML.
 * No XSLT stylesheet reference: Chrome dropped XSLT support and
 * showed a warning + raw XML to humans. Humans get the beautiful
 * grouped page at /sitemap instead (same data source).
 */
export async function GET() {
  const entries = await getSitemapEntries();

  const urlset = entries
    .map((e) => {
      const loc = e.path === "/" ? BASE_URL : `${BASE_URL}${e.path}`;
      return `  <url>
    <loc>${xmlEscape(loc)}</loc>
    <lastmod>${e.lastmod.toISOString()}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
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
