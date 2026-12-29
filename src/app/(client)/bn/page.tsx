import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG, getSiteUrl } from "@/lib/constants";
import { whatsappLeadHref } from "@/lib/lead-source";
import { generateSEOMeta } from "@/lib/seo";
import { SEO_LANDINGS } from "@/lib/seo-landings";
import InternalLinkSection from "@/components/seo/InternalLinks";
import { BN_BLOG_LINKS } from "@/lib/internal-links";

/**
 * Bangla landing index (/bn): বাড়ির নকশা, বাড়ি বানাতে কত টাকা লাগবে,
 * প্রবাসীদের বাড়ির ডিজাইনসহ সব বাংলা সেবা পেজের তালিকা।
 * Target: clients across Bangladesh and expatriate Bangladeshis.
 */

const TITLE = "বাংলা সেবা — বাড়ির নকশা, ডুপ্লেক্স ও প্রবাসীদের বাড়ির ডিজাইন";
const DESCRIPTION =
  "সারা বাংলাদেশ ও প্রবাসী বাংলাদেশিদের জন্য বাংলা সেবা পেজ: বাড়ির নকশা, ডুপ্লেক্স বাড়ির ডিজাইন, বাড়ি বানাতে কত টাকা লাগবে (BOQ হিসাব), বাড়ির 3D ডিজাইন, মাটি পরীক্ষা, রাজউক প্ল্যান জমা। WhatsApp 01778-506500। Fee: Contractual।";

export function generateMetadata(): Metadata {
  const siteUrl = getSiteUrl();
  const meta = generateSEOMeta({
    title: TITLE,
    description: DESCRIPTION,
    path: "/bn",
  });
  return {
    ...meta,
    keywords: [
      "বাড়ির নকশা",
      "বাড়ি বানাতে কত টাকা লাগবে",
      "ডুপ্লেক্স বাড়ির ডিজাইন",
      "প্রবাসীদের বাড়ির ডিজাইন",
      "রাজউক প্ল্যান জমা",
      "BOQ হিসাব",
      "রড সিমেন্টের হিসাব",
      "বাড়ির 3D ডিজাইন",
      "মাটি পরীক্ষা",
      "barir naksha",
      "bari banate koto taka lagbe",
      "৩ কাঠা জমিতে বাড়ির নকশা",
      "ছোট জমিতে বাড়ির নকশা",
      "গ্রামের বাড়ির ডিজাইন",
      "দুই তলা বাড়ি বানাতে কত টাকা লাগবে",
      "তিন তলা বাড়ি বানাতে কত টাকা লাগবে",
      "মসজিদের নকশা",
      "3 katha barir design",
      "gramer barir design",
      "mosjider naksha",
    ],
    alternates: {
      canonical: `${siteUrl}/bn`,
      languages: {
        en: `${siteUrl}/services`,
        bn: `${siteUrl}/bn`,
        "x-default": `${siteUrl}/services`,
      },
    },
    openGraph: { ...meta.openGraph, locale: "bn_BD" },
  };
}

