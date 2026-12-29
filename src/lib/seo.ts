import { Metadata } from "next";
import { getSiteUrl } from "./constants";

interface SEOParams {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
  noIndex?: boolean;
  keywords?: string | string[];
  ogType?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  authors?: string | string[];
}

export function generateSEOMeta(params: SEOParams): Metadata {
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "HF Design & Engineering Solutions";
  const siteUrl = getSiteUrl();
  const url = params.path ? `${siteUrl}${params.path.startsWith('/') ? params.path : `/${params.path}`}` : siteUrl;
  // Default social image so every page shares with a card, even when the
  // page has no image of its own.
  const rawImage = params.ogImage || "/og-image.png";
  const ogImage = rawImage.startsWith("http://") || rawImage.startsWith("https://")
    ? rawImage
    : `${siteUrl}${rawImage.startsWith("/") ? rawImage : `/${rawImage}`}`;
  const authorList = [
    ...(params.author ? [params.author] : []),
    ...(Array.isArray(params.authors) ? params.authors : params.authors ? [params.authors] : []),
  ];

  const openGraph: Metadata["openGraph"] = params.ogType === "article"
    ? {
        type: "article",
        title: `${params.title} | ${siteName}`,
        description: params.description,
        url,
        siteName,
        locale: "en_BD",
        images: [{ url: ogImage, width: 1200, height: 630 }],
        ...(params.publishedTime ? { publishedTime: params.publishedTime } : {}),
        ...(params.modifiedTime ? { modifiedTime: params.modifiedTime } : {}),
        ...(authorList.length ? { authors: authorList } : {}),
      }
    : {
        type: "website",
        title: `${params.title} | ${siteName}`,
        description: params.description,
        url,
        siteName,
        locale: "en_BD",
        images: [{ url: ogImage, width: 1200, height: 630 }],
      };

  return {
    // Bare title: root layout template appends "| HF Design & ...".
    title: params.title,
    alternates: { canonical: url },
    description: params.description,
    ...(params.keywords ? { keywords: params.keywords } : {}),
    ...(authorList.length ? { authors: authorList.map((name) => ({ name })) } : {}),
    openGraph,
    twitter: {
      card: "summary_large_image",
      title: `${params.title} | ${siteName}`,
      description: params.description,
      images: [ogImage],
    },
    robots: params.noIndex ? "noindex, nofollow" : "index, follow",
  };
}

export function setClientMeta(params: {
  title: string;
  description?: string;
  ogImage?: string;
}) {
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "HF Design & Engineering Solutions";

  document.title = `${params.title} | ${siteName}`;

  if (params.description) {
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute("content", params.description);
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content = params.description;
      document.head.appendChild(meta);
    }

    const ogDescEl = document.querySelector('meta[property="og:description"]');
    if (ogDescEl) {
      ogDescEl.setAttribute("content", params.description);
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:description");
      meta.content = params.description;
      document.head.appendChild(meta);
    }
  }

  if (params.ogImage) {
    const ogImageEl = document.querySelector('meta[property="og:image"]');
    if (ogImageEl) {
      ogImageEl.setAttribute("content", params.ogImage);
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:image");
      meta.content = params.ogImage;
      document.head.appendChild(meta);
    }
  }

  const ogTitleEl = document.querySelector('meta[property="og:title"]');
  const fullTitle = `${params.title} | ${siteName}`;
  if (ogTitleEl) {
    ogTitleEl.setAttribute("content", fullTitle);
  } else {
    const meta = document.createElement("meta");
    meta.setAttribute("property", "og:title");
    meta.content = fullTitle;
    document.head.appendChild(meta);
  }
}
