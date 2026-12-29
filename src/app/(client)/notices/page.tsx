"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import {
  Bell, Search, Pin, Flame, AlertTriangle, Share2, Phone,
  Loader2, X, RefreshCw, ChevronRight, CalendarDays,
} from "lucide-react";
import { format } from "date-fns";
import { bn as bnLocale } from "date-fns/locale";
import SEOHead from "@/components/shared/SEOHead";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";
import { bengaliNumber } from "@/lib/constants";
import InternalLinkSection from "@/components/seo/InternalLinks";
import { CLIENT_HELP_LINKS } from "@/lib/internal-links";

interface NoticeItem {
  _id: string;
  title: string;
  content: string;
  category: "holiday" | "engineering_tips" | "regulatory" | "offer" | "general";
  priority: "urgent" | "important" | "normal";
  isPinned: boolean;
  publishedAt?: string;
  author?: string;
  createdAt?: string;
}

const CATEGORIES = [
  { id: "all", labelEn: "All Notices", labelBn: "সব নোটিশ" },
  { id: "regulatory", labelEn: "Municipality & Government Rules", labelBn: "পৌরসভা ও সরকারি নিয়ম" },
  { id: "engineering_tips", labelEn: "Site Tips & Warnings", labelBn: "সাইট টিপস ও সতর্কতা" },
  { id: "general", labelEn: "General Notices", labelBn: "সাধারণ নোটিশ" },
  { id: "holiday", labelEn: "Holiday List", labelBn: "ছুটির তালিকা" },
  { id: "offer", labelEn: "Special Offers", labelBn: "বিশেষ অফার" },
] as const;

function safeDate(d: string | undefined, locale: "en" | "bn") {
  if (!d) return null;
  const obj = new Date(d);
  return isNaN(obj.getTime())
    ? null
    : format(obj, "dd MMMM yyyy", locale === "bn" ? { locale: bnLocale } : undefined);
}

function PriorityBadge({ priority }: { priority: NoticeItem["priority"] }) {
  const { tr } = useLanguage();
  if (priority === "urgent")
    return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-600 text-white text-[9px] font-extrabold uppercase tracking-wide"><Flame className="w-3 h-3" /> {tr("Urgent", "জরুরি")}</span>;
  if (priority === "important")
    return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[9px] font-extrabold uppercase tracking-wide"><AlertTriangle className="w-3 h-3" /> {tr("Important", "গুরুত্বপূর্ণ")}</span>;
  return <span className="inline-flex px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 text-[9px] font-extrabold uppercase tracking-wide">{tr("Normal", "সাধারণ")}</span>;
}