export default function BanglaIndexPage() {
  const siteUrl = getSiteUrl();
  const whatsappHref = whatsappLeadHref(
    SITE_CONFIG.whatsapp,
    "আসসালামু আলাইকুম, আমি ফ্রি পরামর্শ চাই। আমার জমির বিবরণ: ",
    "Bangla services index"
  );
  const callHref = `tel:+88${SITE_CONFIG.phone.replace(/-/g, "")}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: TITLE,
      description: DESCRIPTION,
      url: `${siteUrl}/bn`,
      inLanguage: "bn-BD",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: SEO_LANDINGS.map((landing, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: landing.bn.h1,
          url: `${siteUrl}/bn/${landing.slug}`,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "হোম", item: siteUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: "বাংলা সেবা",
          item: `${siteUrl}/bn`,
        },
      ],
    },
  ];

  return (
    <div lang="bn" className="min-h-screen w-full bg-[#fbfaf6] text-[#16233c]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="relative overflow-hidden bg-[radial-gradient(720px_420px_at_88%_-10%,rgba(233,166,58,0.28),transparent_60%),linear-gradient(160deg,#0B2A4A,#081a30_62%)] text-white">
        <div className="relative mx-auto max-w-[1180px] px-5 pb-10 pt-8 sm:px-8 lg:px-12 lg:pb-12">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-[13px] font-semibold text-[#a9bedd]"
          >
            <Link href="/" className="transition hover:text-white">
              হোম
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#f6c15c]">বাংলা সেবা</span>
          </nav>
          <p className="mt-6 inline-flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#f6c15c]">
            <span className="h-0.5 w-8 bg-[#e9a63a]" aria-hidden="true" />
            বাড়ির নকশা · প্রবাসীদের বাড়ির ডিজাইন
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-[44px]">
            বাড়ির নকশা থেকে BOQ হিসাব — সব সেবা বাংলায়
          </h1>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-[#b9cbe6] sm:text-base">
            বাংলাদেশের যেকোনো বিভাগ বা জেলার জমির জন্য, আর প্রবাস থেকে দেশে বাড়ি
            বানানো বাংলাদেশিদের জন্য — বাড়ির নকশা, ডুপ্লেক্স বাড়ির ডিজাইন, বাড়ি
            বানাতে কত টাকা লাগবে তার BOQ হিসাব, বাড়ির 3D ডিজাইন, মাটি পরীক্ষা ও
            রাজউক প্ল্যান জমার সহায়তা। এছাড়া ৩ কাঠা ও ছোট জমিতে বাড়ির নকশা,
            গ্রামের বাড়ির ডিজাইন, দুই ও তিন তলা বাড়ি বানাতে কত টাকা লাগবে তার
            হিসাবের ধারণা এবং মসজিদের নকশা। WhatsApp-এ জমির মাপ পাঠিয়ে ফ্রি পরামর্শ
            নিন; ডিজাইন, রিভিশন ও PDF/ড্রইং ডেলিভারি অনলাইনে, পরিবারের সঙ্গে
            সমন্বয়সহ।
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-lead-source="bn-index"
              data-lead-channel="whatsapp"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-br from-[#f6c15c] to-[#e9a63a] px-6 text-sm font-extrabold text-[#1a1206] transition hover:brightness-105"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp {SITE_CONFIG.phoneSecondary}
            </a>
            <a
              href={callHref}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#35507e] px-6 text-sm font-extrabold text-[#dbe7fa] transition hover:bg-white/10"
            >
              <Phone className="h-4 w-4" /> কল {SITE_CONFIG.phone}
            </a>
            <span className="inline-flex min-h-12 items-center rounded-full border border-[#f6c15c]/50 px-5 text-sm font-extrabold text-[#f6c15c]">
              Fee: Contractual (ফি চুক্তিভিত্তিক)
            </span>
            <Link
              href="/services"
              hrefLang="en"
              className="inline-flex min-h-12 items-center gap-1.5 px-2 text-sm font-extrabold text-[#dbe7fa] underline decoration-[#e9a63a] decoration-2 underline-offset-4 transition hover:text-white"
            >
              Read in English <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-5 pb-16 pt-10 sm:px-8 lg:px-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SEO_LANDINGS.map((landing) => (
            <Link
              key={landing.slug}
              href={`/bn/${landing.slug}`}
              className="group rounded-[18px] border border-[#e4e0d4] bg-white p-5 shadow-[0_10px_30px_rgba(18,35,66,0.05)] transition hover:border-[#e9a63a]"
            >
              <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#b97c1e]">
                {landing.bn.kicker}
              </span>
              <span className="mt-2 flex items-start justify-between gap-3 font-heading text-lg font-extrabold leading-snug text-[#0B2A4A]">
                {landing.bn.h1}
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#b97c1e] transition group-hover:translate-x-0.5" />
              </span>
              <span className="mt-2 line-clamp-3 block text-sm leading-relaxed text-[#5c6b85]">
                {landing.bn.description}
              </span>
              <span className="mt-3 inline-flex rounded-full bg-[#fdf0d7] px-3 py-1 text-xs font-extrabold text-[#b97c1e]">
                Fee: Contractual
              </span>
            </Link>
          ))}
        </div>
      </section>

      <InternalLinkSection
        title="Bangla guides & calculators"
        titleBn="বাংলা গাইড ও ক্যালকুলেটর"
        links={BN_BLOG_LINKS}
        forceLocale="bn"
      />
    </div>
  );
}
