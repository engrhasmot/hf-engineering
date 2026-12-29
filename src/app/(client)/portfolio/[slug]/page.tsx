import { cache } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Building2,
  Calendar,
  MapPin,
  MessageCircle,
  Phone,
  Ruler,
} from "lucide-react";
import { SITE_CONFIG, getSiteUrl } from "@/lib/constants";
import dbConnect from "@/lib/db";
import { generateSEOMeta } from "@/lib/seo";
import Project from "@/models/project.model";

/**
 * Real project detail page (/portfolio/[slug]).
 * Server-fetches the published Project by slug from the database;
 * unknown or draft slugs return 404. No sample/fake project is ever shown.
 */

// Project content comes from the database, so render per request instead
// of baking a build-time copy (same pattern as the blog article page).
export const dynamic = "force-dynamic";

interface ProjectImageShape {
  url: string;
  alt: string;
  isBefore: boolean;
}

interface ProjectShape {
  title: string;
  slug: string;
  description: string;
  category: string;
  location: string;
  area?: number;
  stories?: string;
  completionDate?: string;
  createdAt?: string;
  images: ProjectImageShape[];
  tags: string[];
  featured: boolean;
}

const CATEGORY_LABELS: Record<string, string> = {
  "2d-plan": "2D Plans & Structural",
  "3d-exterior": "3D Exterior",
  "3d-interior": "3D Interior",
  construction: "Construction & Sites",
  "complete-building-design": "Complete Building Design",
};

function categoryLabel(category: string): string {
  return (
    CATEGORY_LABELS[category] ||
    category.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase())
  );
}

/** Normalise image entries: model shape {url, publicId, alt, isBefore},
 *  tolerating plain-string entries in older documents. */
function normalizeImages(raw: unknown): ProjectImageShape[] {
  if (!Array.isArray(raw)) return [];
  const images: ProjectImageShape[] = [];
  for (const entry of raw) {
    if (typeof entry === "string" && entry.trim()) {
      images.push({ url: entry.trim(), alt: "", isBefore: false });
    } else if (
      entry &&
      typeof entry === "object" &&
      typeof (entry as { url?: unknown }).url === "string" &&
      (entry as { url: string }).url.trim()
    ) {
      const image = entry as { url: string; alt?: unknown; isBefore?: unknown };
      images.push({
        url: image.url.trim(),
        alt: typeof image.alt === "string" ? image.alt : "",
        isBefore: image.isBefore === true,
      });
    }
  }
  // Cover first: first non-"before" image leads, then the rest in order,
  // de-duplicated by URL.
  const coverIndex = images.findIndex((image) => !image.isBefore);
  const ordered =
    coverIndex > 0
      ? [images[coverIndex], ...images.filter((_, index) => index !== coverIndex)]
      : images;
  const seen = new Set<string>();
  return ordered.filter((image) => {
    if (seen.has(image.url)) return false;
    seen.add(image.url);
    return true;
  });
}

