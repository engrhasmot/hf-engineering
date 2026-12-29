"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Home,
  Wrench,
  Languages,
  Newspaper,
  Building2,
  Calculator,
  Search,
  ArrowRight,
  Map as MapIcon,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { SitemapGroup } from "@/lib/sitemap-pages";

export interface SitemapItem {
  path: string;
  titleEn: string;
  titleBn: string;
  group: SitemapGroup;
}

const GROUPS: {
  key: SitemapGroup;
  en: string;
  bn: string;
  icon: typeof Home;
}[] = [
  { key: "main", en: "Main Pages", bn: "প্রধান পেজ", icon: Home },
  { key: "services", en: "Services", bn: "সেবাসমূহ", icon: Wrench },
  { key: "bangla", en: "Bangla Pages", bn: "বাংলা পেজ", icon: Languages },
  { key: "blog", en: "Blog & Guides", bn: "ব্লগ ও গাইড", icon: Newspaper },
  { key: "projects", en: "Projects", bn: "প্রজেক্ট", icon: Building2 },
  { key: "tools", en: "Calculators & Tools", bn: "ক্যালকুলেটর ও টুলস", icon: Calculator },
];

export default function SitemapClient({ items }: { items: SitemapItem[] }) {
  const { tr } = useLanguage();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.titleEn.toLowerCase().includes(q) ||
        i.titleBn.toLowerCase().includes(q) ||
        i.path.toLowerCase().includes(q)
    );
  }, [items, query]);

  return (
    <main className="bg-[#f4f7fc]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0b1f3f] text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-500/15 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-10 text-center sm:px-6 sm:py-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-400">
            <MapIcon className="h-3.5 w-3.5" />
            {tr("Sitemap", "সাইটম্যাপ")}
          </span>
          <h1 className="mt-4 text-2xl font-extrabold sm:text-4xl">
            {tr("All Pages in One Place", "সব পেজ এক জায়গায়")}
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
            {tr(
              `Browse all ${items.length} pages — services, Bangla pages, blog guides, projects and calculators.`,
              `মোট ${items.length}টি পেজ দেখুন — সেবা, বাংলা পেজ, ব্লগ গাইড, প্রজেক্ট ও ক্যালকুলেটর।`
            )}
          </p>
          <div className="relative mx-auto mt-6 max-w-xl">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={tr("Search a page…", "পেজ খুঁজুন…")}
              aria-label={tr("Search a page", "পেজ খুঁজুন")}
              className="w-full rounded-xl border border-white/15 bg-white py-3 pl-10 pr-4 text-sm text-slate-800 shadow-lg outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-amber-500"
            />
          </div>
        </div>
      </section>

      {/* Grouped links */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        {filtered.length === 0 ? (
          <p className="py-10 text-center text-sm text-slate-500">
            {tr(
              "No page matches your search.",
              "আপনার খোঁজের সাথে কোনো পেজ মিলল না।"
            )}
          </p>
        ) : (
          <div className="grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3">
            {GROUPS.map(({ key, en, bn, icon: Icon }) => {
              const groupItems = filtered.filter((i) => i.group === key);
              if (groupItems.length === 0) return null;
              return (
                <div
                  key={key}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                  <h2 className="flex items-center gap-2.5 border-b border-slate-100 bg-[#0b1f3f]/[0.03] px-4 py-3 text-sm font-extrabold text-[#0b1f3f]">
                    <span className="grid h-7 w-7 place-items-center rounded-lg bg-amber-500/15">
                      <Icon className="h-4 w-4 text-amber-600" />
                    </span>
                    {tr(en, bn)}
                    <span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-500">
                      {groupItems.length}
                    </span>
                  </h2>
                  <ul className="divide-y divide-slate-50">
                    {groupItems.map((item) => (
                      <li key={item.path}>
                        <Link
                          href={item.path}
                          className="group flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium leading-snug text-slate-700 transition-colors hover:bg-amber-50 hover:text-[#0b1f3f]"
                        >
                          <span className="min-w-0 flex-1 break-words">
                            {tr(item.titleEn, item.titleBn)}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:text-amber-600" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        )}

        <p className="mt-8 text-center text-xs text-slate-400">
          {tr(
            "Looking for the XML sitemap for search engines?",
            "সার্চ ইঞ্জিনের জন্য XML সাইটম্যাপ খুঁজছেন?"
          )}{" "}
          <a
            href="/sitemap.xml"
            className="font-semibold text-slate-500 underline decoration-slate-300 underline-offset-2 hover:text-amber-600"
          >
            sitemap.xml
          </a>
        </p>
      </section>
    </main>
  );
}
