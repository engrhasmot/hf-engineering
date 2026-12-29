"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calculator,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  Images,
  MapPin,
  Maximize2,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Sparkles,
  User,
  X,
  ZoomIn,
} from "lucide-react";
import SEOHead from "@/components/shared/SEOHead";
import ImageSlider from "@/components/portfolio/ImageSlider";
import { SITE_CONFIG } from "@/lib/constants";
import { useLanguage, type Locale } from "@/context/LanguageContext";
import { formatStat, useSiteStats } from "@/lib/use-site-stats";
import InternalLinkSection from "@/components/seo/InternalLinks";
import { PROJECT_LINKS } from "@/lib/internal-links";

const ProjectMap = dynamic(() => import("@/components/portfolio/ProjectMap"), {
  ssr: false,
  loading: () => <div className="h-[420px] animate-pulse bg-[#e9e5d8]" />,
});

interface ProjectImage {
  url: string;
  alt?: string;
  isBefore?: boolean;
}

interface ProjectItem {
  _id: string;
  title: string;
  category: string;
  location: string;
  area?: number | string;
  stories?: string;
  client?: string;
  description: string;
  images: ProjectImage[];
  tags: string[];
  featured?: boolean;
  status?: string;
  createdAt?: string;
  completionDate?: string;
  lat?: number;
  lng?: number;
}

interface CategoryItem {
  slug: string;
  name: string;
  order?: number;
}

const FALLBACK_CATEGORIES: CategoryItem[] = [
  { slug: "3d-exterior", name: "3D Exterior", order: 2 },
  { slug: "2d-plan", name: "2D Plans & Structural", order: 1 },
  { slug: "3d-interior", name: "3D Interior", order: 3 },
  { slug: "construction", name: "Construction & Sites", order: 4 },
  { slug: "complete-building-design", name: "Complete Building Design", order: 5 },
];

// Client-side display labels only: the shared category seed/API labels stay
// untouched (admin uses them too); known slugs get a Bangla name in BN mode.
// Admin-created categories fall back to their saved (DB) name, untranslated.
const KNOWN_CATEGORY_LABELS: Record<string, { en: string; bn: string }> = {
  "2d-plan": { en: "2D Plans & Structural", bn: "২ডি প্ল্যান ও স্ট্রাকচারাল" },
  "3d-exterior": { en: "3D Exterior", bn: "৩ডি এক্সটেরিয়র" },
  "3d-interior": { en: "3D Interior", bn: "৩ডি ইন্টেরিয়র" },
  construction: { en: "Construction & Sites", bn: "নির্মাণ ও সাইট" },
  "complete-building-design": { en: "Complete Building Design", bn: "সম্পূর্ণ বিল্ডিং ডিজাইন" },
};

function categoryLabel(slug: string, categories: CategoryItem[], locale: Locale = "en") {
  return (
    KNOWN_CATEGORY_LABELS[slug]?.[locale] ||
    categories.find((category) => category.slug === slug)?.name ||
    slug.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase())
  );
}

function validImages(project: ProjectItem) {
  return (Array.isArray(project.images) ? project.images : []).filter(
    (image) => image && typeof image.url === "string" && image.url.trim()
  );
}

/**
 * Gallery thumbnails for DB-stored media use the media route's server-side
 * resize (?w=160) with a plain <img>, so they never depend on the Next.js
 * image optimizer fetching the full-size original. External (Cloudinary)
 * images keep the optimizer.
 */
function ThumbImage({ url }: { url: string }) {
  if (url.startsWith("/api/media/")) {
    const src = `${url}${url.includes("?") ? "&" : "?"}w=160`;
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
    );
  }
  return <Image src={url} alt="" fill sizes="64px" className="object-cover" />;
}

function coverImage(project: ProjectItem) {
  const images = validImages(project);
  return images.find((image) => !image.isBefore) || images[0] || null;
}

