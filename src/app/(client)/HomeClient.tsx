"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calculator,
  ShieldCheck,
  Search,
  Phone,
  MessageCircle,
  PencilRuler,
  Building2,
  FileCheck2,
  HardHat,
  BarChart3,
  CheckCircle2,
  Star,
  Clock,
  Award,
  Users,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Loader2,
  RefreshCw,
  Heart,
  FileText,
  Zap,
  Droplets,
  Compass,
  Ruler,
  ListChecks,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { SITE_CONFIG, SITE_STATS } from "@/lib/constants";
import { whatsappLeadHref } from "@/lib/lead-source";
import { formatStat, useSiteStats } from "@/lib/use-site-stats";
import SEOHead from "@/components/shared/SEOHead";
import { useLanguage } from "@/context/LanguageContext";
import dynamic from "next/dynamic";
import InternalLinkSection from "@/components/seo/InternalLinks";
import { HOME_EXPLORE_LINKS } from "@/lib/internal-links";

const TestimonialCarousel = dynamic(
  () => import("@/components/testimonials/TestimonialCarousel"),
  {
    loading: () => (
      <div className="flex justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    ),
  }
);

/* ─── Latest Projects (dynamic, published DB projects only) ─── */
export interface LatestProject {
  _id: string;
  title: string;
  slug?: string;
  category?: string;
  location?: string;
  description?: string;
  status?: string;
  images?: { url: string; alt?: string }[];
  tags?: string[];
}

const CATEGORY_LABELS: Record<string, string> = {
  "2d-plan": "2D Plan & Structural",
  "3d-exterior": "3D Exterior",
  "3d-interior": "3D Interior",
  construction: "Construction",
  "complete-building-design": "Complete Building Design",
};
const CATEGORY_LABELS_BN: Record<string, string> = {
  "2d-plan": "2D প্ল্যান ও স্ট্রাকচারাল",
  "3d-exterior": "3D বহির্ভাগ",
  "3d-interior": "3D অভ্যন্তরীণ",
  construction: "নির্মাণ",
  "complete-building-design": "সম্পূর্ণ ভবন ডিজাইন",
};

function categoryLabel(slug: string | undefined, locale: string) {
  if (!slug) return locale === "bn" ? "প্রজেক্ট" : "Project";
  const labels = locale === "bn" ? CATEGORY_LABELS_BN : CATEGORY_LABELS;
  return (
    labels[slug] ||
    slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
  );
}

const services = [
  { icon: Compass, title: "Digital Land Survey", titleBn: "ডিজিটাল ল্যান্ড সার্ভে", href: "/services#digital-land-survey" },
  { icon: PencilRuler, title: "Architectural Drawing", titleBn: "আর্কিটেকচারাল ড্রইং", href: "/services#architectural-drawing" },
  { icon: ShieldCheck, title: "Structural Drawing", titleBn: "স্ট্রাকচারাল ড্রইং", href: "/services#structural-drawing" },
  { icon: Building2, title: "3D Design (Interior & Exterior)", titleBn: "3D ডিজাইন (ইন্টেরিয়র ও এক্সটেরিয়র)", href: "/services#3d-design" },
  { icon: Zap, title: "Electrical Drawing", titleBn: "ইলেকট্রিক্যাল ড্রইং", href: "/services#electrical-drawing" },
  { icon: Droplets, title: "Plumbing Drawing", titleBn: "প্লাম্বিং ড্রইং", href: "/services#plumbing-drawing" },
  { icon: Ruler, title: "Working Drawing", titleBn: "ওয়ার্কিং ড্রইং", href: "/services#working-drawing" },
  { icon: ListChecks, title: "Bar Bending Schedule", titleBn: "বার বেন্ডিং শিডিউল", href: "/services#bar-bending-schedule" },
  { icon: BarChart3, title: "Estimate / BOQ", titleBn: "এস্টিমেট / BOQ", href: "/services#boq" },
  { icon: FileCheck2, title: "Approval Drawing & Submission", titleBn: "অনুমোদনের ড্রইং ও জমা", href: "/services#approval-drawing-submission" },
  { icon: Layers, title: "Soil Test Support", titleBn: "সয়েল টেস্ট সহায়তা", href: "/services#soil-test" },
  { icon: Calculator, title: "Free Cost Estimator", titleBn: "ফ্রি খরচ ক্যালকুলেটর", href: "/cost-estimator" },
];

const processSteps = [
  { step: "01", title: "Free Consultation", titleBn: "ফ্রি পরামর্শ", desc: "Share your land details and building requirements with us.", descBn: "আপনার জমির বিবরণ ও ভবনের চাহিদা আমাদের জানান।" },
  { step: "02", title: "Design & Drawing", titleBn: "ডিজাইন ও ড্রয়িং", desc: "Architectural, structural and 3D drawings prepared for your plot and needs.", descBn: "আপনার প্লট ও চাহিদা অনুযায়ী আর্কিটেকচারাল, স্ট্রাকচারাল ও 3D ড্রইং তৈরি করা হয়।" },
  { step: "03", title: "Approval Drawing & Submission", titleBn: "অনুমোদনের ড্রইং ও জমা", desc: "Approval drawing and document set prepared for the relevant authority.", descBn: "সংশ্লিষ্ট কর্তৃপক্ষের জন্য অনুমোদনের ড্রইং ও কাগজপত্রের সেট তৈরি করা হয়।" },
  { step: "04", title: "Site Supervision", titleBn: "সাইট তত্ত্বাবধান", desc: "Technical guidance during construction, step by step.", descBn: "নির্মাণের সময় ধাপে ধাপে কারিগরি নির্দেশনা।" },
];

const baseWhyUs = [
  { icon: Award, title: `${SITE_STATS.yearsExperience}+ Years Work Experience`, titleBn: `${SITE_STATS.yearsExperience}+ বছরের কাজের অভিজ্ঞতা`, desc: "Practical building design experience you can rely on.", descBn: "ভরসা করার মতো বাস্তব ভবন ডিজাইনের অভিজ্ঞতা।" },
  { icon: ShieldCheck, title: "Structural Safety First", titleBn: "স্ট্রাকচারাল নিরাপত্তা সবার আগে", desc: "Drawings prepared with building standards in mind.", descBn: "ভবনের মান মাথায় রেখে ড্রয়িং তৈরি করা হয়।" },
  { icon: Clock, title: "Agreed Timeline", titleBn: "সম্মত সময়সীমা", desc: "Timeline agreed before work begins, updated if scope changes.", descBn: "কাজ শুরুর আগে সময়সীমা সম্মত হয়, পরিধি বদলালে হালনাগাদ করা হয়।" },
  { icon: Users, title: "Clients", titleBn: "ক্লায়েন্ট", desc: "Real clients and real work — counts come live from our records.", descBn: "আসল ক্লায়েন্ট ও আসল কাজ — সংখ্যা সরাসরি আমাদের রেকর্ড থেকে আসে।" },
  { icon: FileCheck2, title: "Plan Submission Support", titleBn: "প্ল্যান জমা দেওয়ার সহায়তা", desc: "Support for Paurashava, Union Parishad and relevant authorities.", descBn: "পৌরসভা, ইউনিয়ন পরিষদ ও সংশ্লিষ্ট কর্তৃপক্ষের জন্য সহায়তা।" },
  { icon: FileText, title: "Clear Scope & Quotation", titleBn: "স্পষ্ট পরিধি ও কোটেশন", desc: "Scope and quotation clear before work starts — no surprises.", descBn: "কাজ শুরুর আগে পরিধি ও কোটেশন স্পষ্ট — কোনো চমক নেই।" },
];

const faqs = [
  {
    q: "Is the first consultation free?",
    qBn: "প্রথম পরামর্শ কি ফ্রি?",
    a: "Yes. Share your land details and requirements — we will discuss your plot, design direction and next steps before any work begins.",
    aBn: "হ্যাঁ। আপনার জমির বিবরণ ও চাহিদা জানান — কোনো কাজ শুরুর আগে আমরা আপনার প্লট, ডিজাইনের দিকনির্দেশনা ও পরবর্তী ধাপ নিয়ে আলোচনা করব।",
  },
  {
    q: "Do you help with plan submission?",
    qBn: "আপনারা কি প্ল্যান জমা দিতে সহায়তা করেন?",
    a: "We prepare the drawing and document set and support submission to the relevant authority. Final approval is decided by the authority.",
    aBn: "আমরা ড্রয়িং ও কাগজপত্রের সেট তৈরি করে সংশ্লিষ্ট কর্তৃপক্ষের কাছে জমা দিতে সহায়তা করি। চূড়ান্ত অনুমোদনের সিদ্ধান্ত কর্তৃপক্ষের।",
  },
  {
    q: "How can I estimate my construction cost?",
    qBn: "আমার নির্মাণ খরচ কীভাবে হিসাব করতে পারি?",
    a: "Use the free Cost Estimator for a first idea, then talk to us for a BOQ based on your actual design and current market rates.",
    aBn: "প্রথম ধারণার জন্য ফ্রি খরচ ক্যালকুলেটর ব্যবহার করুন, তারপর আপনার আসল ডিজাইন ও বর্তমান বাজারদরের ভিত্তিতে BOQ-এর জন্য আমাদের সঙ্গে কথা বলুন।",
  },
];

function BlueprintArt() {
  return (
    <svg viewBox="0 0 420 300" fill="none" aria-hidden="true" className="w-full h-auto">
      <defs>
        <linearGradient id="hfWin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f5a623" stopOpacity=".9" />
          <stop offset="1" stopColor="#f5a623" stopOpacity=".15" />
        </linearGradient>
      </defs>
      <line x1="30" y1="272" x2="395" y2="272" stroke="#f5a623" strokeWidth="2.5" />
      <rect className="hf-draw hf-d2" x="120" y="52" width="150" height="220" stroke="#ffffff" strokeWidth="2.5" />
      <rect className="hf-draw hf-d3" x="270" y="118" width="78" height="154" stroke="#9fc0ee" strokeWidth="2" />
      <path className="hf-draw hf-d3" d="M120 96h150M120 140h150M120 184h150M120 228h150" stroke="#7ea6dd" strokeWidth="1.4" />
      <path
        className="hf-draw hf-d4"
        d="M142 66h26v18h-26zM182 66h26v18h-26zM222 66h26v18h-26zM142 110h26v18h-26zM222 110h26v18h-26zM142 154h26v18h-26zM182 154h26v18h-26zM222 154h26v18h-26zM142 198h26v18h-26zM222 198h26v18h-26z"
        fill="url(#hfWin)"
        stroke="#f5c15c"
        strokeWidth="1"
      />
      <path
        className="hf-draw hf-d4"
        d="M288 140h18v16h-18zM316 140h18v16h-18zM288 176h18v16h-18zM316 176h18v16h-18zM288 212h18v16h-18zM316 212h18v16h-18z"
        stroke="#9fc0ee"
        strokeWidth="1.2"
      />
      <rect className="hf-draw hf-d4" x="178" y="238" width="34" height="34" stroke="#f5a623" strokeWidth="2" />
      <path className="hf-draw hf-d2" d="M120 34h150M120 27v14M270 27v14" stroke="#f5a623" strokeWidth="1.6" />
      <circle className="hf-draw hf-d4" cx="70" cy="70" r="26" stroke="#7ea6dd" strokeWidth="1.4" />
      <path className="hf-draw hf-d4" d="M70 52v36M52 70h36" stroke="#7ea6dd" strokeWidth="1.2" />
      <path className="hf-draw hf-d3" d="M52 272l26-44 22 30 18-22 20 36" stroke="#5f87bd" strokeWidth="1.6" />
    </svg>
  );
}

const NAVY = "#0a1f44";
const NAVY2 = "#0e2c5f";

/**
 * Home UI (design unchanged). Latest Projects arrive as server-rendered
 * initial data from page.tsx so crawlers and first paint see real
 * published projects; the client fetch below then refreshes them live,
 * preserving the previous dynamic behaviour.
 */
export default function HomePage({
  initialProjects = [],
}: {
  initialProjects?: LatestProject[];
}) {
  const { tr, locale } = useLanguage();
  const router = useRouter();
  const [trackQuery, setTrackQuery] = useState("");
  const stats = useSiteStats();

  const [projects, setProjects] = useState<LatestProject[]>(initialProjects);
  const [projLoading, setProjLoading] = useState(initialProjects.length === 0);
  const [projError, setProjError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      // Only show the loader when there is nothing server-rendered yet;
      // a background refresh must not blank the SSR projects.
      setProjLoading(projects.length === 0);
      setProjError(false);
      try {
        // Public API returns published projects, newest first.
        const res = await fetch("/api/projects?limit=8");
        const json = await res.json().catch(() => null);
        if (!res.ok || !json?.success || !Array.isArray(json.data)) {
          throw new Error("Failed to load projects");
        }
        // Extra guard: never preview a draft on Home, even for a signed-in admin.
        const published = (json.data as LatestProject[]).filter(
          (p) => !p.status || p.status === "published"
        );
        if (active) setProjects(published.slice(0, 8));
      } catch {
        if (active && projects.length === 0) {
          setProjects([]);
          setProjError(true);
        }
        // With SSR projects on screen, a failed refresh keeps them.
      } finally {
        if (active) setProjLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reloadKey]);

  const scrollProjects = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: "smooth" });
  };

  const whyUs = baseWhyUs.map((item) => {
    if (item.title === "Clients" && stats && stats.clients > 0) {
      return { ...item, title: `${stats.clients} Clients`, titleBn: `${stats.clients} ক্লায়েন্ট` };
    }
    return item;
  });

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackQuery.trim()) {
      router.push(`/track-plan?query=${encodeURIComponent(trackQuery)}`);
    }
  };

  const statItems = [
    { num: formatStat(stats?.clients), label: tr("Clients", "ক্লায়েন্ট"), href: "/client-portal" },
    { num: formatStat(stats?.projects), label: tr("Projects", "প্রজেক্ট"), href: "/portfolio" },
    { num: `${SITE_STATS.yearsExperience}+`, label: tr("Years Work Experience", "বছরের কাজের অভিজ্ঞতা"), href: "/about", amber: true },
    { num: formatStat(stats?.legalApprovals), label: tr("Approved Plans", "অনুমোদিত প্ল্যান"), href: "/portfolio" },
  ];

  return (
    <main className="flex flex-col w-full bg-[#f7faff]">
      <style>{`
        .hf-draw{stroke-dasharray:600;stroke-dashoffset:600;animation:hfDraw 3.2s ease forwards}
        .hf-d2{animation-delay:.5s}.hf-d3{animation-delay:1s}.hf-d4{animation-delay:1.5s}
        @keyframes hfDraw{to{stroke-dashoffset:0}}
        .hf-floaty{animation:hfFloaty 5s ease-in-out infinite}
        @keyframes hfFloaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
        .hf-grid-drift{animation:hfDrift 14s linear infinite}
        @keyframes hfDrift{to{background-position:38px 38px,38px 38px}}
        .hf-pulse{animation:hfPulse 1.6s ease-in-out infinite}
        @keyframes hfPulse{0%,100%{opacity:.45}50%{opacity:1}}
        .hf-no-scrollbar::-webkit-scrollbar{display:none}
        .hf-no-scrollbar{scrollbar-width:none}
        @media (prefers-reduced-motion: reduce){
          .hf-draw,.hf-floaty,.hf-grid-drift,.hf-pulse{animation:none!important}
          .hf-draw{stroke-dashoffset:0}
        }
      `}</style>
      <SEOHead
        title={tr("Building Design in Bangladesh — House Plan, 3D, BOQ & NRB Home Design", "বাংলাদেশে বিল্ডিং ডিজাইন — বাড়ির নকশা, 3D, BOQ ও প্রবাসীদের বাড়ির ডিজাইন")}
        description={tr("Building design, house plan, 3D elevation, structural drawing, BOQ and plan submission support across Bangladesh, including expatriate (NRB) clients building back home. Free consultation on WhatsApp 01778-506500. Fee: Contractual.", "সারা বাংলাদেশে বিল্ডিং ডিজাইন, বাড়ির নকশা, 3D এলিভেশন, স্ট্রাকচারাল ড্রয়িং, BOQ ও প্ল্যান জমা দেওয়ার সহায়তা — প্রবাসী (NRB) ক্লায়েন্টদের জন্যও। WhatsApp 01778-506500-এ ফ্রি পরামর্শ। Fee: Contractual।")}
      />

      {/* ─── HERO ─── */}
      <section
        className="relative w-full overflow-hidden text-white"
        style={{
          background:
            "radial-gradient(900px 420px at 85% -10%, rgba(245,166,35,.28), transparent 55%), linear-gradient(135deg,#081a3a,#0e2c5f 58%,#123a7a)",
        }}
      >
        <div
          aria-hidden="true"
          className="hf-grid-drift absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.09) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.09) 1px, transparent 1px)",
            backgroundSize: "38px 38px",
            maskImage: "linear-gradient(180deg,#000 55%,transparent)",
            WebkitMaskImage: "linear-gradient(180deg,#000 55%,transparent)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 lg:pt-32 lg:pb-28 grid lg:grid-cols-[1.15fr_.85fr] gap-10 items-center">
          <div>
            <motion.span
              initial={{ y: 10 }}
              animate={{ y: 0 }}
              className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[.18em] text-amber-300 bg-amber-400/10 border border-amber-400/40 px-3.5 py-1.5 rounded-full"
            >
              HF DESIGN &amp; ENGINEERING SOLUTIONS
            </motion.span>
            <motion.h1
              initial={{ y: 24 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading leading-[1.08] tracking-tight mt-5 mb-4"
            >
              {tr("Building Design,", "বিল্ডিং ডিজাইন,")}
              <br />
              {tr("Planned with ", "পরিকল্পিত ")}<span className="text-amber-400">{tr("Experience", "অভিজ্ঞতায়")}</span>
            </motion.h1>
            <motion.p
              initial={{ y: 18 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-base lg:text-lg text-blue-100/85 leading-relaxed max-w-xl"
            >
              <strong className="text-white">{tr("10+ years practical", "10+ বছরের বাস্তব")}</strong>{" "}
              {tr("building design experience — 2D/3D design, BOQ estimation, plan submission support and site supervision, planned step by step for your plot.", "ভবন ডিজাইনের অভিজ্ঞতা — 2D/3D ডিজাইন, BOQ হিসাব, প্ল্যান জমা দেওয়ার সহায়তা ও সাইট তত্ত্বাবধান, আপনার প্লটের জন্য ধাপে ধাপে পরিকল্পিত।")}
            </motion.p>
            <motion.div
              initial={{ y: 14 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3 mt-7"
            >
              <Link href="/book-appointment" prefetch className="sm:w-auto w-full">
                <Button
                  size="lg"
                  className="w-full sm:w-auto h-14 px-7 text-base font-extrabold bg-gradient-to-b from-amber-300 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-[#231600] shadow-lg shadow-amber-500/30 transition-transform hover:-translate-y-0.5"
                >
                  {tr("Book Free Consultation", "ফ্রি পরামর্শ বুক করুন")} <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/cost-estimator" prefetch className="sm:w-auto w-full">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto h-14 px-7 text-base font-extrabold bg-white/5 border-[1.5px] border-white/45 text-white hover:bg-white hover:text-[#0a1f44] transition-transform hover:-translate-y-0.5"
                >
                  <Calculator className="mr-2 h-5 w-5" /> {tr("Calculate Cost", "খরচ হিসাব করুন")}
                </Button>
              </Link>
            </motion.div>
            <div className="flex flex-wrap gap-x-4 gap-y-2 mt-6 text-sm font-semibold text-blue-200/80">
              <a href="tel:+8801778506500" className="flex items-center gap-1.5 text-white hover:text-amber-300 transition-colors">
                <Phone className="w-4 h-4" /> 01778-506500
              </a>
              <span className="opacity-40">|</span>
              <a href="tel:+8801631186218" className="flex items-center gap-1.5 text-white hover:text-amber-300 transition-colors">
                <Phone className="w-4 h-4" /> 01631-186218
              </a>
              <span className="opacity-40">|</span>
              <a
                href={whatsappLeadHref(
                  SITE_CONFIG.whatsapp,
                  tr("Hello, I want a free consultation about my building design. My plot details: ", "আসসালামু আলাইকুম, আমি বিল্ডিং ডিজাইন নিয়ে ফ্রি পরামর্শ চাই। আমার জমির বিবরণ: "),
                  "Home hero"
                )}
                target="_blank"
                rel="noreferrer"
                data-lead-source="home-hero"
                data-lead-channel="whatsapp"
                className="flex items-center gap-1.5 text-white hover:text-green-300 transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> {tr("WhatsApp Us", "WhatsApp করুন")}
              </a>
            </div>
          </div>

          <motion.div
            initial={{ scale: 0.96 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hf-floaty rounded-[18px] border border-white/20 bg-white/[.06] backdrop-blur-md p-4 shadow-2xl"
          >
            <div className="flex items-center justify-between text-[10.5px] font-extrabold tracking-[.16em] text-blue-200/80 mb-2">
              <span>{tr("BLUEPRINT · ELEVATION", "ব্লুপ্রিন্ট · এলিভেশন")}</span>
              <span className="text-amber-400">HF</span>
            </div>
            <BlueprintArt />
          </motion.div>
        </div>
      </section>

      {/* ─── STATS (real DB counts) ─── */}
      <section className="relative z-10 -mt-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 rounded-[18px] border border-white bg-white/85 backdrop-blur-xl shadow-[0_22px_44px_rgba(10,31,68,.16)] px-2 py-5 text-center">
            {statItems.map((stat, i) => (
              <div
                key={stat.label}
                className={`px-2 py-1 ${i > 0 ? "border-l border-[#e3eaf4]" : ""} ${i === 2 ? "border-l-0 md:border-l" : ""}`}
              >
                <Link href={stat.href} className="block group">
                  <p
                    className={`text-3xl font-black font-heading ${
                      stat.amber ? "text-amber-600" : "text-[#0a1f44]"
                    } ${stat.num === "—" ? "hf-pulse text-slate-400" : ""}`}
                  >
                    {stat.num}
                  </p>
                  <p className="text-[11px] font-extrabold uppercase tracking-[.1em] text-slate-500 mt-1 group-hover:text-[#0a1f44] transition-colors">
                    {stat.label}
                  </p>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── LATEST PROJECTS (dynamic) ─── */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-7">
            <div>
              <span className="text-[11px] font-black uppercase tracking-[.2em] text-amber-700">{tr("Portfolio", "প্রজেক্টসমূহ")}</span>
              <h2 className="text-3xl md:text-4xl font-black font-heading text-[#0a1f44] mt-1.5">{tr("Latest Projects", "সর্বশেষ প্রজেক্ট")}</h2>
              <p className="text-slate-500 text-sm mt-2 max-w-xl leading-relaxed">
                {tr("Our most recently published projects — new work appears here automatically.", "আমাদের সবচেয়ে সাম্প্রতিক প্রকাশিত প্রজেক্ট — নতুন কাজ এখানে নিজে থেকেই দেখা যাবে।")}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-1.5 text-[11px] font-extrabold tracking-wide text-green-700">
                <span className="hf-pulse h-2 w-2 rounded-full bg-green-500" /> {tr("LATEST PUBLISHED", "সর্বশেষ প্রকাশিত")}
              </span>
              <div className="hidden sm:flex gap-2">
                <button
                  type="button"
                  aria-label={tr("Previous projects", "আগের প্রজেক্ট")}
                  onClick={() => scrollProjects(-1)}
                  className="h-10 w-10 rounded-full border-[1.5px] border-[#c9d8ee] bg-white text-[#0a1f44] font-extrabold hover:bg-[#0a1f44] hover:text-white transition-colors grid place-items-center"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label={tr("Next projects", "পরের প্রজেক্ট")}
                  onClick={() => scrollProjects(1)}
                  className="h-10 w-10 rounded-full border-[1.5px] border-[#c9d8ee] bg-white text-[#0a1f44] font-extrabold hover:bg-[#0a1f44] hover:text-white transition-colors grid place-items-center"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {projLoading ? (
            <div className="flex items-center gap-3 rounded-2xl border border-[#e3eaf4] bg-white px-6 py-14 justify-center text-slate-500 font-semibold">
              <Loader2 className="h-5 w-5 animate-spin" /> {tr("Loading latest projects…", "সর্বশেষ প্রজেক্ট লোড হচ্ছে…")}
            </div>
          ) : projError ? (
            <div className="rounded-2xl border border-[#e3eaf4] bg-white px-6 py-12 text-center">
              <p className="font-bold text-[#0a1f44]">{tr("Latest projects could not be loaded.", "সর্বশেষ প্রজেক্ট লোড করা যায়নি।")}</p>
              <Button
                variant="outline"
                className="mt-4 font-bold"
                onClick={() => setReloadKey((k) => k + 1)}
              >
                <RefreshCw className="mr-2 h-4 w-4" /> {tr("Try Again", "আবার চেষ্টা করুন")}
              </Button>
            </div>
          ) : projects.length === 0 ? (
            <div className="rounded-2xl border-[1.5px] border-dashed border-[#c3d2e8] bg-white px-6 py-12 text-center">
              <Building2 className="h-10 w-10 mx-auto text-slate-300" />
              <p className="font-bold text-[#0a1f44] mt-3">{tr("No published projects yet", "এখনো কোনো প্রকাশিত প্রজেক্ট নেই")}</p>
              <p className="text-sm text-slate-500 mt-1">
                {tr("Published projects will appear here automatically.", "প্রকাশিত প্রজেক্ট এখানে নিজে থেকেই দেখা যাবে।")}
              </p>
            </div>
          ) : (
            <div
              ref={trackRef}
              className="hf-no-scrollbar grid grid-flow-col auto-cols-[86%] sm:auto-cols-[calc((100%-2rem)/3)] gap-4 overflow-x-auto snap-x snap-mandatory pb-2"
            >
              {projects.map((project) => {
                const cover = project.images?.find((img) => img?.url);
                return (
                  <Link
                    key={project._id}
                    href={project.slug ? `/portfolio/${project.slug}` : "/portfolio"}
                    className="group snap-start overflow-hidden rounded-[18px] border border-[#e3eaf4] bg-white shadow-[0_14px_30px_rgba(10,31,68,.09)] transition-all hover:-translate-y-1 hover:shadow-[0_22px_40px_rgba(10,31,68,.16)]"
                  >
                    <div
                      className="relative h-44 overflow-hidden"
                      style={{ background: "linear-gradient(150deg,#0d2a5c,#16407f)" }}
                    >
                      {cover ? (
                        <Image
                          src={cover.url}
                          alt={cover.alt || project.title}
                          fill
                          sizes="(max-width: 640px) 86vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 grid place-items-center"
                          style={{
                            backgroundImage:
                              "linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)",
                            backgroundSize: "26px 26px",
                          }}
                        >
                          <Building2 className="h-14 w-14 text-white/70" />
                        </div>
                      )}
                      <span className="absolute left-3 top-3 rounded-full border border-amber-400/60 bg-[#081a3a]/80 px-2.5 py-1 text-[10px] font-black tracking-[.12em] text-amber-300">
                        {categoryLabel(project.category, locale).toUpperCase()}
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-[15px] leading-snug text-[#0a1f44] line-clamp-2">
                        {project.title}
                      </h3>
                      {project.description ? (
                        <p className="text-[12.5px] text-slate-500 leading-relaxed mt-1.5 line-clamp-2">
                          {project.description}
                        </p>
                      ) : null}
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {project.location ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#e3eaf4] bg-[#eef3fa] px-2.5 py-1 text-[11px] font-bold text-slate-600">
                            <MapPin className="h-3 w-3" /> {project.location}
                          </span>
                        ) : null}
                        {(project.tags || []).slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}

          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 mt-5 font-extrabold text-sm text-[#0a1f44] border-b-2 border-amber-500 pb-0.5 hover:text-amber-700 transition-colors"
          >
            {tr("View All Projects", "সব প্রজেক্ট দেখুন")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ─── SERVICES SHORT PREVIEW ─── */}
      <section className="py-6 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-7">
            <span className="text-[11px] font-black uppercase tracking-[.2em] text-amber-700">{tr("What We Do", "আমরা যা করি")}</span>
            <h2 className="text-3xl md:text-4xl font-black font-heading text-[#0a1f44] mt-1.5">{tr("Our Services", "আমাদের সেবাসমূহ")}</h2>
            <p className="text-slate-500 text-sm mt-2">{tr("A short preview — full details are on the Services page.", "সংক্ষিপ্ত ঝলক — বিস্তারিত সেবাসমূহ পেজে আছে।")}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {services.map((svc) => {
              const Icon = svc.icon;
              return (
                <Link
                  key={svc.title}
                  href={svc.href}
                  prefetch
                  className="group flex items-center gap-3 rounded-[15px] border border-[#e3eaf4] bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-[0_14px_28px_rgba(10,31,68,.12)]"
                >
                  <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-gradient-to-br from-[#eaf1fd] to-[#dbe8fb] text-[#0e2c5f]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold leading-snug text-[#0a1f44]">{tr(svc.title, svc.titleBn)}</span>
                    <span className="block text-[11.5px] font-semibold text-slate-500 mt-0.5">
                      {tr("See details on Services", "সেবাসমূহে বিস্তারিত দেখুন")}
                    </span>
                  </span>
                  <ArrowRight className="ml-auto h-4 w-4 flex-none text-amber-600 transition-transform group-hover:translate-x-0.5" />
                </Link>
              );
            })}
          </div>
          <Link
            href="/services"
            prefetch
            className="inline-flex items-center gap-2 mt-5 font-extrabold text-sm text-[#0a1f44] border-b-2 border-amber-500 pb-0.5 hover:text-amber-700 transition-colors"
          >
            {tr("Explore All Services", "সব সেবা দেখুন")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="text-[11px] font-black uppercase tracking-[.2em] text-amber-700">{tr("Simple Process", "সহজ প্রক্রিয়া")}</span>
            <h2 className="text-3xl md:text-4xl font-black font-heading text-[#0a1f44] mt-1.5">{tr("How It Works", "কীভাবে কাজ হয়")}</h2>
            <p className="text-slate-500 text-sm mt-2 max-w-xl leading-relaxed">
              {tr("Four straightforward steps from your idea through design, submission support and construction.", "আপনার ধারণা থেকে ডিজাইন, জমা দেওয়ার সহায়তা ও নির্মাণ পর্যন্ত চারটি সহজ ধাপ।")}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative overflow-hidden rounded-[17px] border border-[#e3eaf4] bg-white p-5"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-2 right-2 text-[52px] font-black leading-none text-[#eef3fa] select-none"
                >
                  {step.step}
                </span>
                <div
                  className="relative grid h-11 w-11 place-items-center rounded-[13px] font-black text-amber-400"
                  style={{ background: `linear-gradient(145deg, ${NAVY2}, ${NAVY})` }}
                >
                  {step.step}
                </div>
                <h3 className="relative mt-3.5 text-[15px] font-bold text-[#0a1f44]">{tr(step.title, step.titleBn)}</h3>
                <p className="relative mt-1.5 text-[12.5px] leading-relaxed text-slate-500">{tr(step.desc, step.descBn)}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/book-appointment">
              <Button size="lg" className="font-extrabold px-8 bg-[#0a1f44] hover:bg-[#0e2c5f]">
                {tr("Start Your Project Today", "আজই আপনার প্রজেক্ট শুরু করুন")} <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── WHY CHOOSE US ─── */}
      <section className="pb-16 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="text-[11px] font-black uppercase tracking-[.2em] text-amber-700">{tr("Why Choose Us", "কেন আমাদের বেছে নেবেন")}</span>
            <h2 className="text-3xl md:text-4xl font-black font-heading text-[#0a1f44] mt-1.5">
              {tr("Experience You Can Build On", "যে অভিজ্ঞতার উপর ভরসা করে নির্মাণ করতে পারেন")}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {whyUs.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="flex gap-3 rounded-[15px] border border-[#e3eaf4] bg-gradient-to-b from-white to-[#f6f9ff] p-4"
                >
                  <span className="grid h-9 w-9 flex-none place-items-center rounded-[10px] bg-amber-100 text-amber-700">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span>
                    <span className="block text-[13px] font-bold leading-snug text-[#0a1f44]">{tr(item.title, item.titleBn)}</span>
                    <span className="block text-[11.8px] leading-relaxed text-slate-500 mt-1">{tr(item.desc, item.descBn)}</span>
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── TRACK PLAN ─── */}
      <section className="pb-16 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="relative overflow-hidden rounded-[20px] px-5 py-10 sm:p-10 text-center text-white"
            style={{
              background:
                "radial-gradient(600px 260px at 90% 0, rgba(245,166,35,.3), transparent 55%), linear-gradient(135deg,#081a3a,#0e2c5f)",
            }}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.07) 1px, transparent 1px)",
                backgroundSize: "34px 34px",
              }}
            />
            <div className="relative">
              <ShieldCheck className="w-12 h-12 text-amber-400 mx-auto" />
              <h2 className="text-2xl md:text-4xl font-black font-heading mt-4">
                {tr("Track Your Plan Submission File", "আপনার প্ল্যান জমার ফাইল ট্র্যাক করুন")}
              </h2>
              <p className="text-blue-100/80 text-sm md:text-base mt-2.5">
                {tr("Enter your File ID to see the current recorded status of your submission file.", "আপনার জমা দেওয়া ফাইলের বর্তমান রেকর্ড করা অবস্থা দেখতে ফাইল আইডি লিখুন।")}
              </p>
              <form
                onSubmit={handleTrack}
                className="flex flex-col sm:flex-row gap-2.5 justify-center max-w-xl mx-auto mt-6"
              >
                <div className="relative flex-grow">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder={tr("Enter File ID (e.g. HF-20261101-0001)", "ফাইল আইডি লিখুন (যেমন HF-20261101-0001)")}
                    aria-label={tr("File ID", "ফাইল আইডি")}
                    className="w-full h-[52px] pl-12 pr-4 rounded-[13px] bg-white text-slate-900 focus:ring-2 focus:ring-amber-400 outline-none"
                    value={trackQuery}
                    onChange={(e) => setTrackQuery(e.target.value)}
                    required
                  />
                </div>
                <Button
                  type="submit"
                  className="h-[52px] px-7 bg-gradient-to-b from-amber-300 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-[#231600] font-black text-base"
                >
                  {tr("Track Now", "এখনই ট্র্যাক করুন")}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS (real reviews only) ─── */}
      <section className="pb-16 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="text-[11px] font-black uppercase tracking-[.2em] text-amber-700">{tr("Client Reviews", "ক্লায়েন্টের মতামত")}</span>
            <h2 className="text-3xl md:text-4xl font-black font-heading text-[#0a1f44] mt-1.5">
              {tr("What Our Clients Say", "আমাদের ক্লায়েন্টরা যা বলেন")}
            </h2>
            <p className="text-slate-500 text-sm mt-2">{tr("Reviews published by clients after completed work.", "কাজ শেষ হওয়ার পর ক্লায়েন্টদের প্রকাশিত মতামত।")}</p>
          </div>
          <TestimonialCarousel />
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="pb-16 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-7">
            <span className="text-[11px] font-black uppercase tracking-[.2em] text-amber-700">{tr("FAQ", "সাধারণ জিজ্ঞাসা")}</span>
            <h2 className="text-3xl md:text-4xl font-black font-heading text-[#0a1f44] mt-1.5">{tr("Common Questions", "সাধারণ প্রশ্ন")}</h2>
          </div>
          <div className="grid gap-2.5 max-w-3xl">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-[14px] border border-[#e3eaf4] bg-white px-5 py-4"
              >
                <summary className="cursor-pointer list-none flex items-center justify-between gap-3 font-extrabold text-sm text-[#0a1f44] [&::-webkit-details-marker]:hidden">
                  {tr(faq.q, faq.qBn)}
                  <span className="text-amber-600 text-lg leading-none group-open:hidden">+</span>
                  <span className="text-amber-600 text-lg leading-none hidden group-open:inline">–</span>
                </summary>
                <p className="text-[13px] leading-relaxed text-slate-500 mt-2.5">{tr(faq.a, faq.aBn)}</p>
              </details>
            ))}
          </div>
          <Link
            href="/faq"
            className="inline-flex items-center gap-2 mt-5 font-extrabold text-sm text-[#0a1f44] border-b-2 border-amber-500 pb-0.5 hover:text-amber-700 transition-colors"
          >
            {tr("See All FAQs", "সব সাধারণ জিজ্ঞাসা দেখুন")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ─── FINAL CTA ─── */}
      <section className="pb-16 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[22px] px-5 py-12 sm:p-12 text-center text-white"
            style={{
              background:
                "radial-gradient(700px 300px at 15% 0, rgba(245,166,35,.32), transparent 55%), linear-gradient(135deg,#0e2c5f,#081a3a)",
            }}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px)",
                backgroundSize: "36px 36px",
              }}
            />
            <div className="relative">
              <Heart className="w-8 h-8 text-amber-400 mx-auto mb-3" />
              <h2 className="text-3xl md:text-4xl font-black font-heading leading-tight">
                {tr("Plan your plot with ", "আপনার প্লটের পরিকল্পনা করুন ")}<span className="text-amber-400">{tr("confidence", "আত্মবিশ্বাসে")}</span>
              </h2>
              <p className="text-blue-100/80 text-sm md:text-base mt-3 max-w-xl mx-auto leading-relaxed">
                {tr("Talk to us in a free consultation about your land and requirements — step-by-step guidance from design through construction support.", "আপনার জমি ও চাহিদা নিয়ে ফ্রি পরামর্শে আমাদের সঙ্গে কথা বলুন — ডিজাইন থেকে নির্মাণ সহায়তা পর্যন্ত ধাপে ধাপে নির্দেশনা।")}
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3 mt-7 font-black text-lg">
                <a
                  href="tel:+8801778506500"
                  className="rounded-[13px] border border-white/30 bg-white/10 px-5 py-3 hover:bg-white/20 transition-colors"
                >
                  01778-506500
                </a>
                <a
                  href="tel:+8801631186218"
                  className="rounded-[13px] border border-white/30 bg-white/10 px-5 py-3 hover:bg-white/20 transition-colors"
                >
                  01631-186218
                </a>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-5">
                <Link href="/book-appointment" prefetch className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto h-14 px-8 text-base font-extrabold bg-gradient-to-b from-amber-300 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-[#231600]"
                  >
                    {tr("Book Free Consultation", "ফ্রি পরামর্শ বুক করুন")}
                  </Button>
                </Link>
                <a
                  href={whatsappLeadHref(
                    SITE_CONFIG.whatsapp,
                    tr("Hello, I want a free consultation about my building design. My plot details: ", "আসসালামু আলাইকুম, আমি বিল্ডিং ডিজাইন নিয়ে ফ্রি পরামর্শ চাই। আমার জমির বিবরণ: "),
                    "Home final CTA"
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-lead-source="home-final-cta"
                  data-lead-channel="whatsapp"
                  className="w-full sm:w-auto"
                >
                  <Button
                    size="lg"
                    className="w-full sm:w-auto h-14 px-8 text-base font-extrabold bg-[#22b573] hover:bg-[#1da266] text-white"
                  >
                    <MessageCircle className="mr-2 w-5 h-5" /> {tr("WhatsApp Us", "WhatsApp করুন")}
                  </Button>
                </a>
                <a href="tel:+8801778506500" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto h-14 px-8 text-base font-extrabold bg-white/5 border-[1.5px] border-white/40 text-white hover:bg-white hover:text-[#0a1f44]"
                  >
                    <Phone className="mr-2 w-5 h-5" /> {tr("Call Now", "কল করুন")}
                  </Button>
                </a>
              </div>
              <p className="mt-6 flex items-center justify-center gap-1.5 text-xs font-semibold text-blue-200/70">
                <CheckCircle2 className="h-3.5 w-3.5 text-amber-400" />
                {tr("Clear scope and quotation before work begins", "কাজ শুরুর আগে স্পষ্ট পরিধি ও কোটেশন")}
                <Star className="h-3.5 w-3.5 text-amber-400 ml-2" />
                {tr("Free first consultation", "প্রথম পরামর্শ ফ্রি")}
              </p>
            </div>
          </motion.div>
        </div>
      </section>
      <InternalLinkSection title="Explore services, calculators & guides" titleBn="সেবা, ক্যালকুলেটর ও গাইড দেখুন" links={HOME_EXPLORE_LINKS} />
    </main>
  );
}