export default function PublicNoticesPage() {
  const { locale, tr } = useLanguage();
  const catLabel = (id: string) => {
    const cat = CATEGORIES.find((c) => c.id === id);
    return cat ? tr(cat.labelEn, cat.labelBn) : id;
  };
  const num = (n: number) => (locale === "bn" ? bengaliNumber(n) : n);
  const [notices, setNotices] = useState<NoticeItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selected, setSelected] = useState<NoticeItem | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("/api/notices?audience=public", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!Array.isArray(data?.notices)) throw new Error("Unexpected response");
      const sorted = [...data.notices].sort((a, b) => {
        if (!!b.isPinned !== !!a.isPinned) return b.isPinned ? 1 : -1;
        return new Date(b.publishedAt || b.createdAt || 0).getTime()
          - new Date(a.publishedAt || a.createdAt || 0).getTime();
      });
      setNotices(sorted);
    } catch {
      setNotices([]);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return notices.filter((n) =>
      (activeCategory === "all" || n.category === activeCategory) &&
      (!q || n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q))
    );
  }, [notices, search, activeCategory]);

  const countFor = (id: string) =>
    id === "all" ? notices.length : notices.filter((n) => n.category === id).length;

  const shareHref = (n: NoticeItem) =>
    `https://wa.me/?text=${encodeURIComponent(`${n.title}\n\n${n.content}\n\n— ${tr("HF Engineering", "এইচএফ ইঞ্জিনিয়ারিং")}\nhttps://hf-engineering.vercel.app/notices`)}`;

  return (
    <div className="flex-1 bg-slate-50 pb-10">
      <SEOHead
        title={tr("Notices & Updates", "নোটিশ ও আপডেট")}
        description={tr(
          "Official notices, regulatory updates, site guidance, holidays and offers published by HF Engineering — pinned first, then newest.",
          "এইচএফ ইঞ্জিনিয়ারিং প্রকাশিত অফিসিয়াল নোটিশ, নিয়মকানুনের আপডেট, সাইট নির্দেশনা, ছুটি ও অফার — পিন করা আগে, তারপর নতুনগুলো।"
        )}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#071626] via-[#0B2A4A] to-[#071626] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <p className="text-[11px] font-extrabold tracking-[0.18em] uppercase text-amber-400 flex items-center gap-1.5">
            <Bell className="w-3.5 h-3.5" /> {tr("HF Engineering", "এইচএফ ইঞ্জিনিয়ারিং")}
          </p>
          <h1 className="text-xl sm:text-3xl font-black font-heading tracking-tight mt-1.5">{tr("Notices & Updates", "নোটিশ ও আপডেট")}</h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mt-2 leading-relaxed">
            {tr(
              "Official notices, regulatory updates, site guidance, holidays and offers — published by HF Engineering, newest first.",
              "অফিসিয়াল নোটিশ, নিয়মকানুনের আপডেট, সাইট নির্দেশনা, ছুটি ও অফার — এইচএফ ইঞ্জিনিয়ারিং প্রকাশিত, নতুনগুলো আগে।"
            )}
          </p>
          <div className="flex flex-wrap gap-1.5 mt-3.5 text-[11px] font-semibold">
            {[tr("Pinned notices first", "পিন করা নোটিশ আগে"), tr("Then newest published", "তারপর নতুন প্রকাশিত"), tr("Public notices only", "শুধু পাবলিক নোটিশ")].map((t) => (
              <span key={t} className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-slate-100">{t}</span>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-5">
        {/* Search + categories */}
        <div className="relative max-w-xl">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="search" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder={tr("Search notices", "নোটিশ খুঁজুন")} aria-label={tr("Search notices", "নোটিশ খুঁজুন")}
            className="w-full h-10 pl-9 pr-3 rounded-xl bg-white border border-slate-200 shadow-xs text-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30"
          />
        </div>
        <div className="flex gap-1.5 mt-3 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
          {CATEGORIES.map((cat) => (
            <button key={cat.id} onClick={() => setActiveCategory(cat.id)} aria-pressed={activeCategory === cat.id}
              className={`shrink-0 px-3 py-1.5 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-[#0B2A4A] text-white shadow-sm"
                  : "bg-white border border-slate-200 text-slate-600 hover:border-amber-400/60 hover:text-slate-900"
              }`}>
              {tr(cat.labelEn, cat.labelBn)}
              {!loading && !error && <span className={activeCategory === cat.id ? "text-amber-400" : "text-slate-400"}> · {num(countFor(cat.id))}</span>}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-[1.6fr_1fr] gap-4 items-start mt-4">
          {/* List / states */}
          <section aria-live="polite">
            {loading ? (
              <div className="space-y-2" aria-label={tr("Loading notices", "নোটিশ লোড হচ্ছে")}>
                {[0, 1, 2].map((i) => (
                  <div key={i} className="bg-white rounded-2xl border border-slate-200 p-4 animate-pulse">
                    <div className="h-3 w-28 bg-slate-200 rounded" />
                    <div className="h-4 w-3/4 bg-slate-200 rounded mt-2.5" />
                    <div className="h-3 w-full bg-slate-100 rounded mt-2" />
                    <div className="h-3 w-2/3 bg-slate-100 rounded mt-1.5" />
                  </div>
                ))}
                <p className="text-[11px] text-slate-400 flex items-center gap-1.5 pt-1">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-600" /> {tr("Loading published notices…", "প্রকাশিত নোটিশ লোড হচ্ছে…")}
                </p>
              </div>
            ) : error ? (
              <div className="bg-white rounded-2xl border border-rose-200 p-6 text-center">
                <Bell className="w-9 h-9 text-rose-300 mx-auto" />
                <h2 className="text-sm font-extrabold text-slate-900 mt-2.5">{tr("Notices could not be loaded", "নোটিশ লোড করা যায়নি")}</h2>
                <p className="text-[11px] text-slate-500 mt-1 max-w-sm mx-auto leading-relaxed">
                  {tr(
                    "Something went wrong while loading the notice board. No notices are shown rather than out-of-date ones — please try again.",
                    "নোটিশ বোর্ড লোড করতে সমস্যা হয়েছে। পুরনো নোটিশ দেখানোর বদলে কিছুই দেখানো হচ্ছে না — আবার চেষ্টা করুন।"
                  )}
                </p>
                <button onClick={load}
                  className="mt-3.5 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B2A4A] hover:bg-[#123a63] text-white text-xs font-bold transition-colors cursor-pointer">
                  <RefreshCw className="w-3.5 h-3.5 text-amber-400" /> {tr("Try again", "আবার চেষ্টা করুন")}
                </button>
              </div>
            ) : notices.length === 0 ? (
              <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-6 text-center">
                <Bell className="w-9 h-9 text-slate-300 mx-auto" />
                <h2 className="text-sm font-extrabold text-slate-900 mt-2.5">{tr("No notices published yet", "এখনো কোনো নোটিশ প্রকাশিত হয়নি")}</h2>
                <p className="text-[11px] text-slate-500 mt-1 max-w-sm mx-auto leading-relaxed">
                  {tr(
                    "There are no public notices on the board right now. New notices will appear here as soon as they are published.",
                    "এখন বোর্ডে কোনো পাবলিক নোটিশ নেই। নতুন নোটিশ প্রকাশিত হলেই এখানে দেখা যাবে।"
                  )}
                </p>
              </div>
            ) : filtered.length === 0 ? (
              <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-6 text-center">
                <Search className="w-9 h-9 text-slate-300 mx-auto" />
                <h2 className="text-sm font-extrabold text-slate-900 mt-2.5">{tr("No matching notices", "মিলে যাওয়া নোটিশ নেই")}</h2>
                <p className="text-[11px] text-slate-500 mt-1">{tr("Nothing matches this search and category.", "এই খোঁজা ও ক্যাটাগরির সঙ্গে কিছু মেলেনি।")}</p>
                <button onClick={() => { setSearch(""); setActiveCategory("all"); }}
                  className="mt-3.5 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B2A4A] hover:bg-[#123a63] text-white text-xs font-bold transition-colors cursor-pointer">
                  <RefreshCw className="w-3.5 h-3.5 text-amber-400" /> {tr("Clear search & filter", "খোঁজা ও ফিল্টার মুছে ফেলুন")}
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                {filtered.map((n) => {
                  const date = safeDate(n.publishedAt || n.createdAt, locale);
                  return (
                    <article key={n._id}
                      className={`bg-white rounded-2xl border shadow-xs p-4 transition-colors hover:border-amber-400/60 ${
                        n.isPinned ? "border-amber-400/70 ring-1 ring-amber-400/30" : "border-slate-200"
                      }`}>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {n.isPinned && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#0B2A4A] text-amber-400 text-[9px] font-extrabold uppercase tracking-wide">
                            <Pin className="w-3 h-3" /> {tr("Pinned", "পিন করা")}
                          </span>
                        )}
                        <span className="px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-bold">{catLabel(n.category)}</span>
                        <PriorityBadge priority={n.priority} />
                      </div>
                      <h2 className="text-sm sm:text-base font-extrabold font-heading text-slate-900 leading-snug mt-2">{n.title}</h2>
                      <p className="text-xs text-slate-500 leading-relaxed mt-1 line-clamp-2 whitespace-pre-line">{n.content}</p>
                      <div className="flex flex-wrap items-center justify-between gap-2 mt-3 pt-2.5 border-t border-slate-100">
                        <span className="text-[11px] text-slate-400 flex items-center gap-1">
                          {date && <><CalendarDays className="w-3.5 h-3.5" /> {date} · </>}{tr("Public notice", "পাবলিক নোটিশ")}
                        </span>
                        <span className="flex items-center gap-3">
                          <a href={shareHref(n)} target="_blank" rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 hover:underline">
                            <Share2 className="w-3.5 h-3.5" /> {tr("Share", "শেয়ার করুন")}
                          </a>
                          <button onClick={() => setSelected(n)}
                            className="inline-flex items-center gap-0.5 text-[11px] font-extrabold text-[#0B2A4A] hover:text-amber-700 cursor-pointer">
                            {tr("Read notice", "নোটিশটি পড়ুন")} <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* Sidebar */}
          <aside className="space-y-3 lg:sticky lg:top-28">
            <section className="bg-white border border-slate-200 rounded-2xl shadow-xs p-4 hidden lg:block">
              <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">{tr("Categories", "ক্যাটাগরি")}</h2>
              <div className="mt-2 space-y-1">
                {CATEGORIES.map((cat) => (
                  <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
                    className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      activeCategory === cat.id ? "bg-[#0B2A4A] text-white" : "text-slate-600 hover:bg-slate-50"
                    }`}>
                    <span className="text-left">{tr(cat.labelEn, cat.labelBn)}</span>
                    {!loading && !error && <span className={activeCategory === cat.id ? "text-amber-400" : "text-slate-400"}>{num(countFor(cat.id))}</span>}
                  </button>
                ))}
              </div>
              <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mt-4">{tr("Priority", "অগ্রাধিকার")}</h2>
              <ul className="mt-2 space-y-1.5 text-[11px] text-slate-500">
                <li className="flex items-center gap-2"><PriorityBadge priority="urgent" /> {tr("Needs attention right away.", "এখনই মনোযোগ দেওয়া দরকার।")}</li>
                <li className="flex items-center gap-2"><PriorityBadge priority="important" /> {tr("Please read before your next step.", "পরের ধাপের আগে পড়ে নিন।")}</li>
                <li className="flex items-center gap-2"><PriorityBadge priority="normal" /> {tr("General information.", "সাধারণ তথ্য।")}</li>
              </ul>
            </section>

            <section className="bg-[#0B2A4A] text-white rounded-2xl shadow-sm p-4">
              <h2 className="text-sm font-extrabold font-heading">{tr("Questions about a notice?", "নোটিশ নিয়ে প্রশ্ন আছে?")}</h2>
              <p className="text-[11px] text-slate-300 leading-relaxed mt-1">
                {tr("Message or call us — we will explain what it means for your project.", "বার্তা পাঠান বা কল করুন — আপনার প্রজেক্টের জন্য এর অর্থ বুঝিয়ে বলব।")}
              </p>
              <a href="https://wa.me/8801778506500" target="_blank" rel="noopener noreferrer"
                className="mt-3 w-full py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-extrabold flex items-center justify-center gap-2 transition-colors">
                <WhatsAppIcon className="w-4 h-4" /> WhatsApp · 01778-506500
              </a>
              <a href="tel:+8801631186218"
                className="mt-2 w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold flex items-center justify-center gap-2 transition-colors">
                <Phone className="w-3.5 h-3.5 text-amber-400" /> {tr("Call", "কল করুন")} · 01631-186218
              </a>
            </section>
          </aside>
        </div>
      </div>

      {/* Detail modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setSelected(null)} role="dialog" aria-modal="true" aria-label={selected.title}>
          <div className="relative bg-white w-full max-w-lg max-h-[88vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl shadow-2xl p-5"
            onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setSelected(null)} aria-label={tr("Close notice", "নোটিশ বন্ধ করুন")}
              className="absolute top-3 right-3 p-1.5 rounded-full text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer">
              <X className="w-5 h-5" />
            </button>
            <div className="flex flex-wrap items-center gap-1.5 pr-8">
              {selected.isPinned && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#0B2A4A] text-amber-400 text-[9px] font-extrabold uppercase tracking-wide">
                  <Pin className="w-3 h-3" /> {tr("Pinned", "পিন করা")}
                </span>
              )}
              <span className="px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-bold">{catLabel(selected.category)}</span>
              <PriorityBadge priority={selected.priority} />
            </div>
            <h2 className="text-base sm:text-lg font-extrabold font-heading text-slate-900 leading-snug mt-2.5 pr-6">{selected.title}</h2>
            <p className="text-[11px] text-slate-400 mt-1.5 flex flex-wrap items-center gap-x-2">
              {safeDate(selected.publishedAt || selected.createdAt, locale) && <span>{safeDate(selected.publishedAt || selected.createdAt, locale)}</span>}
              <span>{tr("Public notice", "পাবলিক নোটিশ")}</span>
              {selected.author && <span>· {selected.author}</span>}
            </p>
            <p className="text-[13px] text-slate-700 whitespace-pre-line leading-relaxed bg-slate-50 border border-slate-100 rounded-xl p-3.5 mt-3.5">
              {selected.content}
            </p>
            <div className="grid grid-cols-2 gap-2 mt-4">
              <a href={shareHref(selected)} target="_blank" rel="noreferrer"
                className="py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors">
                <Share2 className="w-3.5 h-3.5" /> {tr("Share on WhatsApp", "WhatsApp-এ শেয়ার করুন")}
              </a>
              <button onClick={() => setSelected(null)}
                className="py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer">
                {tr("Close", "বন্ধ করুন")}
              </button>
            </div>
          </div>
        </div>
      )}
      <InternalLinkSection title="Helpful pages" titleBn="দরকারি পেজ" links={CLIENT_HELP_LINKS} />
    </div>
  );
}
