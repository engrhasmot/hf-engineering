"use client";

import Link from "next/link";
import { Phone, ArrowRight, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

/**
 * Compact premium navy/amber layout shared by the Privacy and Terms pages.
 * Content arrives already language-resolved from the page (paired tr() there);
 * this component only localizes its own chrome strings.
 */
export default function LegalPage({
  eyebrow,
  title,
  intro,
  updated,
  sections,
  otherLabel,
  otherHref,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
  otherLabel: string;
  otherHref: string;
}) {
  const { locale, tr } = useLanguage();
  const waHref = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
    tr(
      "Assalamu alaikum, I have a question about your privacy / terms page.",
      "আসসালামু আলাইকুম, আপনাদের গোপনীয়তা / শর্তাবলি পেজ নিয়ে আমার একটি প্রশ্ন আছে।"
    )
  )}`;

  return (
    <main className="w-full bg-[#F8FAFC]">
      {/* Hero band */}
      <section className="bg-[linear-gradient(135deg,#081E36,#0B2A4A_60%,#123A63)] text-white">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
          <p className="flex items-center gap-2 text-[11px] font-extrabold tracking-[0.2em] text-amber-400">
            <ShieldCheck className="h-4 w-4" /> {eyebrow}
          </p>
          <h1 className="mt-3 font-heading text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#C7D5E6] sm:text-[15px]">{intro}</p>
          <p className="mt-4 text-xs font-bold text-[#9FB4CC]">{tr("Last updated:", "সর্বশেষ হালনাগাদ:")} {updated}</p>
        </div>
        <div className="h-1 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500" />
      </section>

      {/* Sections */}
      <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="grid gap-4">
          {sections.map((section, i) => (
            <article key={section.heading} className="rounded-2xl border border-border bg-white p-5 sm:p-6">
              <h2 className="flex items-center gap-3 font-heading text-lg font-extrabold text-primary">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-[13px] font-extrabold text-[#FFC94D]">
                  {locale === "bn" ? (i + 1).toLocaleString("bn-BD") : i + 1}
                </span>
                {section.heading}
              </h2>
              {section.paragraphs?.map((p) => (
                <p key={p.slice(0, 48)} className="mt-3 text-sm leading-relaxed text-slate-700">
                  {p}
                </p>
              ))}
              {section.bullets ? (
                <ul className="mt-3 grid gap-2">
                  {section.bullets.map((b) => (
                    <li key={b.slice(0, 48)} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>

        {/* Contact card */}
        <div className="mt-6 rounded-2xl bg-[linear-gradient(135deg,#081E36,#0B2A4A_60%,#123A63)] p-6 text-white sm:p-7">
          <h2 className="font-heading text-xl font-extrabold">{tr("Questions about this page?", "এই পেজ নিয়ে কোনো প্রশ্ন আছে?")}</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#C7D5E6]">
            {tr(
              "Call or message HF Design & Engineering Solutions and we will explain in plain words.",
              "HF Design & Engineering Solutions-এ কল বা মেসেজ করুন, আমরা সহজ ভাষায় বুঝিয়ে দেব।"
            )}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href="tel:+8801778506500"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 text-sm font-extrabold transition hover:bg-white/20"
            >
              <Phone className="h-4 w-4 text-amber-400" /> 01778-506500
            </a>
            <a
              href="tel:+8801631186218"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 text-sm font-extrabold transition hover:bg-white/20"
            >
              <Phone className="h-4 w-4 text-amber-400" /> 01631-186218
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#128C4B] px-4 text-sm font-extrabold transition hover:bg-[#0e7a40]"
            >
              <WhatsAppIcon className="h-4 w-4" /> {tr("WhatsApp Us", "WhatsApp-এ মেসেজ করুন")}
            </a>
            <Link
              href={otherHref}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-gradient-to-b from-amber-400 to-amber-500 px-4 text-sm font-extrabold text-[#241a00] transition hover:brightness-105"
            >
              {otherLabel} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
