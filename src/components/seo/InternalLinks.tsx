"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { InternalLinkItem } from "@/lib/internal-links";
import { useLanguage } from "@/context/LanguageContext";

/**
 * Shared internal-linking section (SEO, add-only). Compact navy/amber
 * cards. Anchor language follows the BN/ENG toggle; forceLocale pins
 * it on /bn and service landing pages.
 */
export default function InternalLinkSection({
  title,
  titleBn,
  intro,
  introBn,
  links,
  excludeHref,
  excludeHrefs,
  forceLocale,
}: {
  title: string;
  titleBn?: string;
  intro?: string;
  introBn?: string;
  links: InternalLinkItem[];
  /** Hide the link that points to the current page. */
  excludeHref?: string;
  excludeHrefs?: string[];
  forceLocale?: "en" | "bn";
}) {
  const { locale } = useLanguage();
  const lang = forceLocale ?? locale;
  const excluded = new Set([excludeHref, ...(excludeHrefs ?? [])].filter(Boolean));
  const seen = new Set<string>();
  const items = links.filter((link) => {
    if (excluded.has(link.href) || seen.has(link.href)) return false;
    seen.add(link.href);
    return true;
  });
  if (items.length === 0) return null;
  const heading = lang === "bn" ? (titleBn ?? title) : title;
  const introText = lang === "bn" ? (introBn ?? intro) : intro;
  return (
    <section
      aria-label={heading}
      className="mx-auto w-full max-w-[1180px] px-5 pb-14 pt-10 sm:px-8 lg:px-12"
    >
      <h2 className="font-heading text-2xl font-extrabold text-[#0B2A4A]">
        {heading}
      </h2>
      {introText ? (
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#5c6b85]">
          {introText}
        </p>
      ) : null}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((link) => {
          const label = lang === "bn" ? (link.labelBn ?? link.label) : link.label;
          const desc = lang === "bn" ? (link.descBn ?? link.desc) : link.desc;
          return (
            <Link
              key={link.href}
              href={link.href}
              className="group rounded-[18px] border border-[#e4e0d4] bg-white p-4 shadow-[0_10px_30px_rgba(18,35,66,0.05)] transition hover:border-[#e9a63a]"
            >
              <span className="flex items-start justify-between gap-3 text-[15px] font-extrabold leading-snug text-[#16233c]">
                {label}
                <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#b97c1e] transition group-hover:translate-x-0.5" />
              </span>
              {desc ? (
                <span className="mt-1.5 block text-sm leading-relaxed text-[#5c6b85]">
                  {desc}
                </span>
              ) : null}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
