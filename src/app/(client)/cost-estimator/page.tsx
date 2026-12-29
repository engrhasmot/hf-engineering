"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Calculator, BarChart3, Headset, ShieldCheck, Scan, FileImage, Brain, Cpu, ArrowRight, Building2, Layers } from "lucide-react";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";
import dynamic from "next/dynamic";
import SEOHead from "@/components/shared/SEOHead";
import { useLanguage } from "@/context/LanguageContext";
import InternalLinkSection from "@/components/seo/InternalLinks";
import { CALCULATOR_LINKS, SERVICE_LINKS_EN } from "@/lib/internal-links";

const CostEstimator = dynamic(() => import("@/components/estimator/CostEstimator"), {
  loading: () => (
    <div className="flex justify-center py-20">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
    </div>
  ),
});

const BlueprintBOQAnalyzer = dynamic(() => import("@/components/estimator/BlueprintBOQAnalyzer"), {
  loading: () => (
    <div className="flex justify-center py-20">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-accent border-t-transparent" />
    </div>
  ),
});

const TABS = [
  {
    id: "estimator",
    labelBn: "খরচ ক্যালকুলেটর",
    labelEn: "Cost Estimator",
    icon: <Calculator className="w-4 h-4" />,
    descEn: "Construction cost from area and number of floors",
    descBn: "এলাকা ও তলা সংখ্যা দিয়ে নির্মাণ খরচ",
    badgeEn: null,
    badgeBn: null,
  },
  {
    id: "boq",
    labelBn: "AI ব্লুপ্রিন্ট BOQ",
    labelEn: "AI BOQ Analyzer",
    icon: <Sparkles className="w-4 h-4" />,
    descEn: "Upload a drawing for an AI materials estimate",
    descBn: "ড্রয়িং আপলোড করে AI-তে মালামালের হিসাব",
    badgeEn: "New ✨",
    badgeBn: "নতুন ✨",
  },
] as const;

type TabId = (typeof TABS)[number]["id"];

const AI_FEATURES = [
  {
    icon: <Scan className="w-5 h-5" />,
    titleEn: "Automatic drawing reading",
    titleBn: "স্বয়ংক্রিয় ড্রয়িং রিডিং",
    descEn: "Gemini AI automatically identifies rooms, walls and columns in your floor plan",
    descBn: "Gemini AI আপনার ফ্লোর প্ল্যানের রুম, ওয়াল ও কলাম স্বয়ংক্রিয়ভাবে শনাক্ত করে",
  },
  {
    icon: <Brain className="w-5 h-5" />,
    titleEn: "Follows BNBC 2020 standards",
    titleBn: "BNBC 2020 মান অনুসরণ",
    descEn: "Quantities set by the Bangladesh National Building Code and local municipality/authority rules",
    descBn: "বাংলাদেশ ন্যাশনাল বিল্ডিং কোড ও স্থানীয় পৌরসভা/কর্তৃপক্ষ বিধিমালা অনুযায়ী পরিমাণ নির্ধারণ",
  },
  {
    icon: <BarChart3 className="w-5 h-5" />,
    titleEn: "Detailed BOQ sheet",
    titleBn: "বিস্তারিত BOQ শিট",
    descEn: "Separate quantities for rebar (by diameter), cement, sand, stone and bricks",
    descBn: "রড (ডায়ামিটার ভেদে), সিমেন্ট, বালি, পাথর ও ইটের পরিমাণ আলাদাভাবে",
  },
  {
    icon: <Cpu className="w-5 h-5" />,
    titleEn: "Current market rates",
    titleBn: "বর্তমান বাজারদর",
    descEn: "Cost projection at the latest 2024-2025 market rates",
    descBn: "২০২৪-২০২৫ সালের সর্বশেষ বাজারদর অনুযায়ী খরচের প্রজেকশন",
  },
];

const trustBadges = [
  { icon: BarChart3, labelEn: "BNBC 2020 standards", labelBn: "BNBC 2020 মান" },
  { icon: Headset, labelEn: "Free consultation", labelBn: "বিনামূল্যে পরামর্শ" },
  { icon: ShieldCheck, labelEn: "Instant report", labelBn: "তাৎক্ষণিক রিপোর্ট" },
  { icon: FileImage, labelEn: "PDF/Image support", labelBn: "PDF/Image সাপোর্ট" },
];

