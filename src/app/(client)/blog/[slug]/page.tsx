"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CalendarDays,
  Check,
  Clock,
  Copy,
  RefreshCw,
  Share2,
  Tag,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import { setClientMeta } from "@/lib/seo";
import { DEFAULT_BLOG_POSTS, BlogPost } from "@/lib/default-blogs";
import { renderBlogContent } from "@/lib/blog-content";
import { SITE_CONFIG } from "@/lib/constants";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";
import { bengaliNumber } from "@/lib/constants";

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

export default function BlogDetailPage() {
  const { locale, tr } = useLanguage();
  const params = useParams();
  const slug = params?.slug as string;
  const [blog, setBlog] = useState<BlogPost | null>(null);
  const [related, setRelated] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [copied, setCopied] = useState(false);

  const fetchBlog = useCallback(async () => {
    if (!slug) return;
    setLoading(true);
    setNotFound(false);
    setLoadError(false);

    const showPost = (post: BlogPost, relatedPosts: BlogPost[]) => {
      setBlog(post);
      setRelated(relatedPosts);
      setClientMeta({
        title: post.title,
        description: post.excerpt?.slice(0, 160),
        ogImage: post.coverImage?.url,
      });
    };

    try {
      const res = await fetch(`/api/blog/${encodeURIComponent(slug)}`);
      if (res.ok) {
        const json = await res.json();
        if (json.blog) {
          const post: BlogPost = json.blog;
          // Related: same-category published posts first, then latest published.
          let rel: BlogPost[] = [];
          try {
            const [sameCatRes, latestRes] = await Promise.all([
              fetch(`/api/blog?category=${encodeURIComponent(post.category || "")}&limit=6`),
              fetch("/api/blog?limit=6"),
            ]);
            const sameCat = sameCatRes.ok ? (await sameCatRes.json()).blogs || [] : [];
            const latest = latestRes.ok ? (await latestRes.json()).blogs || [] : [];
            const seen = new Set<string>([post.slug]);
            rel = [...sameCat, ...latest]
              .filter((b: BlogPost) => b.slug && b.slug !== "-" && !seen.has(b.slug) && seen.add(b.slug))
              .slice(0, 3);
          } catch {
            rel = [];
          }
          if (rel.length === 0) {
            rel = DEFAULT_BLOG_POSTS.filter((b) => b.slug !== slug).slice(0, 3);
          }
          showPost(post, rel);
          return;
        }
      }

      if (res.status === 404) {
        // Built-in engineering guides keep their existing URLs.
        const guide = DEFAULT_BLOG_POSTS.find((b) => b.slug === slug);
        if (guide) {
          showPost(guide, DEFAULT_BLOG_POSTS.filter((b) => b.slug !== slug).slice(0, 3));
          return;
        }
        setNotFound(true);
        return;
      }

      throw new Error("Failed to load article");
    } catch {
      const guide = DEFAULT_BLOG_POSTS.find((b) => b.slug === slug);
      if (guide) {
        showPost(guide, DEFAULT_BLOG_POSTS.filter((b) => b.slug !== slug).slice(0, 3));
      } else {
        setLoadError(true);
      }
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    fetchBlog();
  }, [fetchBlog]);

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 pb-16 pt-32 sm:px-6" aria-label={tr("Loading article", "আর্টিকেল লোড হচ্ছে")}>
        <div className="mb-8 h-8 w-44 animate-pulse rounded-full bg-muted" />
        <div className="mb-4 h-6 w-32 animate-pulse rounded bg-muted" />
        <div className="mb-3 h-10 w-full animate-pulse rounded bg-muted" />
        <div className="mb-8 h-10 w-2/3 animate-pulse rounded bg-muted" />
        <div className="mb-8 aspect-[16/9] animate-pulse rounded-3xl bg-muted" />
        <div className="space-y-3">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="h-4 w-full animate-pulse rounded bg-muted" />
          ))}
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
        <BookOpen className="mb-4 h-14 w-14 text-muted-foreground/40" />
        <h2 className="mb-2 font-heading text-2xl font-bold">{tr("Article could not be loaded", "আর্টিকেলটি লোড করা যায়নি")}</h2>
        <p className="mb-6 max-w-md text-sm text-muted-foreground">
          {tr("Please check your connection and try again.", "সংযোগ যাচাই করে আবার চেষ্টা করুন।")}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button onClick={fetchBlog} className="rounded-xl font-bold">
            <RefreshCw className="mr-2 h-4 w-4" /> {tr("Try Again", "আবার চেষ্টা করুন")}
          </Button>
          <Link href="/blog">
            <Button variant="outline" className="rounded-xl font-bold">
              <ArrowLeft className="mr-2 h-4 w-4" /> {tr("Back to Blog", "ব্লগে ফিরে যান")}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  if (notFound || !blog) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
        <BookOpen className="mb-4 h-14 w-14 text-muted-foreground/40" />
        <h2 className="mb-2 font-heading text-2xl font-bold">{tr("Article not found", "আর্টিকেলটি পাওয়া যায়নি")}</h2>
        <p className="mb-6 max-w-md text-sm text-muted-foreground">
          {tr(
            "The article you are looking for has been removed or its link has changed.",
            "আপনি যে আর্টিকেলটি খুঁজছেন তা মুছে ফেলা হয়েছে অথবা লিংকটি পরিবর্তিত হয়েছে।"
          )}
        </p>
        <Link href="/blog">
          <Button className="rounded-xl font-bold">
            <ArrowLeft className="mr-2 h-4 w-4" /> {tr("Back to Blog", "ব্লগে ফিরে যান")}
          </Button>
        </Link>
      </div>
    );
  }

  const pageUrl =
    typeof window !== "undefined"
      ? window.location.href
      : `${SITE_CONFIG.url}/blog/${blog.slug}`;
  const shareText = `${blog.title} — ${tr("HF Design & Engineering Solutions", "এইচএফ ডিজাইন অ্যান্ড ইঞ্জিনিয়ারিং সলিউশনস")}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <article className="mx-auto max-w-4xl px-4 pb-14 pt-28 sm:px-6 md:pt-32">
        <Link
          href="/blog"
          className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary sm:text-sm"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> {tr("All articles", "সব আর্টিকেল")}
        </Link>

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
                <span className="text-[11px]">{tr("HF Design & Engineering Solutions", "এইচএফ ডিজাইন অ্যান্ড ইঞ্জিনিয়ারিং সলিউশনস")}</span>
              </span>
            </span>
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4 text-accent" />
              {localizedDate(blog.publishedAt, locale)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-accent" />
              {readingTimeOf(blog, locale)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-muted-foreground">
              <Share2 className="h-3.5 w-3.5" /> {tr("Share", "শেয়ার করুন")}
            </span>
            <button
              onClick={copyLink}
              aria-label={tr("Copy article link", "আর্টিকেলের লিংক কপি করুন")}
              className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-accent/60 hover:text-primary"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
            </button>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`${shareText}\n${pageUrl}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={tr("Share on WhatsApp", "WhatsApp-এ শেয়ার করুন")}
              className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card text-emerald-600 transition-colors hover:border-emerald-500/60"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={tr("Share on Facebook", "Facebook-এ শেয়ার করুন")}
              className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card text-blue-600 transition-colors hover:border-blue-500/60"
            >
              <span className="text-base font-black leading-none">f</span>
            </a>
          </div>
        </div>
        {copied && (
          <p className="-mt-3 mb-4 text-right text-xs font-semibold text-emerald-600">
            {tr("Link copied", "লিংক কপি করা হয়েছে")}
          </p>
        )}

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
          className="prose prose-base max-w-none leading-relaxed text-foreground/85 sm:prose-lg [&>h2]:mb-3 [&>h2]:mt-8 [&>h2]:font-heading [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:text-foreground [&>p]:mb-4 [&>p]:leading-relaxed [&_img]:rounded-2xl"
          dangerouslySetInnerHTML={{ __html: renderBlogContent(blog.content) }}
        />

        {/* Consultation box */}
        <div className="mt-12 overflow-hidden rounded-3xl bg-primary text-primary-foreground">
          <div className="flex flex-col items-center justify-between gap-6 p-6 sm:p-8 md:flex-row">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-accent">
                {tr("Free Consultation", "ফ্রি পরামর্শ")}
              </span>
              <h3 className="font-heading text-xl font-bold">
                {tr("Do you have a question about this topic?", "এই বিষয়ে আপনার কোনো প্রশ্ন আছে?")}
              </h3>
              <p className="max-w-md text-xs text-primary-foreground/80 sm:text-sm">
                {tr(
                  "Talk to us directly about your land and building plans — the first consultation is completely free, with no obligation.",
                  "আপনার জমি ও বাড়ির পরিকল্পনা নিয়ে সরাসরি কথা বলুন — প্রথম পরামর্শ সম্পূর্ণ ফ্রি, কোনো বাধ্যবাধকতা নেই।"
                )}
              </p>
            </div>
            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row md:flex-col lg:flex-row">
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
                  tr(
                    `Hello HF Engineering, I read your article "${blog.title}" and would like to know more about this topic.`,
                    `আসসালামু আলাইকুম HF Engineering, আমি আপনার "${blog.title}" আর্টিকেলটি পড়েছি এবং এই বিষয়ে আরও জানতে চাই।`
                  )
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button className="w-full gap-2 rounded-xl bg-emerald-600 font-bold text-white hover:bg-emerald-700">
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>{tr("Ask on WhatsApp", "WhatsApp-এ জানুন")}</span>
                </Button>
              </a>
              <Link href="/book-appointment" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  className="w-full gap-2 rounded-xl border-white/40 bg-transparent font-bold text-primary-foreground hover:bg-white/10 hover:text-primary-foreground"
                >
                  <Calendar className="h-4 w-4" />
                  <span>{tr("Book free consultation", "ফ্রি পরামর্শ বুক করুন")}</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Related articles */}
        {related.length > 0 && (
          <div className="mt-14 border-t border-border pt-10">
            <h3 className="mb-6 font-heading text-2xl font-bold text-foreground">
              {tr("Related articles", "সম্পর্কিত আর্টিকেল")}
            </h3>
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
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-accent">
                      {tr("Read article", "আর্টিকেলটি পড়ুন")}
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