function formatDate(value?: string, locale: Locale = "en") {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat(locale === "bn" ? "bn-BD" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function formatArea(area?: number | string, locale: Locale = "en") {
  if (area === undefined || area === null || area === "") return null;
  const numeric = Number(area);
  if (!Number.isFinite(numeric)) return String(area);
  return locale === "bn"
    ? `${numeric.toLocaleString("bn-BD")} বর্গফুট`
    : `${numeric.toLocaleString("en-US")} sq ft`;
}

function Kicker({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.24em] ${
        dark ? "text-[#b97c1e]" : "text-[#f6c15c]"
      }`}
    >
      <span className="h-0.5 w-8 bg-[#e9a63a]" aria-hidden="true" />
      {children}
    </span>
  );
}

function SkeletonCard({ strip = false }: { strip?: boolean }) {
  return (
    <div
      className={`overflow-hidden rounded-[20px] border border-[#e4e0d4] bg-white ${
        strip ? "w-[82%] shrink-0 snap-start sm:w-[380px]" : ""
      }`}
      aria-hidden="true"
    >
      <div className="h-[252px] animate-pulse bg-[#e9e5d8] motion-reduce:animate-none" />
      <div className="space-y-3 p-5">
        <div className="h-4 w-3/4 animate-pulse rounded bg-[#e9e5d8] motion-reduce:animate-none" />
        <div className="h-3.5 w-1/2 animate-pulse rounded bg-[#efe9da] motion-reduce:animate-none" />
        <div className="h-10 animate-pulse rounded-full bg-[#f3efe3] motion-reduce:animate-none" />
      </div>
    </div>
  );
}

function StateBox({
  title,
  message,
  onRetry,
  onReset,
}: {
  title: string;
  message: string;
  onRetry?: () => void;
  onReset?: () => void;
}) {
  const { tr } = useLanguage();
  return (
    <div className="rounded-[22px] border-[1.5px] border-dashed border-[#cfc4a6] bg-[#fffdf6] px-6 py-12 text-center">
      <Building2 className="mx-auto mb-4 h-10 w-10 text-[#b97c1e]" />
      <h3 className="font-heading text-xl font-bold text-[#16233c]">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#5c6b85]">{message}</p>
      {(onRetry || onReset) && (
        <button
          type="button"
          onClick={onRetry || onReset}
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0e2142] px-6 text-sm font-extrabold text-white transition hover:bg-[#132c55]"
        >
          {onRetry ? <RefreshCw className="h-4 w-4" /> : <Compass className="h-4 w-4" />}
          {onRetry ? tr("Try Again", "আবার চেষ্টা করুন") : tr("Show all projects", "সব প্রজেক্ট দেখুন")}
        </button>
      )}
    </div>
  );
}

export default function PortfolioPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [categories, setCategories] = useState<CategoryItem[]>(FALLBACK_CATEGORIES);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [detailProject, setDetailProject] = useState<ProjectItem | null>(null);
  const [detailImageIndex, setDetailImageIndex] = useState(0);
  const [lightbox, setLightbox] = useState<{ project: ProjectItem; index: number } | null>(null);
  const latestStripRef = useRef<HTMLDivElement>(null);
  const liveStats = useSiteStats();
  const { locale, tr } = useLanguage();
  const num = (value: number) =>
    locale === "bn" ? value.toLocaleString("bn-BD") : String(value);

  useEffect(() => {
    let active = true;

    const loadCategories = async () => {
      try {
        const response = await fetch("/api/project-categories");
        const json = await response.json().catch(() => null);
        if (!response.ok || !json?.success || !Array.isArray(json.data)) return;
        const fetched = (json.data as CategoryItem[])
          .filter((category) => category?.slug && category?.name)
          .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
        if (active && fetched.length) setCategories(fetched);
      } catch {
        // The project-derived/default labels below remain available.
      }
    };

    const loadProjects = async () => {
      setLoading(true);
      setLoadError(false);
      try {
        const collected: ProjectItem[] = [];
        let page = 1;
        let totalPages = 1;

        do {
          const response = await fetch(`/api/projects?page=${page}&limit=100`);
          const json = await response.json().catch(() => null);
          if (!response.ok || !json?.success || !Array.isArray(json.data)) {
            throw new Error("Failed to load projects");
          }
          collected.push(...(json.data as ProjectItem[]));
          totalPages = Math.max(1, Number(json.pagination?.totalPages) || 1);
          page += 1;
        } while (page <= totalPages);

        // Public gallery means published only, even when an admin is signed in
        // and the shared projects API also returns drafts for admin screens.
        const published = collected
          .filter((project) => !project.status || project.status === "published")
          .map((project) => ({
            ...project,
            images: validImages(project),
            tags: Array.isArray(project.tags) ? project.tags : [],
          }))
          .sort((a, b) => {
            const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
            const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
            return bTime - aTime;
          });

        if (active) setProjects(published);
      } catch (error) {
        console.error("Failed to load DB portfolio:", error);
        if (active) {
          setProjects([]);
          setLoadError(true);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadCategories();
    void loadProjects();
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const allCategories = useMemo(() => {
    const bySlug = new Map<string, CategoryItem>();
    categories.forEach((category) => bySlug.set(category.slug, category));
    projects.forEach((project) => {
      if (!bySlug.has(project.category)) {
        bySlug.set(project.category, {
          slug: project.category,
          name: categoryLabel(project.category, categories),
          order: 999,
        });
      }
    });
    return [
      { slug: "All", name: "All Projects" },
      ...Array.from(bySlug.values()).sort((a, b) => (a.order ?? 999) - (b.order ?? 999)),
    ];
  }, [categories, projects]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: projects.length };
    projects.forEach((project) => {
      counts[project.category] = (counts[project.category] || 0) + 1;
    });
    return counts;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      if (activeCategory !== "All" && project.category !== activeCategory) return false;
      if (!query) return true;
      const searchable = [
        project.title,
        project.location,
        project.description,
        project.client,
        project.stories,
        formatArea(project.area, "en"),
        formatArea(project.area, "bn"),
        categoryLabel(project.category, categories, "en"),
        categoryLabel(project.category, categories, "bn"),
        ...(project.tags || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return searchable.includes(query);
    });
  }, [activeCategory, categories, projects, searchQuery]);

  const latestProjects = projects.slice(0, 4);
  const heroProject = projects.find((project) => coverImage(project)) || projects[0];
  const heroCover = heroProject ? coverImage(heroProject) : null;

  const transformations = useMemo(
    () =>
      projects
        .map((project) => {
          const images = validImages(project);
          return {
            project,
            before: images.find((image) => image.isBefore),
            after: images.find((image) => !image.isBefore),
          };
        })
        .filter(
          (item) => item.before && item.after && item.before.url !== item.after.url
        ),
    [projects]
  );

  const mappedProjects = useMemo(
    () =>
      projects.filter(
        (project) => Number.isFinite(project.lat) && Number.isFinite(project.lng)
      ),
    [projects]
  );

  const openDetail = useCallback((project: ProjectItem) => {
    setLightbox(null);
    setDetailProject(project);
    setDetailImageIndex(0);
  }, []);

  const openLightbox = useCallback((project: ProjectItem, index = 0) => {
    if (!validImages(project).length) return;
    setDetailProject(null);
    setLightbox({ project, index });
  }, []);

  const moveLightbox = useCallback((direction: 1 | -1) => {
    setLightbox((current) => {
      if (!current) return current;
      const count = validImages(current.project).length;
      if (!count) return null;
      return { ...current, index: (current.index + direction + count) % count };
    });
  }, []);

  useEffect(() => {
    if (!detailProject && !lightbox) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDetailProject(null);
        setLightbox(null);
      } else if (lightbox && event.key === "ArrowRight") {
        moveLightbox(1);
      } else if (lightbox && event.key === "ArrowLeft") {
        moveLightbox(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [detailProject, lightbox, moveLightbox]);

  const scrollLatest = (direction: 1 | -1) => {
    latestStripRef.current?.scrollBy({
      left: direction * 400,
      behavior: "smooth",
    });
  };

  const renderProjectCard = (project: ProjectItem, strip = false) => {
    const cover = coverImage(project);
    const publishedDate = formatDate(project.createdAt, locale);
    return (
      <motion.article
        key={`${strip ? "latest" : "all"}-${project._id}`}
        layout={!strip}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.35 }}
        className={`group flex flex-col overflow-hidden rounded-[20px] border border-[#e4e0d4] bg-white shadow-[0_10px_30px_rgba(18,35,66,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_rgba(18,35,66,0.15)] motion-reduce:transform-none ${
          strip ? "w-[82%] shrink-0 snap-start sm:w-[380px]" : ""
        }`}
      >
        <button
          type="button"
          onClick={() => (cover ? openLightbox(project) : openDetail(project))}
          className="relative block w-full cursor-pointer bg-[#dfe6f2] text-left"
          aria-label={cover ? tr(`Open photo gallery for ${project.title}`, `${project.title} প্রজেক্টের ছবির গ্যালারি খুলুন`) : tr(`View ${project.title}`, `${project.title} দেখুন`)}
        >
          {cover ? (
            <span className="relative block h-[236px] sm:h-[252px]">
              <Image
                src={cover.url}
                alt={cover.alt || project.title}
                fill
                sizes={strip ? "(max-width: 640px) 82vw, 380px" : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"}
                className="object-cover transition duration-700 group-hover:scale-105 motion-reduce:transform-none"
              />
            </span>
          ) : (
            <span className="flex h-[236px] flex-col items-center justify-center gap-2 bg-[#eef1f7] text-[#5c6b85] sm:h-[252px]">
              <Building2 className="h-11 w-11" />
              <span className="text-xs font-bold">{tr("No project photo published", "প্রজেক্টের কোনো ছবি প্রকাশিত হয়নি")}</span>
            </span>
          )}
          <span className="absolute inset-0 bg-gradient-to-t from-[#081428]/70 via-transparent to-transparent" />
          <span className="absolute left-3.5 top-3.5 rounded-full bg-[#081428]/85 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#f6c15c]">
            {categoryLabel(project.category, categories, locale)}
          </span>
          {project.stories && (
            <span className="absolute right-3.5 top-3.5 rounded-full bg-[#e9a63a] px-2.5 py-1 text-[11px] font-extrabold text-[#1a1206]">
              {project.stories}
            </span>
          )}
          <span className="absolute bottom-3.5 left-4 flex max-w-[calc(100%-76px)] items-center gap-1.5 truncate text-[13px] font-bold text-white">
            <MapPin className="h-4 w-4 shrink-0 text-[#f6c15c]" />
            <span className="truncate">{project.location}</span>
          </span>
          {cover && (
            <span className="absolute bottom-3.5 right-3.5 grid h-9 w-9 place-items-center rounded-full bg-white/95 text-[#0e2142]">
              <ZoomIn className="h-4 w-4" />
            </span>
          )}
        </button>

        <div className="flex flex-1 flex-col gap-2 p-5">
          <p className="text-xs font-bold uppercase tracking-[0.04em] text-[#5c6b85]">
            {tr("Published", "প্রকাশিত")}{publishedDate ? ` · ${publishedDate}` : ""}
          </p>
          <h3 className="font-heading text-[17px] font-bold leading-snug text-[#16233c]">
            {project.title}
          </h3>
          <p className="line-clamp-2 text-sm leading-relaxed text-[#5c6b85]">
            {project.description}
          </p>
          <div className="mt-auto flex gap-2.5 pt-3">
            <button
              type="button"
              onClick={() => openDetail(project)}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#0e2142] px-4 text-sm font-extrabold text-white transition hover:bg-[#132c55]"
            >
              {tr("View Details", "বিস্তারিত দেখুন")} <ArrowRight className="h-4 w-4" />
            </button>
            {cover && (
              <button
                type="button"
                onClick={() => openLightbox(project)}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#e4e0d4] bg-white text-[#0e2142] transition hover:border-[#e9a63a] hover:text-[#b97c1e]"
                aria-label={tr(`Open gallery for ${project.title}`, `${project.title} প্রজেক্টের গ্যালারি খুলুন`)}
              >
                <Images className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>
      </motion.article>
    );
  };

  const detailImages = detailProject ? validImages(detailProject) : [];
  const detailCover = detailImages[detailImageIndex] || detailImages[0] || null;
  const detailBefore = detailImages.find((image) => image.isBefore);
  const detailAfter = detailImages.find((image) => !image.isBefore);
  const detailHasTransformation = Boolean(
    detailBefore && detailAfter && detailBefore.url !== detailAfter.url
  );
  const lightboxImages = lightbox ? validImages(lightbox.project) : [];
  const lightboxImage = lightbox ? lightboxImages[lightbox.index] : null;

  const stats = [
    { value: formatStat(liveStats?.projects), label: tr("Projects", "প্রজেক্ট") },
    { value: formatStat(liveStats?.legalApprovals), label: tr("Approved Plans", "অনুমোদিত প্ল্যান") },
    {
      value: loading ? "—" : loadError ? "—" : String(projects.length),
      label: tr("Projects in Gallery", "গ্যালারিতে প্রজেক্ট"),
    },
    { value: formatStat(liveStats?.clients), label: tr("Clients", "ক্লায়েন্ট") },
  ];

  return (
    <div className="min-h-screen w-full bg-[#fbfaf6] text-[#16233c]">
      <SEOHead
        title={tr("Portfolio", "প্রজেক্টসমূহ")}
        description={tr(
          "Explore published 2D architectural drawings, 3D exterior and interior designs, complete building design and construction projects by HF Design & Engineering Solutions.",
          "এইচএফ ডিজাইন অ্যান্ড ইঞ্জিনিয়ারিং সলিউশনসের প্রকাশিত ২ডি আর্কিটেকচারাল ড্রইং, ৩ডি এক্সটেরিয়র ও ইন্টেরিয়র ডিজাইন, সম্পূর্ণ বিল্ডিং ডিজাইন এবং নির্মাণ প্রজেক্ট দেখুন।"
        )}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[radial-gradient(720px_420px_at_88%_-10%,rgba(233,166,58,0.28),transparent_60%),linear-gradient(160deg,#132c55,#0a1830_62%)] text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-100 [mask-image:linear-gradient(180deg,black_55%,transparent)]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(140,175,230,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(140,175,230,0.09) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />
        <div className="relative mx-auto grid max-w-[1180px] items-center gap-10 px-5 pb-10 pt-32 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-11 lg:px-12 lg:pb-11 lg:pt-36">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <Kicker>{tr("Our Portfolio", "আমাদের প্রজেক্টসমূহ")}</Kicker>
            <h1 className="mt-4 font-heading text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[52px]">
              {tr("Projects Planned, Designed & ", "পরিকল্পিত, ডিজাইন করা ও তত্ত্বাবধানে সম্পন্ন ")}<span className="text-[#f6c15c]">{tr("Supervised", "প্রজেক্টসমূহ")}</span>
            </h1>
            <p className="mt-4 max-w-[520px] text-[15px] leading-relaxed text-[#b9cbe6] sm:text-base">
              {tr(
                "Published projects only — AutoCAD working drawings, 3D elevations, interiors and site work added by HF. The newest project always appears first, automatically.",
                "শুধুমাত্র প্রকাশিত প্রজেক্ট — এইচএফের যোগ করা অটোক্যাড ওয়ার্কিং ড্রইং, ৩ডি এলিভেশন, ইন্টেরিয়র ও সাইটের কাজ। সবচেয়ে নতুন প্রজেক্ট সবসময় স্বয়ংক্রিয়ভাবে সবার আগে দেখা যায়।"
              )}
            </p>
            <form
              className="mt-7 flex max-w-[520px] rounded-full bg-white p-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.35)]"
              onSubmit={(event) => {
                event.preventDefault();
                document.getElementById("all-projects")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <label className="sr-only" htmlFor="portfolio-search">{tr("Search projects", "প্রজেক্ট খুঁজুন")}</label>
              <input
                id="portfolio-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder={tr("Search project or location…", "প্রজেক্ট বা এলাকা খুঁজুন…")}
                className="min-h-11 min-w-0 flex-1 bg-transparent px-4 text-sm font-semibold text-[#16233c] outline-none placeholder:text-[#7a879c]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="grid h-11 w-9 shrink-0 place-items-center text-[#5c6b85]"
                  aria-label={tr("Clear search", "খোঁজ মুছে ফেলুন")}
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <button
                type="submit"
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-[#0e2142] px-5 text-sm font-extrabold text-white transition hover:bg-[#132c55]"
              >
                <Search className="h-4 w-4" /> {tr("Search", "খুঁজুন")}
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="relative"
          >
            <div className="pointer-events-none absolute -bottom-3.5 left-3.5 right-[-14px] top-3.5 rounded-[20px] border border-[#e9a63a]/55" />
            {loading ? (
              <div className="relative flex h-[280px] items-center justify-center rounded-[20px] border border-[#f6c15c]/45 bg-white/5 sm:h-[400px]">
                <div className="text-center text-[#b9cbe6]">
                  <Building2 className="mx-auto mb-3 h-10 w-10 animate-pulse motion-reduce:animate-none" />
                  <p className="text-sm font-bold">{tr("Loading latest published project…", "সর্বশেষ প্রকাশিত প্রজেক্ট লোড হচ্ছে…")}</p>
                </div>
              </div>
            ) : heroProject && heroCover ? (
              <button
                type="button"
                onClick={() => openLightbox(heroProject)}
                className="relative block w-full overflow-hidden rounded-[20px] border border-[#f6c15c]/45 text-left"
                aria-label={tr(`Open latest project photo: ${heroProject.title}`, `সর্বশেষ প্রজেক্টের ছবি খুলুন: ${heroProject.title}`)}
              >
                <span className="relative block h-[280px] sm:h-[400px]">
                  <Image
                    src={heroCover.url}
                    alt={heroCover.alt || tr(`Latest published project: ${heroProject.title}`, `সর্বশেষ প্রকাশিত প্রজেক্ট: ${heroProject.title}`)}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className="object-cover"
                  />
                </span>
                <span className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-[14px] border border-[#f6c15c]/35 bg-[#081428]/85 px-4 py-3 backdrop-blur">
                  <span className="min-w-0">
                    <span className="block text-xs text-[#a9bedd]">{tr("Latest published project", "সর্বশেষ প্রকাশিত প্রজেক্ট")}</span>
                    <span className="block truncate text-sm font-bold text-white">{heroProject.title}</span>
                  </span>
                  <span className="shrink-0 rounded-full bg-[#e9a63a] px-2.5 py-1 text-[10px] font-black tracking-[0.12em] text-[#1a1206]">
                    {tr("NEW", "নতুন")}
                  </span>
                </span>
              </button>
            ) : (
              <div className="relative flex h-[280px] flex-col items-center justify-center rounded-[20px] border border-[#f6c15c]/45 bg-white/5 px-6 text-center sm:h-[400px]">
                <Building2 className="mb-3 h-11 w-11 text-[#f6c15c]" />
                <p className="font-heading text-xl font-bold">
                  {loadError ? tr("Projects could not be loaded", "প্রজেক্ট লোড করা যায়নি") : tr("No published project photo yet", "এখনো প্রকাশিত প্রজেক্টের কোনো ছবি নেই")}
                </p>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#b9cbe6]">
                  {loadError
                    ? tr("Please try again. No sample project is shown in place of a real one.", "অনুগ্রহ করে আবার চেষ্টা করুন। আসল প্রজেক্টের বদলে কোনো নমুনা প্রজেক্ট দেখানো হয় না।")
                    : tr("The latest published project will appear here automatically.", "সর্বশেষ প্রকাশিত প্রজেক্ট এখানে স্বয়ংক্রিয়ভাবে দেখা যাবে।")}
                </p>
              </div>
            )}
          </motion.div>
        </div>

        <div className="relative mx-auto grid max-w-[1180px] grid-cols-2 gap-3.5 px-5 pb-10 sm:px-8 lg:grid-cols-4 lg:px-12">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-[#a9bedd]/25 bg-white/[0.055] px-5 py-4">
              <p className="font-heading text-3xl font-extrabold leading-none text-white">{stat.value}</p>
              <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#a9bedd]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Latest projects */}
      <section className="mx-auto max-w-[1180px] px-5 pt-12 sm:px-8 lg:px-12 lg:pt-[52px]">
        <div className="mb-6 flex items-end justify-between gap-5">
          <div>
            <Kicker dark>{tr("Just Published", "সদ্য প্রকাশিত")}</Kicker>
            <h2 className="mt-2.5 font-heading text-3xl font-extrabold leading-tight sm:text-4xl">{tr("Latest Projects", "সর্বশেষ প্রজেক্টসমূহ")}</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#5c6b85]">
              {tr("Newest first, straight from the project records — no manual updates needed.", "সবচেয়ে নতুনটি সবার আগে, সরাসরি প্রজেক্টের রেকর্ড থেকে — ম্যানুয়াল আপডেটের প্রয়োজন নেই।")}
            </p>
          </div>
          <div className="hidden shrink-0 gap-2 md:flex">
            <button type="button" onClick={() => scrollLatest(-1)} className="grid h-[42px] w-[42px] place-items-center rounded-full border border-[#e4e0d4] bg-white text-[#0e2142] transition hover:bg-[#0e2142] hover:text-white" aria-label={tr("Previous latest projects", "আগের সর্বশেষ প্রজেক্টসমূহ")}>
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => scrollLatest(1)} className="grid h-[42px] w-[42px] place-items-center rounded-full border border-[#e4e0d4] bg-white text-[#0e2142] transition hover:bg-[#0e2142] hover:text-white" aria-label={tr("Next latest projects", "পরের সর্বশেষ প্রজেক্টসমূহ")}>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex gap-5 overflow-hidden pb-4">
            <SkeletonCard strip />
            <SkeletonCard strip />
            <SkeletonCard strip />
          </div>
        ) : loadError ? (
          <StateBox
            title={tr("Projects could not be loaded", "প্রজেক্ট লোড করা যায়নি")}
            message={tr("Please check the connection and try again. No sample projects are shown in place of real ones.", "অনুগ্রহ করে সংযোগ যাচাই করে আবার চেষ্টা করুন। আসল প্রজেক্টের বদলে কোনো নমুনা প্রজেক্ট দেখানো হয় না।")}
            onRetry={() => setReloadKey((key) => key + 1)}
          />
        ) : latestProjects.length === 0 ? (
          <StateBox
            title={tr("No published projects yet", "এখনো কোনো প্রকাশিত প্রজেক্ট নেই")}
            message={tr("When the first project is published, it will appear here automatically — newest first.", "প্রথম প্রজেক্ট প্রকাশিত হলেই তা এখানে স্বয়ংক্রিয়ভাবে দেখা যাবে — সবচেয়ে নতুনটি সবার আগে।")}
          />
        ) : (
          <div
            ref={latestStripRef}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {latestProjects.map((project) => renderProjectCard(project, true))}
          </div>
        )}
      </section>

      {/* All projects */}
      <section id="all-projects" className="mx-auto max-w-[1180px] scroll-mt-24 px-5 pt-12 sm:px-8 lg:px-12 lg:pt-[52px]">
        <div className="mb-6">
          <Kicker dark>{tr("Full Gallery", "সম্পূর্ণ গ্যালারি")}</Kicker>
          <h2 className="mt-2.5 font-heading text-3xl font-extrabold leading-tight sm:text-4xl">{tr("All Published Projects", "সব প্রকাশিত প্রজেক্ট")}</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#5c6b85]">
            {tr("Filter by category or search by project name and location. Tap any photo for the full gallery.", "ক্যাটাগরি অনুযায়ী ছাঁকুন অথবা প্রজেক্টের নাম ও এলাকা দিয়ে খুঁজুন। সম্পূর্ণ গ্যালারির জন্য যেকোনো ছবিতে ট্যাপ করুন।")}
          </p>
        </div>

        <div className="-mx-5 mb-6 flex gap-2.5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden" role="tablist" aria-label={tr("Project categories", "প্রজেক্টের ক্যাটাগরি")}>
          {allCategories.map((category) => {
            const isActive = activeCategory === category.slug;
            return (
              <button
                key={category.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.slug)}
                className={`inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-extrabold transition ${
                  isActive
                    ? "border-[#0e2142] bg-[#0e2142] text-white"
                    : "border-[#e4e0d4] bg-white text-[#16233c] hover:border-[#e9a63a]"
                }`}
              >
                {category.slug === "All" ? tr("All Projects", "সব প্রজেক্ট") : categoryLabel(category.slug, categories, locale)}
                <span className={`rounded-full px-2 py-0.5 text-[11px] ${isActive ? "bg-[#e9a63a] text-[#1a1206]" : "bg-[#eef1f7] text-[#5c6b85]"}`}>
                  {loading ? "—" : num(categoryCounts[category.slug] || 0)}
                </span>
              </button>
            );
          })}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : loadError ? (
          <StateBox
            title={tr("Projects could not be loaded", "প্রজেক্ট লোড করা যায়নি")}
            message={tr("Please check the connection and try again. No sample projects are shown in place of real ones.", "অনুগ্রহ করে সংযোগ যাচাই করে আবার চেষ্টা করুন। আসল প্রজেক্টের বদলে কোনো নমুনা প্রজেক্ট দেখানো হয় না।")}
            onRetry={() => setReloadKey((key) => key + 1)}
          />
        ) : projects.length === 0 ? (
          <StateBox
            title={tr("No projects published yet", "এখনো কোনো প্রজেক্ট প্রকাশিত হয়নি")}
            message={tr("This gallery fills itself from published project records. Nothing is shown until a real project is added.", "এই গ্যালারি প্রকাশিত প্রজেক্টের রেকর্ড থেকে নিজে নিজেই পূর্ণ হয়। আসল প্রজেক্ট যোগ না হওয়া পর্যন্ত কিছুই দেখানো হয় না।")}
          />
        ) : filteredProjects.length === 0 ? (
          <StateBox
            title={tr("No project found here yet", "এখানে এখনো কোনো প্রজেক্ট পাওয়া যায়নি")}
            message={
              searchQuery
                ? tr(`Nothing matches “${searchQuery}” in this category. Try another name or location.`, `এই ক্যাটাগরিতে “${searchQuery}” এর সাথে কিছু মেলেনি। অন্য নাম বা এলাকা দিয়ে চেষ্টা করুন।`)
                : tr("No published project in this category yet. It will appear here as soon as one is added.", "এই ক্যাটাগরিতে এখনো কোনো প্রকাশিত প্রজেক্ট নেই। একটি যোগ হলেই তা এখানে দেখা যাবে।")
            }
            onReset={() => {
              setActiveCategory("All");
              setSearchQuery("");
            }}
          />
        ) : (
          <>
            <p className="mb-5 text-sm font-semibold text-[#5c6b85]" aria-live="polite">
              {locale === "bn" ? (
                <>মোট <strong className="text-[#16233c]">{num(projects.length)}</strong>টি প্রকাশিত প্রজেক্টের মধ্যে <strong className="text-[#16233c]">{num(filteredProjects.length)}</strong>টি দেখানো হচ্ছে</>
              ) : (
                <>Showing <strong className="text-[#16233c]">{filteredProjects.length}</strong> of{" "}
                <strong className="text-[#16233c]">{projects.length}</strong> published projects</>
              )}
              {activeCategory !== "All" && (
                <>{tr(" in ", " — ক্যাটাগরি: ")}<strong className="text-[#16233c]">{categoryLabel(activeCategory, categories, locale)}</strong></>
              )}
              {searchQuery && <>{tr(" matching ", " — খোঁজ: ")}“<strong className="text-[#16233c]">{searchQuery}</strong>”</>}
            </p>
            <motion.div layout className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => renderProjectCard(project))}
              </AnimatePresence>
            </motion.div>
          </>
        )}
      </section>

      {/* Before/After + Map: real data only */}
      <section className="mx-auto max-w-[1180px] px-5 pt-12 sm:px-8 lg:px-12 lg:pt-[52px]">
        <div className="mb-6">
          <Kicker dark>{tr("When The Data Exists", "তথ্য থাকলেই দেখা যাবে")}</Kicker>
          <h2 className="mt-2.5 font-heading text-3xl font-extrabold leading-tight sm:text-4xl">{tr("Before / After & Project Map", "আগে / পরে ও প্রজেক্টের মানচিত্র")}</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#5c6b85]">
            {tr("These sections build themselves from real project data — and stay hidden until then.", "এই অংশগুলো আসল প্রজেক্টের তথ্য থেকে নিজে নিজেই তৈরি হয় — আর ততদিন লুকানো থাকে।")}
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="overflow-hidden rounded-[20px] border-[1.5px] border-dashed border-[#cfc4a6] bg-[#fffdf6]">
            {transformations.length > 0 ? (
              <div className="space-y-6 p-4 sm:p-5">
                {transformations.map(({ project, before, after }) => (
                  <div key={project._id}>
                    <div className="overflow-hidden rounded-2xl border border-[#e4e0d4] bg-white">
                      <ImageSlider
                        beforeImage={before!.url}
                        afterImage={after!.url}
                        beforeAlt={before!.alt || tr(`${project.title} before`, `${project.title} — আগের অবস্থা`)}
                        afterAlt={after!.alt || tr(`${project.title} after`, `${project.title} — পরের অবস্থা`)}
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-3 px-1 text-xs">
                      <span className="font-bold text-[#16233c]">{project.title}</span>
                      <span className="flex items-center gap-1 font-bold text-[#b97c1e]">
                        <SlidersHorizontal className="h-3.5 w-3.5" /> {tr("Drag slider", "স্লাইডার টানুন")}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 sm:p-7">
                <div className="mb-4 grid h-[46px] w-[46px] place-items-center rounded-[13px] bg-[#fdf0d7] text-[#b97c1e]">
                  <SlidersHorizontal className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-lg font-bold">{tr("Before / After", "আগে / পরে")}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5c6b85]">
                  {tr("Appears only for a project with both a before and an after photo saved. No project has that pair yet, so no comparison is shown — nothing is staged.", "শুধুমাত্র সেই প্রজেক্টের ক্ষেত্রেই দেখা যায় যার আগের ও পরের দুটি ছবিই সংরক্ষিত আছে। এখনো কোনো প্রজেক্টে সেই জোড়া নেই, তাই কোনো তুলনা দেখানো হচ্ছে না — কিছুই সাজানো নয়।")}
                </p>
              </div>
            )}
          </div>

          <div className="overflow-hidden rounded-[20px] border-[1.5px] border-dashed border-[#cfc4a6] bg-[#fffdf6]">
            {mappedProjects.length > 0 ? (
              <ProjectMap projects={mappedProjects} />
            ) : (
              <div className="p-6 sm:p-7">
                <div className="mb-4 grid h-[46px] w-[46px] place-items-center rounded-[13px] bg-[#fdf0d7] text-[#b97c1e]">
                  <Compass className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-lg font-bold">{tr("Project Map", "প্রজেক্টের মানচিত্র")}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5c6b85]">
                  {tr("Shows only published projects with saved map coordinates. None are saved yet, so the map stays hidden instead of showing invented locations.", "শুধুমাত্র সংরক্ষিত মানচিত্রের স্থানাঙ্কসহ প্রকাশিত প্রজেক্ট দেখায়। এখনো কোনোটিই সংরক্ষিত নেই, তাই বানানো এলাকা দেখানোর বদলে মানচিত্রটি লুকানো থাকে।")}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1180px] px-5 pb-16 pt-14 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden rounded-[26px] bg-[radial-gradient(560px_300px_at_100%_0,rgba(233,166,58,0.32),transparent_60%),linear-gradient(150deg,#132c55,#0a1830_65%)] px-6 py-10 text-white sm:px-10 lg:p-12">
          <Kicker>{tr("Start Your Project", "আপনার প্রজেক্ট শুরু করুন")}</Kicker>
          <h2 className="mt-3 max-w-xl font-heading text-3xl font-extrabold leading-tight sm:text-4xl">
            {tr("Inspired by our portfolio? Let's design yours.", "আমাদের প্রজেক্ট দেখে অনুপ্রাণিত? এবার আপনারটিও ডিজাইন করি।")}
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#b9cbe6]">
            {tr("Share your plot details and get a free consultation. Pricing is contractual — agreed clearly before work begins, with an advance to start and no hidden charges.", "আপনার প্লটের বিবরণ জানান এবং বিনামূল্যে পরামর্শ নিন। মূল্য চুক্তিভিত্তিক — কাজ শুরুর আগেই স্পষ্টভাবে ঠিক করা হয়, শুরুতে অগ্রিমসহ এবং কোনো লুকানো খরচ ছাড়াই।")}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={`tel:+88${SITE_CONFIG.phoneSecondary.replace(/-/g, "")}`}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-br from-[#f6c15c] to-[#e9a63a] px-6 text-sm font-extrabold text-[#1a1206] transition hover:brightness-105"
            >
              <Phone className="h-4 w-4" /> {SITE_CONFIG.phoneSecondary}
            </a>
            <a
              href={`tel:+88${SITE_CONFIG.phone.replace(/-/g, "")}`}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#35507e] px-6 text-sm font-extrabold text-[#dbe7fa] transition hover:bg-white/10"
            >
              <Phone className="h-4 w-4" /> {SITE_CONFIG.phone}
            </a>
            <Link
              href="/book-appointment"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#35507e] px-6 text-sm font-extrabold text-[#dbe7fa] transition hover:bg-white/10"
            >
              <Sparkles className="h-4 w-4" /> {tr("Free Consultation", "বিনামূল্যে পরামর্শ")}
            </Link>
            <Link
              href="/cost-estimator"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#35507e] px-6 text-sm font-extrabold text-[#dbe7fa] transition hover:bg-white/10"
            >
              <Calculator className="h-4 w-4" /> {tr("Cost Estimator", "খরচ ক্যালকুলেটর")}
            </Link>
          </div>
          <p className="mt-5 text-[13px] text-[#93a9cb]">
            {tr("Free consultation · Contractual pricing · No hidden charges", "বিনামূল্যে পরামর্শ · চুক্তিভিত্তিক মূল্য · কোনো লুকানো খরচ নেই")}
          </p>
        </div>
      </section>

      {/* Project detail sheet */}
      <AnimatePresence>
        {detailProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-end justify-center bg-[#050d1c]/75 p-0 backdrop-blur-sm sm:items-center sm:p-6"
            onClick={() => setDetailProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={tr(`Project details: ${detailProject.title}`, `প্রজেক্টের বিবরণ: ${detailProject.title}`)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.25 }}
              className="grid max-h-[94dvh] w-full max-w-[860px] overflow-y-auto rounded-t-[26px] bg-white shadow-2xl sm:rounded-[24px] md:grid-cols-[1.05fr_0.95fr]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative min-h-[250px] bg-[#dfe6f2] md:min-h-[520px]">
                {detailHasTransformation ? (
                  <div className="flex h-full items-center bg-[#0a1830] p-3">
                    <div className="w-full overflow-hidden rounded-2xl">
                      <ImageSlider
                        beforeImage={detailBefore!.url}
                        afterImage={detailAfter!.url}
                        beforeAlt={detailBefore!.alt || tr(`${detailProject.title} before`, `${detailProject.title} — আগের অবস্থা`)}
                        afterAlt={detailAfter!.alt || tr(`${detailProject.title} after`, `${detailProject.title} — পরের অবস্থা`)}
                      />
                    </div>
                  </div>
                ) : detailCover ? (
                  <button
                    type="button"
                    onClick={() => openLightbox(detailProject, detailImageIndex)}
                    className="absolute inset-0 block h-full w-full cursor-zoom-in"
                    aria-label={tr(`Open full photo gallery for ${detailProject.title}`, `${detailProject.title} প্রজেক্টের সম্পূর্ণ ছবির গ্যালারি খুলুন`)}
                  >
                    <Image
                      src={detailCover.url}
                      alt={detailCover.alt || detailProject.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 460px"
                      className="object-cover"
                    />
                  </button>
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#eef1f7] text-[#5c6b85]">
                    <Building2 className="h-12 w-12" />
                    <span className="text-sm font-bold">{tr("No project photo published", "প্রজেক্টের কোনো ছবি প্রকাশিত হয়নি")}</span>
                  </div>
                )}
                <span className="absolute left-4 top-4 z-10 rounded-full bg-[#081428]/85 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#f6c15c]">
                  {categoryLabel(detailProject.category, categories, locale)}
                </span>
                {detailImages.length > 1 && !detailHasTransformation && (
                  <div className="absolute inset-x-0 bottom-0 z-10 flex gap-2 overflow-x-auto bg-gradient-to-t from-[#050d1c]/85 to-transparent p-4 pt-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {detailImages.map((image, index) => (
                      <button
                        key={`${image.url}-${index}`}
                        type="button"
                        onClick={() => setDetailImageIndex(index)}
                        className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border-2 ${
                          index === detailImageIndex ? "border-[#e9a63a]" : "border-transparent"
                        }`}
                        aria-label={tr(`Show photo ${index + 1} of ${detailImages.length}`, `${num(detailImages.length)}টি ছবির মধ্যে ${num(index + 1)} নম্বর ছবিটি দেখুন`)}
                      >
                        <ThumbImage url={image.url} />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="relative p-6 sm:p-8">
                <button
                  type="button"
                  onClick={() => setDetailProject(null)}
                  className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-[#e4e0d4] bg-white text-[#16233c] transition hover:border-[#e9a63a]"
                  aria-label={tr("Close project details", "প্রজেক্টের বিবরণ বন্ধ করুন")}
                >
                  <X className="h-5 w-5" />
                </button>
                <Kicker dark>{tr("Project Details", "প্রজেক্টের বিবরণ")}</Kicker>
                <h2 className="mr-12 mt-3 font-heading text-3xl font-extrabold leading-tight">
                  {detailProject.title}
                </h2>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e4e0d4] bg-[#f2efe4] px-3 py-1.5 text-xs font-bold text-[#5a4a22]">
                    <MapPin className="h-3.5 w-3.5" /> {detailProject.location}
                  </span>
                  {formatDate(detailProject.createdAt, locale) && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e4e0d4] bg-[#f2efe4] px-3 py-1.5 text-xs font-bold text-[#5a4a22]">
                      <Calendar className="h-3.5 w-3.5" /> {tr("Published", "প্রকাশিত")} {formatDate(detailProject.createdAt, locale)}
                    </span>
                  )}
                  {formatArea(detailProject.area, locale) && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e4e0d4] bg-[#f2efe4] px-3 py-1.5 text-xs font-bold text-[#5a4a22]">
                      <Maximize2 className="h-3.5 w-3.5" /> {formatArea(detailProject.area, locale)}
                    </span>
                  )}
                  {detailProject.stories && (
                    <span className="rounded-full border border-[#e4e0d4] bg-[#f2efe4] px-3 py-1.5 text-xs font-bold text-[#5a4a22]">
                      {detailProject.stories}
                    </span>
                  )}
                  {detailProject.client && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e4e0d4] bg-[#f2efe4] px-3 py-1.5 text-xs font-bold text-[#5a4a22]">
                      <User className="h-3.5 w-3.5" /> {detailProject.client}
                    </span>
                  )}
                  {formatDate(detailProject.completionDate, locale) && (
                    <span className="rounded-full border border-[#e4e0d4] bg-[#f2efe4] px-3 py-1.5 text-xs font-bold text-[#5a4a22]">
                      {tr("Completed", "সম্পন্ন")} {formatDate(detailProject.completionDate, locale)}
                    </span>
                  )}
                  <span className="rounded-full border border-[#e4e0d4] bg-[#f2efe4] px-3 py-1.5 text-xs font-bold text-[#5a4a22]">
                    {tr(`${detailImages.length} photo${detailImages.length === 1 ? "" : "s"}`, `${num(detailImages.length)}টি ছবি`)}
                  </span>
                </div>

                <p className="mt-5 whitespace-pre-wrap text-sm leading-relaxed text-[#5c6b85]">
                  {detailProject.description}
                </p>

                {detailProject.tags?.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {detailProject.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-[#eaf0fa] px-3 py-1.5 text-xs font-bold text-[#132c55]">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-7 flex flex-wrap gap-2.5">
                  {detailCover && (
                    <button
                      type="button"
                      onClick={() => openLightbox(detailProject, detailImageIndex)}
                      className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#0e2142] px-5 text-sm font-extrabold text-white transition hover:bg-[#132c55]"
                    >
                      <Images className="h-4 w-4" /> {tr("View Photo", "ছবি দেখুন")}
                    </button>
                  )}
                  <a
                    href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
                      tr(
                        `Hello HF Design & Engineering Solutions, I saw your project "${detailProject.title}" (${detailProject.location}) in the portfolio. I would like to discuss a similar design.`,
                        `আসসালামু আলাইকুম, এইচএফ ডিজাইন অ্যান্ড ইঞ্জিনিয়ারিং সলিউশনস। আমি আপনাদের প্রজেক্টসমূহে "${detailProject.title}" (${detailProject.location}) প্রজেক্টটি দেখেছি। আমি একই ধরনের একটি ডিজাইন নিয়ে আলোচনা করতে চাই।`
                      )
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-br from-[#f6c15c] to-[#e9a63a] px-5 text-sm font-extrabold text-[#1a1206] transition hover:brightness-105"
                  >
                    <MessageCircle className="h-4 w-4" /> {tr("Start Similar Project", "একই ধরনের প্রজেক্ট শুরু করুন")}
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-screen gallery */}
      <AnimatePresence>
        {lightbox && lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex flex-col bg-[#050d1c]/95 text-white"
            role="dialog"
            aria-modal="true"
            aria-label={tr(`Photo gallery: ${lightbox.project.title}`, `ছবির গ্যালারি: ${lightbox.project.title}`)}
          >
            <div className="flex items-center gap-3 px-4 py-4 sm:px-6">
              <div className="min-w-0 flex-1">
                <p className="truncate text-[15px] font-bold">{lightbox.project.title}</p>
                <p className="truncate text-xs text-[#a9bedd]">
                  {lightbox.project.location} · {categoryLabel(lightbox.project.category, categories, locale)}
                  {lightboxImage.isBefore ? tr(" · Before", " · আগের অবস্থা") : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={() => openDetail(lightbox.project)}
                className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full border border-[#35507e] bg-white/[0.06] text-white transition hover:bg-white/15"
                aria-label={tr("Project details", "প্রজেক্টের বিবরণ")}
              >
                <Building2 className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full border border-[#35507e] bg-white/[0.06] text-white transition hover:bg-white/15"
                aria-label={tr("Close gallery", "গ্যালারি বন্ধ করুন")}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-20">
              {lightboxImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => moveLightbox(-1)}
                    className="absolute left-3 top-1/2 z-10 grid h-[42px] w-[42px] -translate-y-1/2 place-items-center rounded-full border border-[#35507e] bg-[#081428]/85 text-white transition hover:bg-white/15 sm:left-6"
                    aria-label={tr("Previous photo", "আগের ছবি")}
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveLightbox(1)}
                    className="absolute right-3 top-1/2 z-10 grid h-[42px] w-[42px] -translate-y-1/2 place-items-center rounded-full border border-[#35507e] bg-[#081428]/85 text-white transition hover:bg-white/15 sm:right-6"
                    aria-label={tr("Next photo", "পরের ছবি")}
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
              <div className="relative h-full max-h-full w-full max-w-5xl">
                <Image
                  key={lightboxImage.url}
                  src={lightboxImage.url}
                  alt={lightboxImage.alt || lightbox.project.title}
                  fill
                  sizes="100vw"
                  className="rounded-[14px] object-contain"
                />
              </div>
            </div>

            <p className="pt-3 text-center text-[13px] font-bold text-[#a9bedd]">
              {num(lightbox.index + 1)} / {num(lightboxImages.length)}
            </p>
            {lightboxImages.length > 1 && (
              <div className="flex justify-start gap-2.5 overflow-x-auto px-4 py-4 [scrollbar-width:none] sm:justify-center [&::-webkit-scrollbar]:hidden">
                {lightboxImages.map((image, index) => (
                  <button
                    key={`${image.url}-${index}`}
                    type="button"
                    onClick={() => setLightbox({ project: lightbox.project, index })}
                    className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-[10px] border-2 ${
                      index === lightbox.index ? "border-[#e9a63a]" : "border-transparent"
                    }`}
                    aria-label={tr(`Photo ${index + 1} of ${lightboxImages.length}`, `${num(lightboxImages.length)}টি ছবির মধ্যে ${num(index + 1)} নম্বর ছবি`)}
                  >
                    <ThumbImage url={image.url} />
                  </button>
                ))}
              </div>
            )}
            {lightboxImages.length === 1 && <div className="pb-5" />}
          </motion.div>
        )}
      </AnimatePresence>
      <InternalLinkSection title="Plan your own project" titleBn="নিজের প্রজেক্টের পরিকল্পনা করুন" links={PROJECT_LINKS} />
    </div>
  );
}
