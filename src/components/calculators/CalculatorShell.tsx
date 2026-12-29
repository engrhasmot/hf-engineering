import Link from "next/link";
import { ArrowRight, MessageCircle, Phone, TriangleAlert } from "lucide-react";
import { SITE_CONFIG, getSiteUrl } from "@/lib/constants";

/**
 * Shared server-rendered shell for the public calculator pages
 * (/far-calculator, /rod-cement-calculator): compact navy/amber hero,
 * WebApplication + FAQPage + BreadcrumbList JSON-LD, bilingual content,
 * formula + disclaimer sections, internal links and the service CTA.
 * The interactive calculator itself is passed in as children.
 */

export interface CalculatorFaq {
  qEn: string;
  aEn: string;
  qBn: string;
  aBn: string;
}

export interface CalculatorLink {
  href: string;
  labelEn: string;
  labelBn: string;
  descEn: string;
  descBn: string;
}

interface CalculatorShellProps {
  /** Route path, e.g. "/far-calculator" — used for canonical/schema URLs. */
  path: string;
  /** Analytics lead-source tag, e.g. "far-calculator". */
  leadSource: string;
  kickerEn: string;
  kickerBn: string;
  h1En: string;
  h1Bn: string;
  introEn: string;
  introBn: string;
  /** Plain-language formula lines, shown exactly as written. */
  formulas: { en: string; bn: string }[];
  disclaimerEn: string;
  disclaimerBn: string;
  faqs: CalculatorFaq[];
  related: CalculatorLink[];
  /** Generic WhatsApp opening line for the final service CTA. */
  whatsappText: string;
  children: React.ReactNode;
}

