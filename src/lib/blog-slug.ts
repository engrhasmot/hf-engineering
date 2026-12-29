import { slugify } from "@/lib/utils";

/**
 * Blog URL slug rules.
 *
 * A slug may be supplied explicitly from the admin form so a Bangla
 * title can keep a clean display title while the URL stays English
 * kebab-case (for example title "বাড়ি বানাতে কত টাকা লাগবে" with
 * slug "bari-banate-koto-taka-lagbe"). When no slug is supplied the
 * previous behaviour is preserved: slugify the title, including the
 * deterministic Bangla-only fallback inside slugify().
 */
export const BLOG_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const BLOG_SLUG_MAX_LENGTH = 120;

export function normalizeBlogSlug(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const slug = value.trim().toLowerCase();
  return slug ? slug : undefined;
}

export function isValidBlogSlug(slug: string): boolean {
  return slug.length <= BLOG_SLUG_MAX_LENGTH && BLOG_SLUG_PATTERN.test(slug);
}

export const BLOG_SLUG_ERROR =
  "Slug must be English kebab-case: lowercase letters, numbers and single hyphens only (max 120 characters)";

/** Create: explicit slug wins, otherwise derive from the title. */
export function resolveCreateBlogSlug(title: string, explicitSlug?: unknown): string {
  return normalizeBlogSlug(explicitSlug) ?? slugify(title);
}

/**
 * Update: an explicitly supplied slug is used as-is (the caller
 * validates it); when the slug field is absent or blank the existing
 * slug is preserved, so cleaning up a display title never changes
 * the published URL.
 */
export function resolveUpdateBlogSlug(existingSlug: string, explicitSlug?: unknown): string {
  return normalizeBlogSlug(explicitSlug) ?? existingSlug;
}
