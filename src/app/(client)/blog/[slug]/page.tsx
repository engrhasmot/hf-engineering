import { cache } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Calendar,
  CalendarDays,
  ChevronRight,
  Clock,
  FileCheck,
  FolderOpen,
  Home,
  Phone,
  RefreshCw,
  Ruler,
  Tag,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import { generateSEOMeta } from "@/lib/seo";
import { DEFAULT_BLOG_POSTS, type BlogPost } from "@/lib/default-blogs";
import { renderBlogContent } from "@/lib/blog-content";
import { SITE_CONFIG, getSiteUrl } from "@/lib/constants";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";
import dbConnect from "@/lib/db";
import Blog from "@/models/blog.model";
import BlogShareButtons from "./BlogShareButtons";

// Article content comes from the database (with built-in guides as a
// fallback), so render per request instead of baking a build-time copy.
export const dynamic = "force-dynamic";

type ArticlePost = BlogPost & { updatedAt?: string };

interface ArticleResult {
  post: ArticlePost;
  related: ArticlePost[];
}

function toIsoDate(value: unknown): string {
  if (!value) return "";
  const date = value instanceof Date ? value : new Date(value as string);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString();
}

/** Normalise a lean Mongoose document (or a default guide) for rendering. */
function normalizePost(raw: any): ArticlePost {
  return {
    _id: String(raw?._id ?? raw?.slug ?? ""),
    title: raw?.title ?? "",
    slug: raw?.slug ?? "",
    content: raw?.content ?? "",
    excerpt: raw?.excerpt ?? "",
    author: raw?.author || "HF Design & Engineering Solutions",
    coverImage: raw?.coverImage?.url
      ? { url: raw.coverImage.url, publicId: raw.coverImage.publicId ?? "" }
      : undefined,
    tags: Array.isArray(raw?.tags) ? raw.tags.filter(Boolean) : [],
    category: raw?.category || "Engineering Guide",
    publishedAt: toIsoDate(raw?.publishedAt) || toIsoDate(raw?.createdAt),
    updatedAt: toIsoDate(raw?.updatedAt) || undefined,
    status: raw?.status ?? "published",
    readingTime: raw?.readingTime,
  };
}

/**
 * Server-side article lookup, shared by generateMetadata and the page
 * (React cache dedupes it within one request).
 *
 * - Published DB post wins; built-in guides keep their existing URLs
 *   when no DB post has that slug.
 * - Unknown slug returns null so the page can answer a real 404.
 * - A database failure still serves a built-in guide when one exists;
 *   otherwise it throws (500) rather than pretending the article does
 *   not exist or soft-404ing placeholder content.
 */
const getArticle = cache(async (slug: string): Promise<ArticleResult | null> => {
  const guide = DEFAULT_BLOG_POSTS.find((b) => b.slug === slug);

  let dbPost: any = null;
  let dbAvailable = false;
  try {
    await dbConnect();
    dbPost = await Blog.findOne({ slug, status: "published" }).lean();
    dbAvailable = true;
  } catch (error) {
    if (!guide) throw error;
  }

  const post = dbPost ? normalizePost(dbPost) : guide ? normalizePost(guide) : null;
  if (!post) return null;

  // Related: same-category published posts first, then latest published,
  // then built-in guides (same category first) to fill up to three.
  let related: ArticlePost[] = [];
  if (dbAvailable) {
    try {
      const fields = "title slug excerpt author coverImage tags category publishedAt createdAt updatedAt";
      const [sameCategory, latest] = await Promise.all([
        Blog.find({ status: "published", slug: { $ne: slug }, category: post.category })
          .sort({ publishedAt: -1, createdAt: -1 })
          .limit(6)
          .select(fields)
          .lean(),
        Blog.find({ status: "published", slug: { $ne: slug } })
          .sort({ publishedAt: -1, createdAt: -1 })
          .limit(6)
          .select(fields)
          .lean(),
      ]);
      related = [...sameCategory, ...latest].map(normalizePost);
    } catch {
      // A related-posts failure must not take the article itself down.
      related = [];
    }
  }

  const seen = new Set<string>([post.slug]);
  const guideFill = [
    ...DEFAULT_BLOG_POSTS.filter((b) => b.category === post.category),
    ...DEFAULT_BLOG_POSTS.filter((b) => b.category !== post.category),
  ].map(normalizePost);

  related = [...related, ...guideFill]
    .filter((b) => b.slug && b.slug !== "-" && !seen.has(b.slug) && seen.add(b.slug))
    .slice(0, 3);

  return { post, related };
});

