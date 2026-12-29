"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Clock,
  RefreshCw,
  Search,
  Tag,
  User,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatDate } from "@/lib/utils";
import SEOHead from "@/components/shared/SEOHead";
import { DEFAULT_BLOG_POSTS, BlogPost } from "@/lib/default-blogs";
import { useLanguage } from "@/context/LanguageContext";
import { bengaliNumber } from "@/lib/constants";
import InternalLinkSection from "@/components/seo/InternalLinks";
import { BLOG_LINKS } from "@/lib/internal-links";

/**
 * Blog list — premium compact redesign.
 *
 * "Latest Posts" is dynamic: published database posts only, newest first
 * (the API already sorts by publishedAt desc). The built-in engineering
 * guides are preserved in their own clearly-labelled section below and are
 * never merged into Latest Posts, so a newly published article always
 * appears first.
 */

function readingTimeOf(blog: BlogPost, locale: "en" | "bn"): string {
  if (blog.readingTime) return blog.readingTime;
  const words = (blog.content || "")
    .replace(/<[^>]*>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  const mins = Math.max(1, Math.round(words / 200));
  return locale === "bn" ? `${bengaliNumber(mins)} মিনিটে পড়ুন` : `${mins} min read`;
}

function localizedDate(value: string, locale: "en" | "bn"): string {
  if (locale !== "bn") return formatDate(value);
  const d = new Date(value);
  return Number.isNaN(d.getTime())
    ? formatDate(value)
    : new Intl.DateTimeFormat("bn-BD", { year: "numeric", month: "long", day: "numeric" }).format(d);
}

function BlueprintCover({ title }: { title: string }) {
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
        <span className="grid h-14 w-14 place-items-center rounded-2xl border border-accent/50 bg-accent/15 text-accent">
          <BookOpen className="h-7 w-7" />
        </span>
      </div>
      <span className="sr-only">{title}</span>
    </div>
  );
}