export default function CalculatorShell(props: CalculatorShellProps) {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}${props.path}`;
  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
    props.whatsappText
  )}`;
  const callHref = `tel:+88${SITE_CONFIG.phone.replace(/-/g, "")}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: props.h1En,
      alternateName: props.h1Bn,
      url,
      description: props.introEn,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web",
      inLanguage: ["en", "bn-BD"],
      isAccessibleForFree: true,
      provider: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: siteUrl,
        telephone: `+88${SITE_CONFIG.phone.replace(/-/g, "")}`,
      },
      // Service-area intent only — no office/address claim.
      areaServed: { "@type": "Country", name: "Bangladesh" },
      audience: {
        "@type": "Audience",
        audienceType:
          "Plot owners across Bangladesh and expatriate Bangladeshis (NRB) building back home",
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
          name: "Cost Estimator",
          item: `${siteUrl}/cost-estimator`,
        },
        { "@type": "ListItem", position: 3, name: props.h1En, item: url },
      ],
    },
    {
      "@type": "FAQPage",
      "@context": "https://schema.org",
      inLanguage: ["en", "bn-BD"],
      mainEntity: props.faqs.flatMap((faq) => [
        {
          "@type": "Question",
          name: faq.qEn,
          acceptedAnswer: { "@type": "Answer", text: faq.aEn },
        },
        {
          "@type": "Question",
          name: faq.qBn,
          acceptedAnswer: { "@type": "Answer", text: faq.aBn },
        },
      ]),
    },
  ];

  return (
    <div className="w-full bg-[#fbfaf6] text-[#16233c]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero — compact */}
      <section className="relative overflow-hidden bg-[radial-gradient(720px_420px_at_88%_-10%,rgba(233,166,58,0.28),transparent_60%),linear-gradient(160deg,#0B2A4A,#081a30_62%)] text-white">
        <div className="relative mx-auto max-w-[1180px] px-5 pb-8 pt-6 sm:px-8 lg:px-12">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-[13px] font-semibold text-[#a9bedd]"
          >
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/cost-estimator" className="transition hover:text-white">
              Cost Estimator
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#f6c15c]">{props.h1En}</span>
          </nav>

          <p className="mt-5 inline-flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#f6c15c]">
            <span className="h-0.5 w-8 bg-[#e9a63a]" aria-hidden="true" />
            {props.kickerEn} · {props.kickerBn}
          </p>
          <h1 className="mt-2.5 max-w-3xl font-heading text-[28px] font-extrabold leading-[1.15] tracking-tight sm:text-4xl">
            {props.h1En}
            <span className="mt-1 block text-[20px] font-bold text-[#f6c15c] sm:text-2xl">
              {props.h1Bn}
            </span>
          </h1>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#b9cbe6]">
            {props.introEn}
          </p>
          <p className="mt-1.5 max-w-3xl text-[14px] leading-relaxed text-[#93a9cb]">
            {props.introBn}
          </p>
        </div>
      </section>

      {/* Calculator (client component) */}
      <section className="mx-auto max-w-[1180px] px-5 pt-6 sm:px-8 lg:px-12">
        {props.children}
      </section>

      {/* Formula + disclaimer */}
      <section className="mx-auto grid max-w-[1180px] gap-5 px-5 pt-6 sm:px-8 lg:grid-cols-2 lg:px-12">
        <div className="rounded-[20px] border border-[#e4e0d4] bg-white p-5 shadow-[0_10px_30px_rgba(18,35,66,0.06)] sm:p-6">
          <h2 className="font-heading text-lg font-extrabold text-[#0B2A4A]">
            How it is calculated{" "}
            <span className="text-[#b97c1e]">· হিসাবের সূত্র</span>
          </h2>
          <ul className="mt-3 space-y-2.5">
            {props.formulas.map((line) => (
              <li key={line.en} className="text-sm leading-relaxed text-[#3d4c66]">
                <span className="font-semibold text-[#16233c]">{line.en}</span>
                <span className="block text-[13px] text-[#5b6b87]">{line.bn}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[20px] border border-[#e9a63a]/50 bg-[#fdf6e7] p-5 sm:p-6">
          <h2 className="flex items-center gap-2 font-heading text-lg font-extrabold text-[#0B2A4A]">
            <TriangleAlert className="h-5 w-5 shrink-0 text-[#b97c1e]" />
            Approximate only <span className="text-[#b97c1e]">· আনুমানিক হিসাব</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#3d4c66]">
            {props.disclaimerEn}
          </p>
          <p className="mt-2 text-[13px] leading-relaxed text-[#5b6b87]">
            {props.disclaimerBn}
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-[1180px] px-5 pt-8 sm:px-8 lg:px-12">
        <h2 className="font-heading text-xl font-extrabold text-[#0B2A4A] sm:text-2xl">
          Common questions <span className="text-[#b97c1e]">· সাধারণ প্রশ্ন</span>
        </h2>
        <div className="mt-4 space-y-3">
          {props.faqs.map((faq) => (
            <details
              key={faq.qEn}
              className="group rounded-[16px] border border-[#e4e0d4] bg-white px-5 py-4 shadow-[0_6px_20px_rgba(18,35,66,0.04)]"
            >
              <summary className="cursor-pointer list-none text-[15px] font-bold text-[#0B2A4A] [&::-webkit-details-marker]:hidden">
                {faq.qEn}
                <span className="mt-0.5 block text-[13px] font-semibold text-[#b97c1e]">
                  {faq.qBn}
                </span>
              </summary>
              <p className="mt-2.5 text-sm leading-relaxed text-[#3d4c66]">{faq.aEn}</p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#5b6b87]">
                {faq.aBn}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Internal links */}
      <section className="mx-auto max-w-[1180px] px-5 pt-8 sm:px-8 lg:px-12">
        <h2 className="font-heading text-xl font-extrabold text-[#0B2A4A] sm:text-2xl">
          More free tools &amp; services{" "}
          <span className="text-[#b97c1e]">· আরও টুল ও সেবা</span>
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {props.related.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              data-lead-source={`${props.leadSource}-related`}
              className="group rounded-[16px] border border-[#e4e0d4] bg-white p-4 shadow-[0_6px_20px_rgba(18,35,66,0.04)] transition hover:border-[#e9a63a]/60"
            >
              <span className="flex items-center justify-between gap-2 text-[15px] font-extrabold text-[#0B2A4A]">
                {link.labelEn}
                <ArrowRight className="h-4 w-4 shrink-0 text-[#b97c1e] transition group-hover:translate-x-0.5" />
              </span>
              <span className="mt-0.5 block text-[13px] font-semibold text-[#b97c1e]">
                {link.labelBn}
              </span>
              <span className="mt-1.5 block text-[13px] leading-relaxed text-[#5b6b87]">
                {link.descEn}
              </span>
              <span className="block text-[12px] leading-relaxed text-[#8494ad]">
                {link.descBn}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Final service CTA */}
      <section className="mx-auto max-w-[1180px] px-5 py-8 sm:px-8 lg:px-12">
        <div className="rounded-[20px] bg-[linear-gradient(160deg,#0B2A4A,#081a30_70%)] p-6 text-white sm:p-8">
          <h2 className="font-heading text-xl font-extrabold sm:text-2xl">
            Want the real design numbers for your plot?
            <span className="mt-1 block text-base font-bold text-[#f6c15c]">
              আপনার জমির সঠিক ডিজাইন হিসাব চান?
            </span>
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#b9cbe6]">
            Send your plot measurement and requirements on WhatsApp for a free
            consultation — from anywhere in Bangladesh, or from abroad if you
            are building back home. Pricing is contractual, agreed clearly
            before work begins, with an advance to start and no hidden charges.
          </p>
          <p className="mt-1.5 max-w-3xl text-[13px] leading-relaxed text-[#93a9cb]">
            ফ্রি পরামর্শের জন্য WhatsApp-এ জমির মাপ ও প্রয়োজন পাঠান — বাংলাদেশের
            যেকোনো জেলা থেকে, কিংবা প্রবাস থেকে দেশে বাড়ি বানালে সেখান থেকেও।
            মূল্য চুক্তিভিত্তিক, কাজ শুরুর আগেই স্পষ্টভাবে ঠিক করা হয়, শুরুতে
            অগ্রিমসহ এবং কোনো লুকানো খরচ ছাড়াই।
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-lead-source={`${props.leadSource}-final-whatsapp`}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-br from-[#f6c15c] to-[#e9a63a] px-6 text-sm font-extrabold text-[#1a1206] transition hover:brightness-105"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp {SITE_CONFIG.phoneSecondary}
            </a>
            <a
              href={callHref}
              data-lead-source={`${props.leadSource}-final-call`}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#35507e] px-6 text-sm font-extrabold text-[#dbe7fa] transition hover:bg-white/10"
            >
              <Phone className="h-4 w-4" />
              Call {SITE_CONFIG.phone} · কল করুন
            </a>
            <span className="inline-flex min-h-12 items-center rounded-full border border-[#f6c15c]/50 px-5 text-sm font-extrabold text-[#f6c15c]">
              Fee: Contractual
            </span>
          </div>
          <p className="mt-3 text-[13px] text-[#93a9cb]">
            Free consultation · ফ্রি পরামর্শ · Fee: Contractual (ফি চুক্তিভিত্তিক)
          </p>
        </div>
      </section>
    </div>
  );
}
