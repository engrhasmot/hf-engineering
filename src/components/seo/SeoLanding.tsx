import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG, getSiteUrl } from "@/lib/constants";
import { getSeoLanding, type SeoLanding } from "@/lib/seo-landings";
import InternalLinkSection from "@/components/seo/InternalLinks";
import { landingExtraLinks } from "@/lib/internal-links";

/**
 * Shared renderer for Phase 3 SEO landings:
 * English at /services/[slug], Bangla at /bn/[slug].
 * Server component; emits Service + BreadcrumbList + FAQPage JSON-LD.
 */

const LABELS = {
  en: {
    home: "Home",
    services: "Services",
    bangla: "বাংলায় পড়ুন",
    fee: "Fee: Contractual",
    freeConsultation: "Free consultation",
    whatsappCta: `WhatsApp ${SITE_CONFIG.phoneSecondary}`,
    callCta: `Call ${SITE_CONFIG.phone}`,
    relatedTitle: "Related services",
    finalTitle: "Talk to us about your plot",
    finalBody:
      "Send your plot measurement and requirements on WhatsApp for a free consultation — from anywhere in Bangladesh, or from abroad if you are building back home. Pricing is contractual, agreed clearly before work begins, with an advance to start and no hidden charges.",
    waText: (h1: string) =>
      `Hello, I want a free consultation about: ${h1}. My plot details: `,
  },
  bn: {
    home: "হোম",
    services: "সেবাসমূহ",
    bangla: "Read in English",
    fee: "Fee: Contractual (ফি চুক্তিভিত্তিক)",
    freeConsultation: "ফ্রি পরামর্শ",
    whatsappCta: `WhatsApp ${SITE_CONFIG.phoneSecondary}`,
    callCta: `কল ${SITE_CONFIG.phone}`,
    relatedTitle: "সম্পর্কিত সেবা",
    finalTitle: "আপনার জমি নিয়ে কথা বলুন",
    finalBody:
      "ফ্রি পরামর্শের জন্য WhatsApp-এ জমির মাপ ও প্রয়োজন পাঠান — বাংলাদেশের যেকোনো জেলা থেকে, কিংবা প্রবাস থেকে দেশে বাড়ি বানালে সেখান থেকেও। মূল্য চুক্তিভিত্তিক, কাজ শুরুর আগেই স্পষ্টভাবে ঠিক করা হয়, শুরুতে অগ্রিমসহ এবং কোনো লুকানো খরচ ছাড়াই।",
    waText: (h1: string) =>
      `আসসালামু আলাইকুম, আমি এই বিষয়ে ফ্রি পরামর্শ চাই: ${h1}। আমার জমির বিবরণ: `,
  },
} as const;

