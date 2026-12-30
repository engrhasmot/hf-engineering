"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  ArrowRight,
  Calculator,
  Search,
  UploadCloud,
  FileCheck2,
  Calendar,
  CreditCard,
  ShieldCheck,
  ChevronDown,
  CalendarCheck,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/lib/constants";
import { whatsappLeadHref } from "@/lib/lead-source";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { locale, tr } = useLanguage();
  const isBn = locale === "bn";
  const waHref = whatsappLeadHref(
    SITE_CONFIG.whatsapp,
    isBn
      ? "আসসালামু আলাইকুম, আমি বিল্ডিং ডিজাইন ও প্ল্যান সংক্রান্ত তথ্য জানতে চাই।"
      : "Hello HF Engineering, I would like to inquire about building design and plan consultancy.",
    "Website footer"
  );

  const services = isBn
    ? [
        { label: "ডিজিটাল ল্যান্ড সার্ভে", href: "/services#digital-land-survey" },
        { label: "আর্কিটেকচারাল ড্রইং", href: "/services#architectural-drawing" },
        { label: "স্ট্রাকচারাল ড্রইং", href: "/services#structural-drawing" },
        { label: "3D ডিজাইন (ইন্টেরিয়র ও এক্সটেরিয়র)", href: "/services#3d-design" },
        { label: "ইলেকট্রিক্যাল ড্রইং", href: "/services#electrical-drawing" },
        { label: "প্লাম্বিং ড্রইং", href: "/services#plumbing-drawing" },
        { label: "ওয়ার্কিং ড্রইং", href: "/services#working-drawing" },
        { label: "বার বেন্ডিং শিডিউল", href: "/services#bar-bending-schedule" },
        { label: "এস্টিমেট / BOQ", href: "/services#boq" },
        { label: "অনুমোদনের ড্রইং ও জমা", href: "/services#approval-drawing-submission" },
        { label: "সয়েল টেস্ট সহায়তা", href: "/services#soil-test" },
      ]
    : [
        { label: "Digital Land Survey", href: "/services#digital-land-survey" },
        { label: "Architectural Drawing", href: "/services#architectural-drawing" },
        { label: "Structural Drawing", href: "/services#structural-drawing" },
        { label: "3D Design (Interior & Exterior)", href: "/services#3d-design" },
        { label: "Electrical Drawing", href: "/services#electrical-drawing" },
        { label: "Plumbing Drawing", href: "/services#plumbing-drawing" },
        { label: "Working Drawing", href: "/services#working-drawing" },
        { label: "Bar Bending Schedule", href: "/services#bar-bending-schedule" },
        { label: "Estimate / BOQ", href: "/services#boq" },
        { label: "Approval Drawing & Submission", href: "/services#approval-drawing-submission" },
        { label: "Soil Test Support", href: "/services#soil-test" },
      ];

  const clientTools = isBn
    ? [
        { label: "নকশা পাঠান (ফ্রি কোটেশন)", href: "/sketch-upload", icon: UploadCloud },
        { label: "কনস্ট্রাকশন খরচ ক্যালকুলেটর", href: "/cost-estimator", icon: Calculator },
        { label: "FAR ক্যালকুলেটর", href: "/far-calculator", icon: Calculator },
        { label: "রড ও সিমেন্ট ক্যালকুলেটর", href: "/rod-cement-calculator", icon: Calculator },
        { label: "প্ল্যান অনুমোদন ট্র্যাকিং", href: "/track-plan", icon: Search },
        { label: "ক্লায়েন্ট পোর্টাল লগইন", href: "/client-portal", icon: FileCheck2 },
        { label: "অ্যাপয়েন্টমেন্ট ও সাইট ভিজিট", href: "/book-appointment", icon: Calendar },
        { label: "ফি পেমেন্ট", href: "/pay", icon: CreditCard },
        { label: "অনুমোদিত প্ল্যান ও ডকুমেন্ট যাচাই", href: "/verify", icon: ShieldCheck },
      ]
    : [
        { label: "Send Floor Sketch (Free Quote)", href: "/sketch-upload", icon: UploadCloud },
        { label: "Construction Cost Estimator", href: "/cost-estimator", icon: Calculator },
        { label: "FAR Calculator", href: "/far-calculator", icon: Calculator },
        { label: "Rod & Cement Calculator", href: "/rod-cement-calculator", icon: Calculator },
        { label: "Track Plan Submission Status", href: "/track-plan", icon: Search },
        { label: "Client Portal Login", href: "/client-portal", icon: FileCheck2 },
        { label: "Book Consultation", href: "/book-appointment", icon: Calendar },
        { label: "Pay Bill/Fee", href: "/pay", icon: CreditCard },
        { label: "Verify Plan & Documents", href: "/verify", icon: ShieldCheck },
      ];

  const resources = isBn
    ? [
        { label: "প্রতিষ্ঠান পরিচিতি", href: "/about" },
        { label: "আমাদের টিম", href: "/team" },
        { label: "সম্পূর্ণ প্রজেক্ট গ্যালারি", href: "/portfolio" },
        { label: "পৌরসভা প্ল্যান অনুমোদন গাইড", href: "/approval-guide" },
        { label: "অফিসিয়াল নোটিশ বোর্ড", href: "/notices" },
        { label: "সাধারণ জিজ্ঞাসা ও প্রশ্নোত্তর", href: "/faq" },
        { label: "ইঞ্জিনিয়ারিং ব্লগ ও টিপস", href: "/blog" },
        { label: "বাড়ির নকশা ও প্রবাসীদের ডিজাইন", href: "/bn/house-plan-design" },
        { label: "প্রবাসীদের বাড়ির ডিজাইন (NRB)", href: "/bn/nrb-house-design" },
        { label: "ডুপ্লেক্স বাড়ির ডিজাইন", href: "/bn/duplex-house-design" },
        { label: "সব বাংলা সেবা", href: "/bn" },
        { label: "ওয়ার্ক অর্ডার", href: "/work-order" },
        { label: "যোগাযোগ", href: "/contact" },
      ]
    : [
        { label: "About Our Firm", href: "/about" },
        { label: "Our Team", href: "/team" },
        { label: "Project Gallery", href: "/portfolio" },
        { label: "Plan Approval Guide & Checklist", href: "/approval-guide" },
        { label: "Official Notice Board", href: "/notices" },
        { label: "Frequently Asked Questions (FAQ)", href: "/faq" },
        { label: "Engineering Blog & Insights", href: "/blog" },
        { label: "House Plan Design (Bangladesh & NRB)", href: "/services/house-plan-design" },
        { label: "NRB House Design (Build from Abroad)", href: "/services/nrb-house-design" },
        { label: "Duplex House Design", href: "/services/duplex-house-design" },
        { label: "Bangla Services (বাংলা সেবা)", href: "/bn" },
        { label: "Work Order", href: "/work-order" },
        { label: "Contact", href: "/contact" },
      ];

  const linkList = (items: { label: string; href: string }[]) => (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item.label}>
          <Link
            href={item.href}
            prefetch={true}
            className="text-[13px] text-[#c9d6ea] hover:text-amber-400 transition-colors inline-flex items-center gap-1.5 group"
          >
            <ArrowRight className="w-3 h-3 text-amber-500/70 group-hover:translate-x-0.5 transition-transform" />
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );

  const toolList = (
    <ul className="space-y-2">
      {clientTools.map((item) => {
        const Icon = item.icon;
        return (
          <li key={item.label}>
            <Link
              href={item.href}
              prefetch={true}
              className="text-[13px] text-[#c9d6ea] hover:text-amber-400 transition-colors inline-flex items-center gap-2"
            >
              <Icon className="w-3.5 h-3.5 text-amber-500/80 shrink-0" />
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );

  const section = (title: string, content: React.ReactNode) => (
    <>
      {/* Desktop column */}
      <div className="hidden lg:block">
        <h3 className="text-xs font-extrabold uppercase tracking-[0.13em] text-white mb-4">{title}</h3>
        {content}
      </div>
      {/* Mobile accordion */}
      <details className="lg:hidden group border-b border-white/10">
        <summary className="flex items-center justify-between py-3.5 cursor-pointer list-none text-xs font-extrabold uppercase tracking-[0.13em] text-white [&::-webkit-details-marker]:hidden">
          {title}
          <ChevronDown className="w-4 h-4 text-amber-400 transition-transform group-open:rotate-180" />
        </summary>
        <div className="pb-4">{content}</div>
      </details>
    </>
  );

  return (
    <footer className="bg-gradient-to-b from-[#10294e] to-[#0a1e3c] text-[#c9d6ea]">
      {/* ─── Consultation CTA strip ─── */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex-1 min-w-0">
            <p className="text-lg sm:text-xl font-extrabold text-white leading-snug">
              {isBn ? "আত্মবিশ্বাসের সাথে আপনার প্লটের পরিকল্পনা করুন" : "Plan your plot with confidence"}
            </p>
            <p className="text-sm text-[#c9d6ea] mt-1">
              {isBn
                ? "প্রথম পরামর্শ ফ্রি — আপনার জমির বিবরণ ও প্রয়োজন জানান।"
                : "Free first consultation — share your land details and requirements."}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <a
              href="tel:+8801631186218"
              data-lead-source="footer-cta"
              data-lead-channel="call"
              className="inline-flex items-center gap-2 h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-extrabold hover:bg-white/20 transition-colors"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              {isBn ? "কল" : "Call"} 01631-186218
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              data-lead-source="footer-cta"
              data-lead-channel="whatsapp"
              className="inline-flex items-center gap-2 h-11 px-4 rounded-xl bg-emerald-600 text-white text-sm font-extrabold hover:bg-emerald-700 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              {isBn ? "WhatsApp করুন" : "WhatsApp Us"}
            </a>
            <Link
              href="/book-appointment"
              className="inline-flex items-center gap-2 h-11 px-4 rounded-xl text-sm font-extrabold text-[#241a00] bg-gradient-to-b from-amber-400 to-amber-500 hover:brightness-105 transition"
            >
              <CalendarCheck className="w-4 h-4" />
              {isBn ? "ফ্রি পরামর্শ" : "Free Consultation"}
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.1fr] gap-2 lg:gap-8">
          {/* Brand */}
          <div className="pb-6 lg:pb-0">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/images/logo.png"
                alt={tr("HF Design & Engineering Solutions logo", "HF Design & Engineering Solutions লোগো")}
                width={140}
                height={140}
                className="h-11 w-auto object-contain"
              />
              <span className="flex flex-col leading-tight">
                <span className="text-[15px] font-extrabold text-white whitespace-nowrap">
                  {"HF Design & Engineering"}
                </span>
                <span className="text-[10px] font-semibold tracking-wider text-[#93a3ba] uppercase">
                  {"Solutions"}
                </span>
              </span>
            </Link>
            <p className="text-[13px] leading-relaxed mt-3 max-w-sm">
              {isBn
                ? "অভিজ্ঞতা দিয়ে পরিকল্পিত বিল্ডিং ডিজাইন — 2D/3D ডিজাইন, BOQ প্রাক্কলন, প্ল্যান জমা সহায়তা ও সাইট সুপারভিশন, ধাপে ধাপে আপনার প্লটের জন্য।"
                : "Building design planned with experience — 2D/3D design, BOQ estimation, plan submission support and site supervision, step by step for your plot."}
            </p>
            <a
              href="https://www.facebook.com/profile.php?id=61592186641331"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={tr("HF Design & Engineering Solutions Facebook Page", "HF Design & Engineering Solutions ফেসবুক পেজ")}
              className="mt-4 w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-amber-500 hover:text-[#241a00] transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
          </div>

          {section(isBn ? "আমাদের সেবাসমূহ" : "Core Services", linkList(services))}
          {section(isBn ? "ক্লায়েন্ট সার্ভিস ও ট্র্যাকিং" : "Quick Tools", toolList)}
          {section(isBn ? "রিসোর্স ও তথ্য" : "Resources & Guides", linkList(resources))}

          {/* Contact — numbers only */}
          <div className="pt-6 lg:pt-0">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.13em] text-white mb-4">
              {isBn ? "যোগাযোগ" : "Contact"}
            </h3>
            {[
              {
                num: "01778-506500",
                label: "WhatsApp",
                href: waHref,
                channel: "whatsapp",
                external: true,
              },
              {
                num: "01631-186218",
                label: isBn ? "কল" : "Call",
                href: "tel:+8801631186218",
                channel: "call",
                external: false,
              },
            ].map((c) => (
              <a
                key={c.num}
                href={c.href}
                {...(c.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                data-lead-source="footer-contact"
                data-lead-channel={c.channel}
                className="flex items-center gap-3 bg-white/[0.06] border border-white/10 rounded-xl px-3.5 py-3 mb-2.5 min-h-[52px] hover:border-amber-500/50 transition-colors"
              >
                <span className="w-8 h-8 rounded-lg bg-amber-500/15 grid place-items-center shrink-0">
                  <Phone className="w-4 h-4 text-amber-400" />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-sm font-extrabold text-white">{c.num}</span>
                  <span className="text-[11px] font-semibold text-[#93a3ba]">{c.label}</span>
                </span>
              </a>
            ))}
            <Link
              href="/contact"
              className="text-[13px] text-[#c9d6ea] hover:text-amber-400 transition-colors inline-flex items-center gap-1.5 mt-1"
            >
              <ArrowRight className="w-3 h-3 text-amber-500/70" />
              {isBn ? "যোগাযোগ ফর্ম" : "Contact form"} — hf-engineering.vercel.app/contact
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-8 pt-5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-[#93a3ba] text-center sm:text-left">
            &copy; {currentYear} {tr("HF Design & Engineering Solutions. All rights reserved.", "HF Design & Engineering Solutions। সর্বস্বত্ব সংরক্ষিত।")}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-[#93a3ba]">
            <Link href="/approval-guide" className="hover:text-amber-400 transition-colors">
              {isBn ? "অনুমোদন গাইড" : "Approval Guide"}
            </Link>
            <span>·</span>
            <Link href="/faq" className="hover:text-amber-400 transition-colors">
              {tr("FAQ", "সাধারণ জিজ্ঞাসা")}
            </Link>
            <span>·</span>
            <Link href="/privacy" className="hover:text-amber-400 transition-colors">
              {isBn ? "গোপনীয়তা নীতি" : "Privacy Policy"}
            </Link>
            <span>·</span>
            <Link href="/terms" className="hover:text-amber-400 transition-colors">
              {isBn ? "সেবার শর্তাবলী" : "Terms of Service"}
            </Link>
            <span>·</span>
            <Link href="/contact" className="hover:text-amber-400 transition-colors">
              {isBn ? "যোগাযোগ" : "Contact"}
            </Link>
            <span>·</span>
            <Link href="/sitemap" className="hover:text-amber-400 transition-colors">
              {isBn ? "সাইটম্যাপ" : "Sitemap"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