export default function CostEstimatorPage() {
  const { tr } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabId>("estimator");

  return (
    <div className="w-full">
      <SEOHead
        title={tr("Construction Cost Calculator & AI BOQ Analyzer", "নির্মাণ খরচ ক্যালকুলেটর ও AI BOQ অ্যানালাইজার")}
        description={tr(
          "Upload a floor plan and use AI to estimate rebar, cement, sand and brick quantities and cost, to BNBC 2020 and local building code standards.",
          "ফ্লোর প্ল্যান আপলোড করুন, AI দিয়ে রড, সিমেন্ট, বালি, ইটের পরিমাণ ও খরচ হিসাব করুন। BNBC 2020 ও স্থানীয় বিল্ডিং কোড মান অনুযায়ী।"
        )}
      />

      {/* ── Hero ── */}
      <section className="bg-primary pt-28 pb-10 text-center px-4 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-accent/20 text-accent px-4 py-1.5 rounded-full text-sm font-bold mb-4 border border-accent/30"
          >
            <Sparkles className="w-4 h-4" /> {tr("Free Consultation · 10+ years of practical work experience", "ফ্রি পরামর্শ · ১০+ বছরের বাস্তব কাজের অভিজ্ঞতা")}
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold font-heading text-primary-foreground mb-6 leading-tight"
          >
            {tr("Building Cost ", "বিল্ডিং খরচ ")}
            <span className="text-accent">{tr("Estimator", "ক্যালকুলেটর")}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-base md:text-xl text-primary-foreground/80 max-w-3xl mx-auto"
          >
            {tr(
              "Estimate your building construction cost in a few steps, or upload a floor plan for a BOQ analysis. The result is an approximate estimate — not a fixed quotation.",
              "কয়েকটি ধাপে আপনার বিল্ডিং নির্মাণের খরচ হিসাব করুন, অথবা BOQ বিশ্লেষণের জন্য ফ্লোর প্ল্যান আপলোড করুন। ফলাফলটি আনুমানিক হিসাব — নির্দিষ্ট কোটেশন নয়।"
            )}
          </motion.p>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="flex flex-wrap justify-center gap-3 mt-8"
          >
            {trustBadges.map((badge, i) => (
              <div
                key={i}
                className="flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm px-4 py-2 rounded-full border border-primary-foreground/20"
              >
                <badge.icon className="w-4 h-4 text-accent" />
                <span className="text-xs md:text-sm font-semibold text-primary-foreground">{tr(badge.labelEn, badge.labelBn)}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── AI Features Strip (shown when BOQ tab) ── */}
      {activeTab === "boq" && (
        <motion.section
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="bg-accent/5 border-b border-accent/20 py-8 overflow-hidden"
        >
          <div className="max-w-5xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {AI_FEATURES.map((f, i) => (
                <div key={i} className="text-center space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center mx-auto">
                    {f.icon}
                  </div>
                  <div className="font-bold text-sm">{tr(f.titleEn, f.titleBn)}</div>
                  <div className="text-xs text-muted-foreground leading-relaxed">{tr(f.descEn, f.descBn)}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>
      )}

      {/* ── Tab Navigation ── */}
      <section className="bg-background border-b border-border sticky top-[64px] z-30">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-4 text-sm font-bold transition-all border-b-2 ${
                  activeTab === tab.id
                    ? "border-accent text-accent"
                    : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
                }`}
              >
                {tab.icon}
                <span>{tr(tab.labelEn, tab.labelBn)}</span>
                {tab.badgeEn && tab.badgeBn && (
                  <span className="absolute -top-1 -right-1 text-[10px] bg-accent text-primary-foreground px-1.5 py-0.5 rounded-full font-bold whitespace-nowrap">
                    {tr(tab.badgeEn, tab.badgeBn)}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>


      {/* ── Content ── */}
      <section className="py-10 md:py-14 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {activeTab === "estimator" && (
            <motion.div key="estimator" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-4xl font-bold font-heading mb-3">
                  {tr("Construction Cost Calculator", "নির্মাণ খরচ ক্যালকুলেটর")}
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  {tr(
                    "Enter your area, floors and construction quality to get an approximate cost range with a clear breakdown.",
                    "এলাকা, তলা ও নির্মাণের মান দিন — স্পষ্ট বিবরণসহ আনুমানিক খরচের পরিসর পাবেন।"
                  )}
                </p>
              </div>
              <CostEstimator />
            </motion.div>
          )}

          {activeTab === "boq" && (
            <motion.div key="boq" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-1.5 rounded-full text-sm font-bold mb-3 border border-accent/20">
                  <Sparkles className="w-4 h-4" /> {tr("Powered by Gemini AI", "Gemini AI দ্বারা চালিত")}
                </div>
                <h2 className="text-2xl md:text-4xl font-bold font-heading mb-4">
                  {tr("AI Blueprint BOQ Analyzer", "AI ব্লুপ্রিন্ট BOQ অ্যানালাইজার")}
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  {tr(
                    "Upload your 2D floor plan or architectural drawing. The AI engine will prepare a complete BOQ for rebar, cement, sand, stone and bricks to BNBC 2020 and national building code standards.",
                    "আপনার ২D ফ্লোর প্ল্যান বা আর্কিটেকচারাল ড্রয়িং আপলোড করুন। AI ইঞ্জিন BNBC 2020 ও ন্যাশনাল বিল্ডিং কোড মান অনুযায়ী রড, সিমেন্ট, বালি, পাথর ও ইটের সম্পূর্ণ BOQ তৈরি করবে।"
                  )}
                </p>
              </div>
              <BlueprintBOQAnalyzer />
            </motion.div>
          )}
        </div>
      </section>

      {/* ── Free calculators (additive links) ── */}
      <section className="py-10 bg-background border-t border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold font-heading text-center mb-2">
            {tr("More free calculators", "আরও ফ্রি ক্যালকুলেটর")}
          </h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-6">
            {tr(
              "Approximate, formula-open tools for early planning — not an authority approval and not a BOQ.",
              "শুরুর পরিকল্পনার জন্য আনুমানিক, সূত্রসহ খোলা টুল — কর্তৃপক্ষের অনুমোদন নয়, BOQ-ও নয়।"
            )}
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              href="/far-calculator"
              data-lead-source="cost-estimator-to-far-calculator"
              className="group rounded-2xl border border-border bg-card p-5 shadow-sm transition hover:border-accent/60"
            >
              <span className="flex items-center justify-between gap-2 font-bold font-heading text-lg">
                <span className="inline-flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-accent" />
                  {tr("FAR Calculator", "FAR ক্যালকুলেটর")}
                </span>
                <ArrowRight className="w-4 h-4 text-accent transition group-hover:translate-x-0.5" />
              </span>
              <span className="mt-1.5 block text-sm text-muted-foreground leading-relaxed">
                {tr(
                  "Plot area in katha/sqft, road width, coverage and your confirmed FAR → approximate max floor area, footprint and floors.",
                  "জমি কাঠা/বর্গফুটে, রাস্তার প্রস্থ, কভারেজ ও আপনার নিশ্চিত FAR → আনুমানিক সর্বোচ্চ ফ্লোর এরিয়া, ফুটপ্রিন্ট ও তলা।"
                )}
              </span>
            </Link>
            <Link
              href="/rod-cement-calculator"
              data-lead-source="cost-estimator-to-rod-cement-calculator"
              className="group rounded-2xl border border-border bg-card p-5 shadow-sm transition hover:border-accent/60"
            >
              <span className="flex items-center justify-between gap-2 font-bold font-heading text-lg">
                <span className="inline-flex items-center gap-2">
                  <Layers className="w-5 h-5 text-accent" />
                  {tr("Rod & Cement Calculator", "রড ও সিমেন্ট ক্যালকুলেটর")}
                </span>
                <ArrowRight className="w-4 h-4 text-accent transition group-hover:translate-x-0.5" />
              </span>
              <span className="mt-1.5 block text-sm text-muted-foreground leading-relaxed">
                {tr(
                  "Floor area, floors and structure type → approximate rod (kg/ton) and cement bags as a range, with editable assumptions.",
                  "ফ্লোর এরিয়া, তলা ও স্ট্রাকচারের ধরন → বদলানো যায় এমন ধারণায় আনুমানিক রড (কেজি/টন) ও সিমেন্টের ব্যাগ পরিসর হিসেবে।"
                )}
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="py-10 bg-muted/30 border-t border-border">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-2xl md:text-3xl font-bold font-heading">
            {tr("Need a detailed BOQ and construction plan?", "বিস্তারিত BOQ ও নির্মাণ পরিকল্পনা দরকার?")}
          </h2>
          <p className="text-muted-foreground">
            {tr(
              "Talk to us for a free consultation. A fixed quotation is agreed before work begins — no hidden charges. Call 01631-186218 or WhatsApp 01778-506500.",
              "ফ্রি পরামর্শের জন্য আমাদের সঙ্গে কথা বলুন। কাজ শুরুর আগে নির্দিষ্ট কোটেশন ঠিক করা হয় — কোনো লুকানো খরচ নেই। কল করুন 01631-186218 অথবা WhatsApp 01778-506500।"
            )}
          </p>
          <a
            href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "8801778506500"}?text=${encodeURIComponent(
              tr(
                "I used the AI BOQ Analyzer and would like advice on a detailed construction plan.",
                "আমি AI BOQ অ্যানালাইজার ব্যবহার করেছি এবং বিস্তারিত নির্মাণ পরিকল্পনার জন্য পরামর্শ নিতে চাই।"
              )
            )}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold px-8 py-4 rounded-xl text-lg transition-all hover:shadow-lg hover:scale-105">
              <WhatsAppIcon className="w-6 h-6" />
              {tr("Chat on WhatsApp", "WhatsApp-এ কথা বলুন")}
            </button>
          </a>
        </div>
      </section>
      <InternalLinkSection title="More calculators & services" titleBn="আরও ক্যালকুলেটর ও সেবা" links={[...CALCULATOR_LINKS, ...SERVICE_LINKS_EN.slice(0,6)]} excludeHref="/cost-estimator" />
    </div>
  );
}
