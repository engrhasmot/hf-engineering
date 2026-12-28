const MARKDOWN_IMAGE = /!\[([^\]\n]*)\]\(\s*([^\s)]+)(?:\s+["']([^"']*)["'])?\s*\)/g;

function escapeAttribute(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function isSafeImageUrl(value: string): boolean {
  const url = value.trim();
  if (!url || /[\u0000-\u0020<>"'`\\]/.test(url)) return false;

  // Site-relative uploads (for example /api/media/db-uploads/<id>) are the
  // normal blog image route. Protocol-relative URLs are intentionally excluded.
  if (url.startsWith("/") && !url.startsWith("//")) return true;

  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

/**
 * Blog content is authored as HTML in the admin editor, but project/blog
 * imports may contain Markdown image syntax. Convert only that syntax to an
 * <img>; every generated attribute is escaped and unsafe URL schemes are left
 * as inert text instead of becoming markup.
 */
export function renderBlogContent(content: string): string {
  if (!content) return "";

  return content.replace(
    MARKDOWN_IMAGE,
    (match, alt: string, rawUrl: string, title?: string) => {
      const url = rawUrl.trim();
      if (!isSafeImageUrl(url)) return match;

      const titleAttribute = title
        ? ` title="${escapeAttribute(title)}"`
        : "";

      return `<img src="${escapeAttribute(url)}" alt="${escapeAttribute(alt.trim())}"${titleAttribute} loading="lazy" decoding="async" class="my-6 h-auto w-full rounded-2xl object-cover" />`;
    },
  );
}