export default function SeoLandingView({
  landing,
  locale,
}: {
  landing: SeoLanding;
  locale: "en" | "bn";
}) {
  const content = landing[locale];
  const labels = LABELS[locale];
  const siteUrl = getSiteUrl();
  const path =
    locale === "bn" ? `/bn/${landing.slug}` : `/services/${landing.slug}`;
  const counterpartPath =
    locale === "bn" ? `/services/${landing.slug}` : `/bn/${landing.slug}`;
  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
    labels.waText(content.h1)
  )}`;
  const callHref = `tel:+88${SITE_CONFIG.phone.replace(/-/g, "")}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: content.h1,
      description: content.description,
      url: `${siteUrl}${path}`,
      inLanguage: locale === "bn" ? "bn-BD" : "en",
      provider: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: siteUrl,
        telephone: `+88${SITE_CONFIG.phone.replace(/-/g, "")}`,
      },
      // Service-area intent only: clients across Bangladesh and expatriate
      // Bangladeshis building back home. No office/address claim.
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
        {
          "@type": "ListItem",
          position: 1,
          name: labels.home,
          item: siteUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: locale === "bn" ? "বাংলা সেবা" : labels.services,
          item: `${siteUrl}${locale === "bn" ? "/bn" : "/services"}`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: content.h1,
          item: `${siteUrl}${path}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: locale === "bn" ? "bn-BD" : "en",
      mainEntity: content.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ];

  const related = landing.related
    .map((slug) => getSeoLanding(slug))
    .filter((item): item is SeoLanding => Boolean(item));

  const ctaButtons = (
    <>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-br from-[#f6c15c] to-[#e9a63a] px-6 text-sm font-extrabold text-[#1a1206] transition hover:brightness-105"
      >
        <MessageCircle className="h-4 w-4" /> {labels.whatsappCta}
      </a>
      <a
        href={callHref}
        className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#35507e] px-6 text-sm font-extrabold text-[#dbe7fa] transition hover:bg-white/10"
      >
        <Phone className="h-4 w-4" /> {labels.callCta}
      </a>
    </>
  );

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
              {labels.home}
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={locale === "bn" ? "/bn" : "/services"}
              className="transition hover:text-white"
            >
              {locale === "bn" ? "বাংলা সেবা" : labels.services}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#f6c15c]">{content.h1}</span>
          </nav>

          <p className="mt-6 inline-flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#f6c15c]">
            <span className="h-0.5 w-8 bg-[#e9a63a]" aria-hidden="true" />
            {content.kicker}
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-[44px]">
            {content.h1}
          </h1>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-[#b9cbe6] sm:text-base">
            {content.intro}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {ctaButtons}
            <span className="inline-flex min-h-12 items-center rounded-full border border-[#f6c15c]/50 px-5 text-sm font-extrabold text-[#f6c15c]">
              {labels.fee}
            </span>
            <Link
              href={counterpartPath}
              hrefLang={locale === "bn" ? "en" : "bn"}
              className="inline-flex min-h-12 items-center gap-1.5 px-2 text-sm font-extrabold text-[#dbe7fa] underline decoration-[#e9a63a] decoration-2 underline-offset-4 transition hover:text-white"
            >
              {labels.bangla} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <p className="mt-4 text-[13px] text-[#93a9cb]">
            {labels.freeConsultation} · {labels.fee}
          </p>
        </div>
      </section>

      {/* Who + what you get */}
      <section className="mx-auto grid max-w-[1180px] gap-5 px-5 pt-10 sm:px-8 lg:grid-cols-2 lg:px-12">
        <div className="rounded-[20px] border border-[#e4e0d4] bg-white p-6 shadow-[0_10px_30px_rgba(18,35,66,0.06)]">
          <h2 className="font-heading text-xl font-extrabold text-[#0B2A4A]">
            {content.whoTitle}
          </h2>
          <ul className="mt-4 space-y-3">
            {content.who.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-[#3d4c66]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b97c1e]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[20px] border border-[#e4e0d4] bg-white p-6 shadow-[0_10px_30px_rgba(18,35,66,0.06)]">
          <h2 className="font-heading text-xl font-extrabold text-[#0B2A4A]">
            {content.getTitle}
          </h2>
          <ul className="mt-4 space-y-3">
            {content.gets.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-[#3d4c66]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b97c1e]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* NRB / expatriate section */}
      {content.nrb && (
        <section className="mx-auto max-w-[1180px] px-5 pt-8 sm:px-8 lg:px-12">
          <div className="rounded-[22px] border border-[#0B2A4A]/15 bg-[#eef3fa] p-6 sm:p-8">
            <h2 className="font-heading text-2xl font-extrabold leading-tight text-[#0B2A4A]">
              {content.nrb.title}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#3d4c66] sm:text-[15px]">
              {content.nrb.body}
            </p>
            <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {content.nrb.steps.map((step, index) => (
                <li
                  key={step}
                  className="rounded-2xl border border-[#d7e1f0] bg-white p-4 text-sm leading-relaxed text-[#3d4c66]"
                >
                  <span className="mb-2 grid h-7 w-7 place-items-center rounded-full bg-[#0B2A4A] text-xs font-extrabold text-[#f6c15c]">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Process + delivery */}
      <section className="mx-auto grid max-w-[1180px] gap-5 px-5 pt-8 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:px-12">
        <div className="rounded-[20px] border border-[#e4e0d4] bg-white p-6 shadow-[0_10px_30px_rgba(18,35,66,0.06)]">
          <h2 className="font-heading text-xl font-extrabold text-[#0B2A4A]">
            {content.processTitle}
          </h2>
          <ol className="mt-4 space-y-3">
            {content.process.map((step, index) => (
              <li key={step} className="flex gap-3 text-sm leading-relaxed text-[#3d4c66]">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#fdf0d7] text-xs font-extrabold text-[#b97c1e]">
                  {index + 1}
                </span>
                <span className="pt-1">{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-[20px] bg-[#0B2A4A] p-6 text-white">
          <h2 className="font-heading text-xl font-extrabold">{content.deliveryTitle}</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#b9cbe6]">{content.delivery}</p>
          <p className="mt-4 inline-flex rounded-full border border-[#f6c15c]/50 px-4 py-1.5 text-sm font-extrabold text-[#f6c15c]">
            {labels.fee}
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-[1180px] px-5 pt-10 sm:px-8 lg:px-12">
        <h2 className="font-heading text-2xl font-extrabold text-[#0B2A4A]">
          {content.faqTitle}
        </h2>
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {content.faqs.map((faq) => (
            <article
              key={faq.q}
              className="rounded-[18px] border border-[#e4e0d4] bg-white p-5 shadow-[0_10px_30px_rgba(18,35,66,0.05)]"
            >
              <h3 className="text-[15px] font-extrabold leading-snug text-[#16233c]">
                {faq.q}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5c6b85]">{faq.a}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Related links */}
      <section className="mx-auto max-w-[1180px] px-5 pt-10 sm:px-8 lg:px-12">
        <h2 className="font-heading text-2xl font-extrabold text-[#0B2A4A]">
          {labels.relatedTitle}
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <Link
              key={item.slug}
              href={locale === "bn" ? `/bn/${item.slug}` : `/services/${item.slug}`}
              className="group rounded-[18px] border border-[#e4e0d4] bg-white p-5 shadow-[0_10px_30px_rgba(18,35,66,0.05)] transition hover:border-[#e9a63a]"
            >
              <span className="flex items-start justify-between gap-3 text-[15px] font-extrabold leading-snug text-[#16233c]">
                {item[locale].h1}
                <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#b97c1e] transition group-hover:translate-x-0.5" />
              </span>
              <span className="mt-2 line-clamp-2 block text-sm leading-relaxed text-[#5c6b85]">
                {item[locale].description}
              </span>
            </Link>
          ))}
          {landing.extraLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex items-center justify-between gap-3 rounded-[18px] border border-dashed border-[#cfc4a6] bg-[#fffdf6] p-5 text-[15px] font-extrabold text-[#16233c] transition hover:border-[#e9a63a]"
            >
              {link[locale]}
              <ArrowRight className="h-4 w-4 shrink-0 text-[#b97c1e] transition group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>
      </section>

      {/* Guides, calculators & projects */}
      <InternalLinkSection
        title="Guides, calculators & real projects"
        titleBn="গাইড, ক্যালকুলেটর ও বাস্তব প্রজেক্ট"
        links={landingExtraLinks(landing.slug, locale)}
        excludeHrefs={landing.extraLinks.map((link) => link.href)}
        forceLocale={locale}
      />

      {/* Final CTA */}
      <section className="mx-auto max-w-[1180px] px-5 pb-16 pt-10 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden rounded-[26px] bg-[radial-gradient(560px_300px_at_100%_0,rgba(233,166,58,0.32),transparent_60%),linear-gradient(150deg,#0B2A4A,#081a30_65%)] px-6 py-10 text-white sm:px-10">
          <h2 className="max-w-xl font-heading text-3xl font-extrabold leading-tight">
            {labels.finalTitle}
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#b9cbe6]">
            {labels.finalBody}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">{ctaButtons}</div>
        </div>
      </section>
    </div>
  );
}