function PostCard({ blog, featured = false }: { blog: BlogPost; featured?: boolean }) {
  const { locale, tr } = useLanguage();
  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-xs transition-all duration-300 hover:border-accent/50 hover:shadow-xl ${
        featured ? "sm:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-2" : ""
      }`}
    >
      <Link
        href={`/blog/${blog.slug}`}
        className={`relative block overflow-hidden bg-muted ${
          featured ? "aspect-[16/10] lg:aspect-auto lg:min-h-[320px]" : "aspect-[16/10]"
        }`}
      >
        {blog.coverImage?.url ? (
          <Image
            src={blog.coverImage.url}
            alt={blog.title}
            fill
            sizes={featured ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <BlueprintCover title={blog.title} />
        )}
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <Badge className="border-none bg-primary/90 text-[11px] font-semibold text-primary-foreground backdrop-blur-sm">
            {blog.category}
          </Badge>
          {featured && (
            <Badge className="border-none bg-accent text-[11px] font-extrabold text-accent-foreground">
              {tr("Latest", "সর্বশেষ")}
            </Badge>
          )}
        </div>
        <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-sm">
          <Clock className="h-3 w-3 text-accent" />
          <span>{readingTimeOf(blog, locale)}</span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between">
        <div className={featured ? "p-6 sm:p-8" : "p-5"}>
          <div className="mb-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <User className="h-3.5 w-3.5 text-accent" />
              {blog.author}
            </span>
            <span className="flex items-center gap-1">
              <CalendarDays className="h-3.5 w-3.5" />
              {localizedDate(blog.publishedAt, locale)}
            </span>
          </div>
          <Link href={`/blog/${blog.slug}`}>
            <h3
              className={`mb-2 font-heading font-bold leading-snug text-foreground transition-colors group-hover:text-primary ${
                featured ? "text-2xl sm:text-3xl line-clamp-3" : "text-lg line-clamp-2"
              }`}
            >
              {blog.title}
            </h3>
          </Link>
          <p
            className={`leading-relaxed text-muted-foreground ${
              featured ? "text-sm sm:text-base line-clamp-4" : "text-xs sm:text-sm line-clamp-3"
            }`}
          >
            {blog.excerpt}
          </p>
        </div>
        <div className="flex items-center justify-between border-t border-border/60 px-5 py-3.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-1 text-[11px] text-muted-foreground">
            <Tag className="h-3 w-3 shrink-0 text-accent" />
            <span className="truncate">{blog.tags?.[0] || tr("Engineering", "ইঞ্জিনিয়ারিং")}</span>
          </div>
          <Link
            href={`/blog/${blog.slug}`}
            className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-accent transition-colors hover:text-accent/80"
          >
            <span>{tr("Read article", "আর্টিকেলটি পড়ুন")}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}

function SkeletonGrid() {
  const { tr } = useLanguage();
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-label={tr("Loading articles", "আর্টিকেল লোড হচ্ছে")}>
      {[0, 1, 2].map((i) => (
        <div key={i} className="overflow-hidden rounded-3xl border border-border bg-card">
          <div className="aspect-[16/10] animate-pulse bg-muted" />
          <div className="space-y-3 p-5">
            <div className="h-3 w-1/3 animate-pulse rounded bg-muted" />
            <div className="h-5 w-full animate-pulse rounded bg-muted" />
            <div className="h-5 w-2/3 animate-pulse rounded bg-muted" />
            <div className="h-3 w-full animate-pulse rounded bg-muted" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function BlogPage() {
  const { locale, tr } = useLanguage();
  const [latest, setLatest] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const fetchBlogs = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("/api/blog?limit=100");
      if (!res.ok) throw new Error("Failed to load articles");
      const json = await res.json();
      const seen = new Set<string>();
      const published: BlogPost[] = (Array.isArray(json.blogs) ? json.blogs : [])
        .filter((b: BlogPost) => b.slug && b.slug !== "-" && b.status === "published")
        .filter((b: BlogPost) => {
          if (seen.has(b.slug)) return false;
          seen.add(b.slug);
          return true;
        })
        // Newest first — never let a guide or older post outrank a new article.
        .sort(
          (a: BlogPost, b: BlogPost) =>
            new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
        );
      setLatest(published);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs]);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    [...latest, ...DEFAULT_BLOG_POSTS].forEach((b) => {
      const cat = b.category?.trim();
      if (cat) counts.set(cat, (counts.get(cat) || 0) + 1);
    });
    return [
      { name: "All", count: latest.length + DEFAULT_BLOG_POSTS.length },
      ...Array.from(counts.entries()).map(([name, count]) => ({ name, count })),
    ];
  }, [latest]);

  const matches = useCallback(
    (b: BlogPost) => {
      const matchCat =
        activeCategory === "All" ||
        b.category?.toLowerCase() === activeCategory.toLowerCase();
      if (!matchCat) return false;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;
      return (
        b.title.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        (b.tags && b.tags.some((t) => t.toLowerCase().includes(q)))
      );
    },
    [activeCategory, searchQuery]
  );

  const filteredLatest = useMemo(() => latest.filter(matches), [latest, matches]);
  const filteredGuides = useMemo(() => DEFAULT_BLOG_POSTS.filter(matches), [matches]);
  const isFiltering = activeCategory !== "All" || searchQuery.trim() !== "";
  const nothingFound = !loading && filteredLatest.length === 0 && filteredGuides.length === 0;

  return (
    <div className="min-h-screen bg-background selection:bg-accent/20 selection:text-accent">
      <SEOHead
        title={tr("Engineering Blog & Construction Guides", "ইঞ্জিনিয়ারিং ব্লগ ও নির্মাণ নির্দেশিকা")}
        description={tr(
          "Reliable technical guides on house construction, soil tests, roof casting, BNBC code and plan approval.",
          "বাড়ি নির্মাণ, সয়েল টেস্ট, ছাদ ঢালাই, BNBC কোড ও প্ল্যান অনুমোদন সম্পর্কিত নির্ভরযোগ্য কারিগরি নির্দেশিকা।"
        )}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-primary/20 bg-primary text-primary-foreground">
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative z-10 mx-auto max-w-5xl px-4 pb-10 pt-28 text-center sm:px-6 md:pt-32 lg:px-8">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/20 px-4 py-1.5 text-xs font-semibold text-accent sm:text-sm">
            <BookOpen className="h-4 w-4" />
            {tr("HF Engineering Knowledge Hub", "এইচএফ ইঞ্জিনিয়ারিং নলেজ হাব")}
          </span>
          <h1 className="mb-3 font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
            {tr("Engineering ", "ইঞ্জিনিয়ারিং ")}<span className="text-accent">{tr("Blog & Guides", "ব্লগ ও গাইড")}</span>
          </h1>
          <p className="mx-auto mb-6 max-w-2xl text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
            {tr(
              "Practical guides on construction safety, structural design, soil tests and cost estimates — from 10+ years of practical work experience.",
              "নির্মাণ নিরাপত্তা, স্ট্রাকচারাল ডিজাইন, সয়েল টেস্ট ও খরচের হিসাব নিয়ে ব্যবহারিক নির্দেশিকা — ১০+ বছরের বাস্তব কাজের অভিজ্ঞতা থেকে।"
            )}
          </p>
          <div className="relative mx-auto max-w-xl">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder={tr("Search articles… (soil test, roof casting, cost)", "আর্টিকেল খুঁজুন… (সয়েল টেস্ট, ছাদ ঢালাই, খরচ)")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-12 rounded-2xl border-2 border-white/20 bg-background pl-12 pr-4 text-foreground shadow-xl focus:border-accent"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Category chips with real counts */}
        <div className="mb-8 flex flex-wrap items-center gap-2 border-b border-border pb-4">
          {categories.map(({ name, count }) => (
            <button
              key={name}
              onClick={() => setActiveCategory(name)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                activeCategory === name
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "border-border bg-card text-foreground hover:bg-muted"
              }`}
            >
              {name === "All" ? tr("All", "সব") : name}
              <span
                className={`ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                  activeCategory === name
                    ? "bg-accent text-accent-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {locale === "bn" ? bengaliNumber(count) : count}
              </span>
            </button>
          ))}
        </div>

        {/* Latest Posts — published database posts, newest first */}
        <div className="mb-5 flex items-end justify-between gap-3">
          <div>
            <h2 className="font-heading text-2xl font-extrabold text-foreground sm:text-3xl">
              {isFiltering ? tr("Search results", "খোঁজার ফলাফল") : tr("Latest Posts", "সর্বশেষ পোস্ট")}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {tr("Newly published articles appear here first.", "নতুন প্রকাশিত আর্টিকেল এখানে সবার আগে দেখা যাবে।")}
            </p>
          </div>
        </div>

        {loading ? (
          <SkeletonGrid />
        ) : error ? (
          <div className="rounded-3xl border border-border bg-card px-6 py-12 text-center">
            <BookOpen className="mx-auto mb-3 h-10 w-10 text-muted-foreground/50" />
            <h3 className="mb-1 font-heading text-lg font-bold text-foreground">
              {tr("Articles could not be loaded", "আর্টিকেল লোড করা যায়নি")}
            </h3>
            <p className="mx-auto mb-5 max-w-md text-sm text-muted-foreground">
              {tr(
                "Please check your connection and try again. The engineering guides below are still available.",
                "সংযোগ যাচাই করে আবার চেষ্টা করুন। নিচের ইঞ্জিনিয়ারিং গাইডগুলো এখনো পড়া যাবে।"
              )}
            </p>
            <Button onClick={fetchBlogs} className="rounded-xl font-bold">
              <RefreshCw className="mr-2 h-4 w-4" /> {tr("Try Again", "আবার চেষ্টা করুন")}
            </Button>
          </div>
        ) : filteredLatest.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredLatest.map((blog, idx) => (
              <PostCard key={blog._id || blog.slug} blog={blog} featured={idx === 0 && !isFiltering} />
            ))}
          </div>
        ) : !isFiltering ? (
          <div className="rounded-3xl border border-dashed border-border bg-card px-6 py-12 text-center">
            <BookOpen className="mx-auto mb-3 h-10 w-10 text-muted-foreground/50" />
            <h3 className="mb-1 font-heading text-lg font-bold text-foreground">
              {tr("No articles published yet", "এখনো কোনো আর্টিকেল প্রকাশিত হয়নি")}
            </h3>
            <p className="mx-auto max-w-md text-sm text-muted-foreground">
              {tr(
                "New articles will appear here as soon as they are published. Meanwhile, read our engineering guides below.",
                "নতুন আর্টিকেল প্রকাশিত হলেই এখানে দেখা যাবে। ততক্ষণে নিচের ইঞ্জিনিয়ারিং গাইডগুলো পড়ুন।"
              )}
            </p>
          </div>
        ) : null}

        {/* Engineering Guides — built-in guides, kept separate from Latest Posts */}
        {filteredGuides.length > 0 && (
          <>
            <div className="mb-5 mt-14">
              <h2 className="font-heading text-2xl font-extrabold text-foreground sm:text-3xl">
                {tr("Engineering Guides", "ইঞ্জিনিয়ারিং গাইড")}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {tr("Practical guides on safety, soil, casting, cost and plan approval.", "নিরাপত্তা, মাটি, ঢালাই, খরচ ও প্ল্যান অনুমোদন নিয়ে ব্যবহারিক নির্দেশিকা।")}
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredGuides.map((blog) => (
                <PostCard key={blog._id || blog.slug} blog={blog} />
              ))}
            </div>
          </>
        )}

        {nothingFound && !error && (
          <div className="rounded-3xl border border-border bg-card px-6 py-12 text-center">
            <Search className="mx-auto mb-3 h-10 w-10 text-muted-foreground/50" />
            <h3 className="mb-1 font-heading text-lg font-bold text-foreground">
              {tr("No articles found", "কোনো আর্টিকেল পাওয়া যায়নি")}
            </h3>
            <p className="mx-auto mb-5 max-w-md text-sm text-muted-foreground">
              {tr(
                `Nothing matches “${searchQuery.trim() || activeCategory}”. Try a different keyword or category.`,
                `“${searchQuery.trim() || activeCategory}”-এর সঙ্গে কিছু মেলেনি। অন্য শব্দ বা ক্যাটাগরি চেষ্টা করুন।`
              )}
            </p>
            <Button
              variant="outline"
              className="rounded-xl font-bold"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
            >
              {tr("Clear search", "খোঁজা মুছে ফেলুন")}
            </Button>
          </div>
        )}
      </section>
      <InternalLinkSection title="Related services & calculators" titleBn="সম্পর্কিত সেবা ও ক্যালকুলেটর" links={BLOG_LINKS} />
    </div>
  );
}