function plainText(value: string): string {
  return (value || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function readingTimeOf(blog: ArticlePost): string {
  if (blog.readingTime) return blog.readingTime;
  const words = plainText(blog.content).split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

function articleUrl(slug: string): string {
  return `${getSiteUrl()}/blog/${slug}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const result = await getArticle(slug);

  if (!result) {
    // The page itself answers 404 via notFound(); keep the metadata
    // honest and out of the index for unknown slugs.
    return generateSEOMeta({
      title: "Article not found",
      description: "This article could not be found on HF Design & Engineering Solutions.",
      path: `/blog/${slug}`,
      noIndex: true,
    });
  }

  const { post } = result;
  const description =
    plainText(post.excerpt).slice(0, 160) ||
    "Construction and building design guides for Bangladesh from HF Design & Engineering Solutions.";

  // Canonical, default OG image fallback, robots and the article OG
  // fields come from the shared SEO helper; only tags/section (which
  // the helper does not take yet) are layered on locally.
  const base = generateSEOMeta({
    title: post.title,
    description,
    path: `/blog/${post.slug}`,
    ogImage: post.coverImage?.url,
    keywords: [...post.tags, post.category, "Bangladesh", "building design"],
    ogType: "article",
    publishedTime: post.publishedAt || undefined,
    modifiedTime: post.updatedAt || post.publishedAt || undefined,
    author: post.author,
  });

  return {
    ...base,
    openGraph: {
      ...(base.openGraph ?? {}),
      type: "article",
      tags: post.tags,
      section: post.category,
    },
  };
}

function BlueprintCover() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-primary"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.14) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }}
    >
      <div className="absolute inset-0 grid place-items-center">
        <span className="grid h-12 w-12 place-items-center rounded-2xl border border-accent/50 bg-accent/15 text-accent">
          <BookOpen className="h-6 w-6" />
        </span>
      </div>
    </div>
  );
}

const EXPLORE_LINKS = [
  {
    href: "/services",
    icon: Ruler,
    title: "Our Services",
    text: "Building design, structural drawing, BOQ and plan submission support anywhere in Bangladesh.",
  },
  {
    href: "/portfolio",
    icon: FolderOpen,
    title: "Portfolio",
    text: "See design projects we have worked on for clients at home and abroad.",
  },
  {
    href: "/cost-estimator",
    icon: Calculator,
    title: "Cost Estimator",
    text: "Get an initial idea of construction cost before you start building.",
  },
  {
    href: "/approval-guide",
    icon: FileCheck,
    title: "Approval Guide",
    text: "Documents and steps for building plan approval in Bangladesh.",
  },
] as const;

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await getArticle(slug);
  if (!result) notFound();

  const { post: blog, related } = result;
  const url = articleUrl(blog.slug);
  const siteUrl = getSiteUrl();
  const description = plainText(blog.excerpt).slice(0, 160);
  const showUpdated =
    blog.updatedAt &&
    blog.publishedAt &&
    blog.updatedAt.slice(0, 10) !== blog.publishedAt.slice(0, 10);
  const inLanguage = /[\u0980-\u09FF]/.test(`${blog.title} ${blog.content}`)
    ? "bn"
    : "en";

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: description || undefined,
    image: blog.coverImage?.url
      ? [new URL(blog.coverImage.url, siteUrl).toString()]
      : undefined,
    datePublished: blog.publishedAt || undefined,
    dateModified: blog.updatedAt || blog.publishedAt || undefined,
    author: { "@type": "Person", name: blog.author },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: siteUrl,
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    articleSection: blog.category,
    keywords: blog.tags.length ? blog.tags.join(", ") : undefined,
    inLanguage,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
      { "@type": "ListItem", position: 3, name: blog.title, item: url },
    ],
  };

  const jsonLd = (data: unknown) =>
    JSON.stringify(data).replace(/</g, "\\u003c");

  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
    `Hello HF Engineering, I read your article "${blog.title}" and would like a free consultation about my building plan in Bangladesh.`
  )}`;

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(blogPostingJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd) }}
      />

      <article className="mx-auto max-w-4xl px-4 pb-14 pt-28 sm:px-6 md:pt-32">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-muted-foreground sm:text-sm">
            <li>
              <Link
                href="/"
                className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1.5 transition-colors hover:text-primary"
              >
                <Home className="h-3.5 w-3.5" /> Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li>
              <Link
                href="/blog"
                className="inline-flex items-center rounded-full border border-border bg-card px-3 py-1.5 transition-colors hover:text-primary"
              >
                Blog
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li
              aria-current="page"
              className="max-w-[14rem] truncate px-1 text-foreground sm:max-w-xs"
            >
              {blog.title}
            </li>
          </ol>
        </nav>

        <div className="mb-4 flex flex-wrap items-center gap-2">
          <Badge className="bg-primary text-xs font-semibold text-primary-foreground">
            {blog.category}
          </Badge>
          {blog.tags?.map((tag) => (
            <Badge key={tag} variant="outline" className="flex items-center gap-1 text-xs">
              <Tag className="h-3 w-3 text-accent" />
              {tag}
            </Badge>
          ))}
        </div>

        <h1 className="mb-5 font-heading text-3xl font-black leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl">
          {blog.title}
        </h1>

        {/* Byline + share */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-y border-border py-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground sm:text-sm">
            <span className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-accent/20 text-xs font-bold text-accent">
                HF
              </span>
              <span>
                <span className="block font-bold text-foreground">{blog.author}</span>
                <span className="text-[11px]">HF Design &amp; Engineering Solutions</span>
              </span>
            </span>
            {blog.publishedAt && (
              <span className="flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4 text-accent" />
                <time dateTime={blog.publishedAt}>{formatDate(blog.publishedAt)}</time>
              </span>
            )}
            {showUpdated && (
              <span className="flex items-center gap-1.5">
                <RefreshCw className="h-3.5 w-3.5 text-accent" />
                Updated{" "}
                <time dateTime={blog.updatedAt}>{formatDate(blog.updatedAt!)}</time>
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-accent" />
              {readingTimeOf(blog)}
            </span>
          </div>

          <BlogShareButtons title={blog.title} url={url} />
        </div>

        {/* Cover */}
        <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-3xl bg-primary">
          {blog.coverImage?.url ? (
            <Image
              src={blog.coverImage.url}
              alt={blog.title}
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
          ) : (
            <BlueprintCover />
          )}
        </div>

        {blog.excerpt && (
          <div className="mb-8 rounded-2xl border-l-4 border-accent bg-accent/10 p-5 text-base font-medium leading-relaxed text-foreground/90 sm:text-lg">
            {blog.excerpt}
          </div>
        )}

        <div
          className="prose prose-base max-w-none leading-relaxed text-foreground/85 sm:prose-lg [&>h2]:mb-3 [&>h2]:mt-8 [&>h2]:font-heading [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:text-foreground [&>h3]:mb-2 [&>h3]:mt-6 [&>h3]:font-heading [&>h3]:text-xl [&>h3]:font-bold [&>h3]:text-foreground [&>p]:mb-4 [&>p]:leading-relaxed [&_a]:font-semibold [&_a]:text-primary [&_img]:rounded-2xl"
          dangerouslySetInnerHTML={{ __html: renderBlogContent(blog.content) }}
        />

        {/* Consultation box — Bangladesh-wide and for expatriates */}
        <div className="mt-12 overflow-hidden rounded-3xl bg-primary text-primary-foreground">
          <div className="flex flex-col items-center justify-between gap-6 p-6 sm:p-8 md:flex-row">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-accent">
                Free Consultation
              </span>
              <h2 className="font-heading text-xl font-bold">
                Do you have a question about this topic?
              </h2>
              <p className="max-w-md text-xs text-primary-foreground/80 sm:text-sm">
                Building anywhere in Bangladesh — or planning your home from
                abroad? Talk to us directly about your land and building
                plans. প্রবাসীদের জন্য WhatsApp-এ ফ্রি পরামর্শ — the first
                consultation is completely free, with no obligation. Service
                fee: contractual, agreed before work starts.
              </p>
            </div>
            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button className="w-full gap-2 rounded-xl bg-emerald-600 font-bold text-white hover:bg-emerald-700">
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp {SITE_CONFIG.phoneSecondary}</span>
                </Button>
              </a>
              <a href="tel:+8801631186218" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  className="w-full gap-2 rounded-xl border-white/40 bg-transparent font-bold text-primary-foreground hover:bg-white/10 hover:text-primary-foreground"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call {SITE_CONFIG.phone}</span>
                </Button>
              </a>
              <Link href="/book-appointment" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  className="w-full gap-2 rounded-xl border-white/40 bg-transparent font-bold text-primary-foreground hover:bg-white/10 hover:text-primary-foreground"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Book free consultation</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Internal links */}
        <div className="mt-12">
          <h2 className="mb-2 font-heading text-2xl font-bold text-foreground">
            Planning a building in Bangladesh?
          </h2>
          <p className="mb-6 max-w-2xl text-sm text-muted-foreground">
            Wherever your plot is in Bangladesh — and wherever you are
            reading this from — these pages help you plan the next step.
            প্রবাসী বাংলাদেশিরাও WhatsApp-এ পরামর্শ নিতে পারেন।
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {EXPLORE_LINKS.map(({ href, icon: Icon, title, text }) => (
              <Link
                key={href}
                href={href}
                className="group flex items-start gap-3 rounded-2xl border border-border bg-card p-4 transition-all hover:border-accent/50 hover:shadow-md"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="mb-1 flex items-center gap-1 text-sm font-bold text-foreground transition-colors group-hover:text-primary">
                    {title}
                    <ArrowRight className="h-3.5 w-3.5 text-accent transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="block text-xs leading-relaxed text-muted-foreground">
                    {text}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Related articles */}
        {related.length > 0 && (
          <div className="mt-14 border-t border-border pt-10">
            <h2 className="mb-6 font-heading text-2xl font-bold text-foreground">
              Related articles
            </h2>
            <div className="grid gap-5 sm:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item._id || item.slug}
                  href={`/blog/${item.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-accent/50 hover:shadow-md"
                >
                  <span className="relative block aspect-[16/10] overflow-hidden bg-primary">
                    {item.coverImage?.url ? (
                      <Image
                        src={item.coverImage.url}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <BlueprintCover />
                    )}
                  </span>
                  <span className="flex flex-1 flex-col p-4">
                    <Badge variant="secondary" className="mb-2 w-fit text-[10px]">
                      {item.category}
                    </Badge>
                    <span className="mb-2 line-clamp-2 text-sm font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
                      {item.title}
                    </span>
                    <span className="line-clamp-2 text-xs text-muted-foreground">
                      {item.excerpt}
                    </span>
                    {item.publishedAt && (
                      <span className="mt-2 text-[11px] text-muted-foreground">
                        <time dateTime={item.publishedAt}>
                          {formatDate(item.publishedAt)}
                        </time>
                      </span>
                    )}
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-accent">
                      Read article
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