function toIsoDate(value: unknown): string | undefined {
  if (!value) return undefined;
  const date = value instanceof Date ? value : new Date(value as string);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

function normalizeProject(raw: Record<string, unknown>): ProjectShape {
  return {
    title: String(raw.title ?? ""),
    slug: String(raw.slug ?? ""),
    description: String(raw.description ?? ""),
    category: String(raw.category ?? ""),
    location: String(raw.location ?? ""),
    area:
      typeof raw.area === "number" && Number.isFinite(raw.area)
        ? raw.area
        : undefined,
    // Not in the Mongoose schema, but present on some stored documents and
    // shown by the portfolio list; display only when it really exists.
    stories:
      typeof raw.stories === "string" && raw.stories.trim()
        ? raw.stories.trim()
        : undefined,
    completionDate: toIsoDate(raw.completionDate),
    createdAt: toIsoDate(raw.createdAt),
    images: normalizeImages(raw.images),
    tags: Array.isArray(raw.tags)
      ? raw.tags.filter((tag): tag is string => typeof tag === "string" && Boolean(tag.trim()))
      : [],
    featured: raw.featured === true,
  };
}

const getProject = cache(async (slug: string): Promise<ProjectShape | null> => {
  await dbConnect();
  const raw = await Project.findOne({ slug, status: "published" }).lean();
  if (!raw) return null;
  return normalizeProject(raw as unknown as Record<string, unknown>);
});

async function getRelatedProjects(project: ProjectShape): Promise<ProjectShape[]> {
  await dbConnect();
  const rawList = await Project.find({
    status: "published",
    slug: { $ne: project.slug },
  })
    .sort({ createdAt: -1 })
    .limit(24)
    .lean();
  const all = (rawList as unknown as Record<string, unknown>[]).map(normalizeProject);
  const sameCategory = all.filter((item) => item.category === project.category);
  const others = all.filter((item) => item.category !== project.category);
  return [...sameCategory, ...others].slice(0, 3);
}

function absoluteImageUrl(url: string): string {
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `${getSiteUrl()}${url.startsWith("/") ? url : `/${url}`}`;
}

function truncate(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length <= max ? clean : `${clean.slice(0, max - 1).trimEnd()}…`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  let project: ProjectShape | null = null;
  try {
    project = await getProject(slug);
  } catch {
    return {};
  }
  if (!project) return {};
  const cover = project.images[0];
  const meta = generateSEOMeta({
    title: `${project.title} — ${project.location}`,
    description: truncate(
      project.description ||
        `${categoryLabel(project.category)} project in ${project.location} by HF Design & Engineering Solutions.`,
      160
    ),
    path: `/portfolio/${project.slug}`,
    ogImage: cover ? absoluteImageUrl(cover.url) : undefined,
  });
  return {
    ...meta,
    keywords: [
      project.title,
      `${categoryLabel(project.category)} ${project.location}`,
      `house design ${project.location}`,
      ...project.tags,
    ],
  };
}

/**
 * DB-stored media (/api/media/...) uses the media route's server-side resize
 * with a plain <img>; Cloudinary/Unsplash keep the Next.js optimizer; any
 * other absolute URL also uses a plain <img> so an unconfigured remote host
 * can never crash the page.
 */
function ProjectPhoto({
  image,
  title,
  sizes,
  priority = false,
  width,
}: {
  image: ProjectImageShape;
  title: string;
  sizes: string;
  priority?: boolean;
  width: number;
}) {
  const alt = image.alt || title;
  if (image.url.startsWith("/api/media/")) {
    const src = `${image.url}${image.url.includes("?") ? "&" : "?"}w=${width}`;
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        className="absolute inset-0 h-full w-full object-cover"
      />
    );
  }
  if (
    image.url.startsWith("https://res.cloudinary.com/") ||
    image.url.startsWith("https://images.unsplash.com/")
  ) {
    return (
      <Image
        src={image.url}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={image.url}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}

export default async function PortfolioProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const related = await getRelatedProjects(project);
  const siteUrl = getSiteUrl();
  const cover = project.images[0];
  const gallery = project.images.slice(1);
  const publishedDate = project.completionDate || project.createdAt;
  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
    `Hello, I saw the project "${project.title}" (${project.location}) and I want a similar design. My plot details: `
  )}`;
  const callHref = `tel:+88${SITE_CONFIG.phone.replace(/-/g, "")}`;

  const facts = [
    { label: "Category", value: categoryLabel(project.category) },
    { label: "Location", value: project.location },
    ...(project.area
      ? [{ label: "Area", value: `${project.area.toLocaleString("en-US")} sq ft` }]
      : []),
    ...(project.stories ? [{ label: "Floors", value: project.stories }] : []),
    ...(publishedDate
      ? [
          {
            label: project.completionDate ? "Completed" : "Published",
            value: new Intl.DateTimeFormat("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
            }).format(new Date(publishedDate)),
          },
        ]
      : []),
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.title,
      description: truncate(project.description, 300),
      url: `${siteUrl}/portfolio/${project.slug}`,
      ...(cover
        ? { image: project.images.map((image) => absoluteImageUrl(image.url)) }
        : {}),
      ...(project.createdAt ? { datePublished: project.createdAt } : {}),
      ...(project.tags.length ? { keywords: project.tags.join(", ") } : {}),
      about: categoryLabel(project.category),
      contentLocation: { "@type": "Place", name: project.location },
      creator: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: siteUrl,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: "Portfolio",
          item: `${siteUrl}/portfolio`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: project.title,
          item: `${siteUrl}/portfolio/${project.slug}`,
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen w-full bg-[#fbfaf6] text-[#16233c]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[radial-gradient(720px_420px_at_88%_-10%,rgba(233,166,58,0.28),transparent_60%),linear-gradient(160deg,#0B2A4A,#081a30_62%)] text-white">
        <div className="relative mx-auto max-w-[1180px] px-5 pb-10 pt-8 sm:px-8 lg:px-12 lg:pb-12">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-[13px] font-semibold text-[#a9bedd]"
          >
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/portfolio" className="transition hover:text-white">
              Portfolio
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#f6c15c]">{project.title}</span>
          </nav>

          <p className="mt-6 inline-flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#f6c15c]">
            <span className="h-0.5 w-8 bg-[#e9a63a]" aria-hidden="true" />
            {categoryLabel(project.category)}
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-[44px]">
            {project.title}
          </h1>
          <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold text-[#b9cbe6]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[#f6c15c]" /> {project.location}
            </span>
            {project.area ? (
              <span className="inline-flex items-center gap-1.5">
                <Ruler className="h-4 w-4 text-[#f6c15c]" />
                {project.area.toLocaleString("en-US")} sq ft
              </span>
            ) : null}
            {project.stories ? (
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="h-4 w-4 text-[#f6c15c]" /> {project.stories}
              </span>
            ) : null}
            {publishedDate ? (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#f6c15c]" />
                {new Intl.DateTimeFormat("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                }).format(new Date(publishedDate))}
              </span>
            ) : null}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-br from-[#f6c15c] to-[#e9a63a] px-6 text-sm font-extrabold text-[#1a1206] transition hover:brightness-105"
            >
              <MessageCircle className="h-4 w-4" /> I want a similar design — WhatsApp{" "}
              {SITE_CONFIG.phoneSecondary}
            </a>
            <a
              href={callHref}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#35507e] px-6 text-sm font-extrabold text-[#dbe7fa] transition hover:bg-white/10"
            >
              <Phone className="h-4 w-4" /> Call {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </section>

      {/* Cover + facts */}
      <section className="mx-auto grid max-w-[1180px] gap-5 px-5 pt-10 sm:px-8 lg:grid-cols-[1.5fr_0.9fr] lg:px-12">
        <div className="relative min-h-[260px] overflow-hidden rounded-[22px] border border-[#e4e0d4] bg-[#dfe6f2] shadow-[0_10px_30px_rgba(18,35,66,0.08)] sm:min-h-[420px]">
          {cover ? (
            <ProjectPhoto
              image={cover}
              title={project.title}
              sizes="(max-width: 1024px) 100vw, 720px"
              priority
              width={1200}
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#eef1f7] text-[#5c6b85]">
              <Building2 className="h-11 w-11" />
              <span className="text-xs font-bold">No project photo published</span>
            </div>
          )}
          {project.stories && (
            <span className="absolute right-4 top-4 rounded-full bg-[#e9a63a] px-3 py-1 text-xs font-extrabold text-[#1a1206]">
              {project.stories}
            </span>
          )}
        </div>

        <div className="rounded-[22px] border border-[#e4e0d4] bg-white p-6 shadow-[0_10px_30px_rgba(18,35,66,0.06)]">
          <h2 className="font-heading text-xl font-extrabold text-[#0B2A4A]">
            Project details
          </h2>
          <dl className="mt-4 divide-y divide-[#efe9da]">
            {facts.map((fact) => (
              <div key={fact.label} className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#5c6b85]">
                  {fact.label}
                </dt>
                <dd className="text-right text-sm font-bold text-[#16233c]">{fact.value}</dd>
              </div>
            ))}
          </dl>
          {project.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#eef3fa] px-3 py-1 text-xs font-bold text-[#0B2A4A]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
          <div className="mt-6 grid gap-2.5">
            <Link
              href="/services/house-plan-design"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#0B2A4A] px-5 text-sm font-extrabold text-white transition hover:bg-[#123a66]"
            >
              House Plan Design <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#e4e0d4] px-5 text-sm font-extrabold text-[#0B2A4A] transition hover:border-[#e9a63a]"
            >
              All Services
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#e4e0d4] px-5 text-sm font-extrabold text-[#0B2A4A] transition hover:border-[#e9a63a]"
            >
              Contact Us
            </Link>
          </div>
          <p className="mt-4 text-[13px] leading-relaxed text-[#5c6b85]">
            Want something similar on your plot — anywhere in Bangladesh, or from
            abroad? Free consultation on WhatsApp. Fee: Contractual.
          </p>
        </div>
      </section>

      {/* Description */}
      {project.description.trim() && (
        <section className="mx-auto max-w-[1180px] px-5 pt-8 sm:px-8 lg:px-12">
          <div className="rounded-[22px] border border-[#e4e0d4] bg-white p-6 shadow-[0_10px_30px_rgba(18,35,66,0.06)] sm:p-8">
            <h2 className="font-heading text-2xl font-extrabold text-[#0B2A4A]">
              About this project
            </h2>
            {project.description
              .split(/\n{2,}/)
              .map((paragraph) => paragraph.trim())
              .filter(Boolean)
              .map((paragraph) => (
                <p
                  key={paragraph.slice(0, 64)}
                  className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#3d4c66]"
                >
                  {paragraph}
                </p>
              ))}
          </div>
        </section>
      )}

      {/* Gallery */}
      {gallery.length > 0 && (
        <section className="mx-auto max-w-[1180px] px-5 pt-10 sm:px-8 lg:px-12">
          <h2 className="font-heading text-2xl font-extrabold text-[#0B2A4A]">
            Project gallery
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((image) => (
              <figure
                key={image.url}
                className="relative h-[240px] overflow-hidden rounded-[18px] border border-[#e4e0d4] bg-[#dfe6f2]"
              >
                <ProjectPhoto
                  image={image}
                  title={project.title}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                  width={800}
                />
                {image.isBefore && (
                  <span className="absolute left-3 top-3 rounded-full bg-[#081428]/85 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#f6c15c]">
                    Before
                  </span>
                )}
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Related projects */}
      {related.length > 0 && (
        <section className="mx-auto max-w-[1180px] px-5 pt-10 sm:px-8 lg:px-12">
          <h2 className="font-heading text-2xl font-extrabold text-[#0B2A4A]">
            Related projects
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => {
              const itemCover = item.images[0];
              return (
                <Link
                  key={item.slug}
                  href={`/portfolio/${item.slug}`}
                  className="group overflow-hidden rounded-[18px] border border-[#e4e0d4] bg-white shadow-[0_10px_30px_rgba(18,35,66,0.05)] transition hover:border-[#e9a63a]"
                >
                  <span className="relative block h-[200px] bg-[#dfe6f2]">
                    {itemCover ? (
                      <ProjectPhoto
                        image={itemCover}
                        title={item.title}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                        width={640}
                      />
                    ) : (
                      <span className="absolute inset-0 flex items-center justify-center bg-[#eef1f7] text-[#5c6b85]">
                        <Building2 className="h-9 w-9" />
                      </span>
                    )}
                    <span className="absolute left-3 top-3 rounded-full bg-[#081428]/85 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#f6c15c]">
                      {categoryLabel(item.category)}
                    </span>
                  </span>
                  <span className="block p-5">
                    <span className="flex items-start justify-between gap-3 font-heading text-[17px] font-extrabold leading-snug text-[#16233c]">
                      {item.title}
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#b97c1e] transition group-hover:translate-x-0.5" />
                    </span>
                    <span className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-[#5c6b85]">
                      <MapPin className="h-4 w-4 text-[#b97c1e]" /> {item.location}
                      {item.stories ? ` · ${item.stories}` : ""}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="mx-auto max-w-[1180px] px-5 pb-16 pt-10 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden rounded-[26px] bg-[radial-gradient(560px_300px_at_100%_0,rgba(233,166,58,0.32),transparent_60%),linear-gradient(150deg,#0B2A4A,#081a30_65%)] px-6 py-10 text-white sm:px-10">
          <h2 className="max-w-xl font-heading text-3xl font-extrabold leading-tight">
            Inspired by this project? Let&apos;s design yours.
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#b9cbe6]">
            Send your plot measurement on WhatsApp for a free consultation —
            from anywhere in Bangladesh, or from abroad if you are building back
            home. Pricing is contractual, agreed clearly before work begins,
            with an advance to start and no hidden charges.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-br from-[#f6c15c] to-[#e9a63a] px-6 text-sm font-extrabold text-[#1a1206] transition hover:brightness-105"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp {SITE_CONFIG.phoneSecondary}
            </a>
            <a
              href={callHref}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#35507e] px-6 text-sm font-extrabold text-[#dbe7fa] transition hover:bg-white/10"
            >
              <Phone className="h-4 w-4" /> Call {SITE_CONFIG.phone}
            </a>
            <Link
              href="/portfolio"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#35507e] px-6 text-sm font-extrabold text-[#dbe7fa] transition hover:bg-white/10"
            >
              All Projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
