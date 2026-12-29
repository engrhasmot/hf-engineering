"use client";

import { useState } from "react";
import { Building, FileCheck, ShieldCheck, Phone, Printer, RotateCcw, Check, AlertCircle } from "lucide-react";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";
import SEOHead from "@/components/shared/SEOHead";
import { useLanguage } from "@/context/LanguageContext";
import InternalLinkSection from "@/components/seo/InternalLinks";
import { FAQ_LINKS } from "@/lib/internal-links";

interface ChecklistItem {
  id: string;
  titleBn: string;
  titleEn: string;
  descBn: string;
  descEn: string;
  required: boolean;
}

interface ChecklistCategory {
  titleBn: string;
  titleEn: string;
  items: ChecklistItem[];
}

const CHECKLIST_DATA: Record<string, ChecklistCategory[]> = {
  rajuk: [
    {
      titleBn: "১. জমি ও মালিকানার কাগজপত্র",
      titleEn: "1. Land Ownership Documents",
      items: [
        {
          id: "r_deed",
          titleBn: "মূল দলিল ও প্রয়োজনীয় বায়া দলিল",
          titleEn: "Original Registered Deed & Chain Deeds",
          descBn: "রেজিস্ট্রিকৃত মূল দলিল এবং পূর্বের মালিকানার ধারাবাহিক বায়া দলিলের সত্যায়িত কপি।",
          descEn: "Original deed and chain of prior ownership title deeds.",
          required: true,
        },
        {
          id: "r_namjari",
          titleBn: "হালনাগাদ নামজারি খতিয়ান ও ডি.সি.আর",
          titleEn: "Mutated Khatian (Namjari) & DCR",
          descBn: "সহকারী কমিশনার (ভূমি) অফিস থেকে প্রাপ্ত আবেদনকারীর নামের নামজারি খতিয়ান ও ডিসিআর ডুপ্লিকেট কার্বন রসিদ।",
          descEn: "Latest Namjari Porcha and DCR receipt in the applicant's name.",
          required: true,
        },
        {
          id: "r_tax",
          titleBn: "চলতি অর্থবছর পর্যন্ত ভূমি উন্নয়ন কর (খাজনা)",
          titleEn: "Up-to-date Land Development Tax Receipt (Khajna)",
          descBn: "অনলাইনে বা সংশ্লিষ্ট ইউনিয়ন ভূমি অফিস থেকে প্রদত্ত হাল সনের খাজনা দাখিলা।",
          descEn: "Paid tax receipt for the current fiscal year.",
          required: true,
        },
        {
          id: "r_mouza",
          titleBn: "সত্যায়িত মৌজা নকশা",
          titleEn: "Certified Mouza Map Sheet",
          descBn: "ডিসি অফিস বা রেকর্ড রুম থেকে প্রাপ্ত সিএস/এসএ/আরএস/বিএস মৌজা ম্যাপের সার্টিফাইড কপি।",
          descEn: "Certified Mouza sheet showing plot location clearly.",
          required: true,
        },
        {
          id: "r_nid",
          titleBn: "মালিকের NID ও পাসপোর্ট সাইজ ছবি",
          titleEn: "Owner's NID & Passport Size Photos",
          descBn: "জমির সকল মালিকের জাতীয় পরিচয়পত্র ও সদ্য তোলা রঙিন ছবি।",
          descEn: "NID copy and photos of all legal land owners.",
          required: true,
        },
      ],
    },
    {
      titleBn: "২. কারিগরি ড্রয়িং ও রিপোর্ট",
      titleEn: "2. Technical Drawings & Reports",
      items: [
        {
          id: "r_arch",
          titleBn: "আর্কিটেকচারাল প্ল্যান (IAB রেজিস্টার্ড আর্কিটেক্ট)",
          titleEn: "Architectural Drawings (IAB Approved)",
          descBn: "সাইট প্ল্যান, ফ্লোর প্ল্যান, এলিভেশন, সেকশন ও সেটব্যাক রুলস অনুযায়ী প্রস্তুতকৃত ড্রয়িং।",
          descEn: "Master layout, elevations, setbacks, and floor plans.",
          required: true,
        },
        {
          id: "r_struct",
          titleBn: "স্ট্রাকচারাল ডিজাইন ও বিএনবিসি কমপ্লায়েন্স রিপোর্ট",
          titleEn: "Structural Design & Calculation (IEB Registered Engineer)",
          descBn: "ইঞ্জিনিয়ার্স ইনস্টিটিউশন (IEB) সদস্য সিভিল/স্ট্রাকচারাল ইঞ্জিনিয়ারের স্বাক্ষরিত লোড ও আর্থকোয়েক ক্যালকুলেশন।",
          descEn: "Structural load calculations following BNBC seismic & wind codes.",
          required: true,
        },
        {
          id: "r_soil",
          titleBn: "সয়েল টেস্ট / ভূ-তাত্ত্বিক অনুসন্ধান রিপোর্ট",
          titleEn: "Soil Investigation & Bearing Capacity Report",
          descBn: "অনুমোদিত জিওটেকনিক্যাল ল্যাব ও প্রফেশনাল ইঞ্জিনিয়ার দ্বারা প্রস্তুতকৃত মাটির বহনক্ষমতা ও বোরহোল লগ রিপোর্ট।",
          descEn: "Soil test report with certified soil bearing capacity.",
          required: true,
        },
        {
          id: "r_plumbing",
          titleBn: "প্লাম্বিং, স্যুয়ারেজ ও ইলেকট্রিক্যাল লেআউট",
          titleEn: "Plumbing, Sanitary & Electrical Layouts",
          descBn: "সেপটিক ট্যাংক, ড্রেনেজ কানেকশন ও বিল্ডিং ইলেকট্রিক্যাল সার্ভিস ডায়াগ্রাম।",
          descEn: "Sanitary drainage, septic tank details, and electrical load plan.",
          required: false,
        },
      ],
    },
    {
      titleBn: "৩. ছাড়পত্র ও অনাপত্তিপত্র",
      titleEn: "3. Special Clearances & NOCs",
      items: [
        {
          id: "r_luc",
          titleBn: "রাজউক ভূমি ব্যবহার ছাড়পত্র (LUC)",
          titleEn: "RAJUK Land Use Clearance (LUC)",
          descBn: "ঢাকা ডিটেইলড এরিয়া প্ল্যান (DAP) অনুযায়ী প্লটটির ব্যবহারের অনুমতিপত্র।",
          descEn: "Land Use Clearance in accordance with Dhaka DAP regulations.",
          required: true,
        },
        {
          id: "r_fire",
          titleBn: "ফায়ার সার্ভিস ও সিভিল ডিফেন্স অনাপত্তি (NOC)",
          titleEn: "Fire Safety Clearance (for 7+ floors/commercial)",
          descBn: "৭ তলার বেশি উচ্চতার আবাসিক ভবন বা যেকোনো বাণিজ্যিক ভবনের জন্য বাধ্যতামূলক।",
          descEn: "Mandatory for high-rise residential (7+ stories) or commercial buildings.",
          required: false,
        },
        {
          id: "r_env",
          titleBn: "পরিবেশ অধিদপ্তরের ছাড়পত্র (DOE)",
          titleEn: "Department of Environment Clearance",
          descBn: "নির্দিষ্ট এলাকার বৃহৎ বা বাণিজ্যিক আবাসন প্রকল্পের ক্ষেত্রে প্রযোজ্য।",
          descEn: "Required for commercial complexes or large residential projects.",
          required: false,
        },
      ],
    },
  ],
  municipality: [
    {
      titleBn: "১. জমির মালিকানা সংক্রান্ত কাগজ",
      titleEn: "1. Land Ownership Documents",
      items: [
        {
          id: "m_deed",
          titleBn: "রেজিস্ট্রিকৃত মূল দলিল ও বায়া দলিল",
          titleEn: "Registered Original Deed & Chain Deeds",
          descBn: "জমির বৈধ স্বত্ব ও দখল প্রমাণের জন্য রেজিস্ট্রিকৃত দলিলের কপি।",
          descEn: "Registered deed showing valid title and possession.",
          required: true,
        },
        {
          id: "m_namjari",
          titleBn: "নামজারি খতিয়ান ও ডিসিআর",
          titleEn: "Namjari Porcha & DCR",
          descBn: "আবেদনকারীর নিজ নামে হালনাগাদ জমা-খারিজ বা নামজারি রেকর্ড।",
          descEn: "Updated Namjari record in the applicant's name.",
          required: true,
        },
        {
          id: "m_tax",
          titleBn: "হাল খাজনা দাখিলা ও পৌর কর পরিশোধের প্রমাণ",
          titleEn: "Current Land Tax & Pourashava Holding Tax",
          descBn: "ভূমি উন্নয়ন কর এবং পৌরসভা বা ইউনিয়ন পরিষদের কোনো বকেয়া থাকলে তা পরিশোধের রসিদ।",
          descEn: "Up-to-date land development tax and municipal holding clearance.",
          required: true,
        },
        {
          id: "m_mouza",
          titleBn: "মৌজা ম্যাপ ও প্লট সীমানা চিহ্নিতকরণ",
          titleEn: "Certified Mouza Sheet & Plot Demarcation",
          descBn: "রাস্তার প্রশস্ততা এবং প্লটের দৈর্ঘ্য-প্রস্থ প্রদর্শনকারী দাগের অবস্থান।",
          descEn: "Mouza sheet highlighting road width and boundary coordinates.",
          required: true,
        },
      ],
    },
    {
      titleBn: "২. নকশা ও প্রকৌশল ড্রয়িং",
      titleEn: "2. Engineering Plans",
      items: [
        {
          id: "m_plan",
          titleBn: "পৌরসভার বিধি মোতাবেক আর্কিটেকচারাল নকশা",
          titleEn: "Architectural Blueprint Plan",
          descBn: "সামনে, পেছনে ও পাশে নির্ধারিত জায়গা (Setback) ছেড়ে প্রস্তুতকৃত পূর্ণাঙ্গ ড্রয়িং।",
          descEn: "Full architectural blueprints observing local municipality setbacks.",
          required: true,
        },
        {
          id: "m_struct",
          titleBn: "সিভিল ইঞ্জিনিয়ারের স্ট্রাকচারাল ডিজাইন ও স্থায়িত্ব সনদ",
          titleEn: "Structural Design & Soundness Certificate",
          descBn: "আইইবি (IEB) তালিকাভুক্ত প্রফেশনাল সিভিল ইঞ্জিনিয়ারের সত্যায়ন পত্র।",
          descEn: "Structural safety certificate signed by an IEB member engineer.",
          required: true,
        },
        {
          id: "m_soil",
          titleBn: "সয়েল টেস্ট রিপোর্ট (৩ তলার বেশি হলে)",
          titleEn: "Soil Investigation Report (for 3+ stories)",
          descBn: "বহুতল ভবনের মাটির লোড বেয়ারিং সক্ষমতার পরীক্ষিত রিপোর্ট।",
          descEn: "Soil test log ensuring foundation stability for multi-story buildings.",
          required: true,
        },
      ],
    },
  ],
};

const STEPS = [
  {
    step: "01",
    titleBn: "সাইট ভিজিট ও ডিজিটাল সার্ভে",
    titleEn: "Site Visit & Digital Survey",
    descBn: "প্লটের সঠিক মাপ, সীমানা এবং সামনের রাস্তার প্রশস্ততা সুনির্দিষ্টভাবে পরিমাপ করা।",
    descEn: "Accurately measuring the plot dimensions, boundaries and front road width.",
  },
  {
    step: "02",
    titleBn: "সয়েল টেস্ট ও ভূ-তাত্ত্বিক পরীক্ষা",
    titleEn: "Soil Test & Geotechnical Investigation",
    descBn: "মাটির ভারবহন ক্ষমতা যাচাই করে নিরাপদ পাইলিং বা ফাউন্ডেশন নির্ধারণ।",
    descEn: "Checking the soil bearing capacity to determine safe piling or foundation.",
  },
  {
    step: "03",
    titleBn: "আর্কিটেকচারাল ও স্ট্রাকচারাল ড্রয়িং",
    titleEn: "Architectural & Structural Drawings",
    descBn: "রাজউক বা পৌরসভার বিল্ডিং কোড (BNBC) ও সেটব্যাক মেনে ভবনের পূর্ণাঙ্গ ড্রয়িং প্রস্তুত।",
    descEn: "Preparing complete building drawings following RAJUK or municipality building code (BNBC) and setback rules.",
  },
  {
    step: "04",
    titleBn: "অনলাইনে আবেদন ও ফাইল সাবমিশন",
    titleEn: "Online Application & File Submission",
    descBn: "নির্ধারিত সরকারি ফি পরিশোধ করে প্রয়োজনীয় সকল ডকুমেন্ট সহ আবেদনপত্র দাখিল।",
    descEn: "Submitting the application with all required documents after paying the prescribed government fee.",
  },
  {
    step: "05",
    titleBn: "মাঠ পরিদর্শন ও কর্তৃপক্ষের সিদ্ধান্ত",
    titleEn: "Site Inspection & Authority Decision",
    descBn: "কর্তৃপক্ষের পরিদর্শন ও যাচাই শেষে অনুমোদনের সিদ্ধান্ত কর্তৃপক্ষই দেয়।",
    descEn: "After the authority's inspection and verification, the approval decision is made by the authority.",
  },
];


export default function ApprovalGuidePage() {
  const { locale, tr } = useLanguage();
  const [authority, setAuthority] = useState<"rajuk" | "municipality">("rajuk");
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  const categories = CHECKLIST_DATA[authority];
  const allItems = categories.flatMap((c) => c.items);
  const total = allItems.length;
  const checked = allItems.filter((i) => checkedIds[i.id]).length;
  const pct = total ? Math.round((checked / total) * 100) : 0;
  const authorityLabel =
    authority === "rajuk" ? "RAJUK" : tr("Municipality / Union Parishad", "পৌরসভা / ইউনিয়ন পরিষদ");

  const toggle = (id: string) => setCheckedIds((p) => ({ ...p, [id]: !p[id] }));
  const reset = () => setCheckedIds((p) => {
    const next = { ...p };
    allItems.forEach((i) => delete next[i.id]);
    return next;
  });

  return (
    <div className="flex-1 bg-slate-50 pb-10">
      <SEOHead
        title={tr("Approval Guide — Documents & Process", "অনুমোদন গাইড — কাগজপত্র ও প্রক্রিয়া")}
        description={tr(
          "RAJUK and Municipality / Union Parishad building plan approval document checklist with a 5-step process. Tick what you have and see your file readiness.",
          "রাজউক ও পৌরসভা / ইউনিয়ন পরিষদের ভবন প্ল্যান অনুমোদনের কাগজপত্রের চেকলিস্ট ও ৫ ধাপের প্রক্রিয়া। যা যা আছে টিক দিন এবং ফাইলের প্রস্তুতি দেখুন।"
        )}
      />
      <style jsx global>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; }
        }
      `}</style>

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#071626] via-[#0B2A4A] to-[#071626] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <p className="text-[11px] font-extrabold tracking-[0.18em] uppercase text-amber-400">{tr("Building Plan Approval", "ভবন প্ল্যান অনুমোদন")}</p>
          <h1 className="text-xl sm:text-3xl font-black font-heading tracking-tight mt-1.5">
            {tr(
              "Approval Guide: documents & process, step by step",
              "অনুমোদন গাইড: কাগজপত্র ও প্রক্রিয়া, ধাপে ধাপে"
            )}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mt-2 leading-relaxed">
            {tr(
              "Check which documents your file needs for RAJUK or Municipality / Union Parishad approval — tick what you already have and see how ready your file is.",
              "রাজউক বা পৌরসভা / ইউনিয়ন পরিষদের অনুমোদনের জন্য আপনার ফাইলে কোন কোন কাগজ লাগবে দেখুন — যা যা ইতিমধ্যে আছে টিক দিন এবং ফাইল কতটা প্রস্তুত দেখুন।"
            )}
          </p>
          <div className="flex flex-wrap gap-1.5 mt-3.5 text-[11px] font-semibold">
            {[
              tr("Document checklist", "কাগজপত্রের চেকলিস্ট"),
              tr("5-step process", "৫ ধাপের প্রক্রিয়া"),
              tr("Free consultation", "ফ্রি পরামর্শ"),
            ].map((t) => (
              <span key={t} className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-slate-100">{t}</span>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-5">
        {/* 5 steps */}
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 mb-5">
          {STEPS.map((s, i) => (
            <li key={s.step} className="bg-white rounded-xl border border-slate-200 shadow-xs p-3">
              <span className="inline-flex w-6 h-6 items-center justify-center rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-700 text-xs font-black">{i + 1}</span>
              <h2 className="text-xs sm:text-[13px] font-bold text-slate-900 mt-2 leading-snug">
                {locale === "bn" ? s.titleBn : s.titleEn}
              </h2>
              <p className="text-[11px] text-slate-500 leading-relaxed mt-1">
                {locale === "bn" ? s.descBn : s.descEn}
              </p>
            </li>
          ))}
        </ol>

        <div className="grid lg:grid-cols-[1.6fr_1fr] gap-4 items-start">
          {/* Checklist */}
          <section className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 sm:p-5">
            <h2 className="text-base font-extrabold font-heading text-slate-900">
              {tr("Document Checklist", "কাগজপত্রের চেকলিস্ট")}
            </h2>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {tr(
                "Select your authority, then tick the documents you have.",
                "আপনার কর্তৃপক্ষ নির্বাচন করুন, তারপর যে কাগজগুলো আছে টিক দিন।"
              )}
            </p>

            <div className="grid grid-cols-2 gap-2 mt-3.5 no-print" role="tablist" aria-label={tr("Approval authority", "অনুমোদন কর্তৃপক্ষ")}>
              {([
                { id: "rajuk" as const, label: "RAJUK", sub: tr("Dhaka city area", "ঢাকা শহর এলাকা"), icon: Building },
                {
                  id: "municipality" as const,
                  label: tr("Municipality / Union Parishad", "পৌরসভা / ইউনিয়ন পরিষদ"),
                  sub: tr("Pourashava & union area", "পৌরসভা ও ইউনিয়ন এলাকা"),
                  icon: FileCheck,
                },
              ]).map((t) => (
                <button key={t.id} role="tab" aria-selected={authority === t.id} onClick={() => setAuthority(t.id)}
                  className={`text-left px-3 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                    authority === t.id
                      ? "bg-[#0B2A4A] border-[#0B2A4A] text-white shadow-sm"
                      : "bg-slate-50 border-slate-200 text-slate-700 hover:border-amber-400/60"
                  }`}>
                  <span className="flex items-center gap-1.5 text-xs sm:text-sm font-extrabold">
                    <t.icon className={`w-4 h-4 shrink-0 ${authority === t.id ? "text-amber-400" : "text-amber-600"}`} />
                    <span className="leading-tight">{t.label}</span>
                  </span>
                  <span className={`block text-[10px] uppercase tracking-wide mt-0.5 ${authority === t.id ? "text-slate-300" : "text-slate-400"}`}>{t.sub}</span>
                </button>
              ))}
            </div>
            <p className="hidden print:block text-xs font-bold mt-2">
              {tr("Authority", "কর্তৃপক্ষ")}: {authorityLabel}
            </p>

            <div className="space-y-5 mt-5">
              {categories.map((cat) => {
                const done = cat.items.filter((i) => checkedIds[i.id]).length;
                return (
                  <div key={cat.titleEn}>
                    <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-1.5">
                      <h3 className="text-[13px] font-extrabold text-slate-900">
                        {locale === "bn" ? cat.titleBn : cat.titleEn}
                      </h3>
                      <span className="text-[11px] font-bold text-slate-400 shrink-0">{done} / {cat.items.length}</span>
                    </div>
                    <div className="mt-2 space-y-1.5">
                      {cat.items.map((item) => {
                        const on = !!checkedIds[item.id];
                        return (
                          <label key={item.id}
                            className={`flex items-start gap-2.5 px-3 py-2.5 rounded-xl border cursor-pointer transition-colors ${
                              on ? "bg-emerald-50/80 border-emerald-300" : "bg-white border-slate-200 hover:border-amber-400/60 hover:bg-amber-50/40"
                            }`}>
                            <input type="checkbox" checked={on} onChange={() => toggle(item.id)}
                              className="peer sr-only" aria-label={locale === "bn" ? item.titleBn : item.titleEn} />
                            <span aria-hidden="true"
                              className={`mt-0.5 w-5 h-5 shrink-0 rounded-md border flex items-center justify-center transition-colors ${
                                on ? "bg-emerald-600 border-emerald-600 text-white" : "border-slate-300 text-transparent"
                              }`}>
                              <Check className="w-3.5 h-3.5" strokeWidth={3} />
                            </span>
                            <span className="flex-1 min-w-0">
                              <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                                <span className={`text-xs sm:text-[13px] font-bold ${on ? "text-emerald-900" : "text-slate-900"}`}>
                                  {locale === "bn" ? item.titleBn : item.titleEn}
                                </span>
                                {item.required && (
                                  <span className="text-[9px] px-1.5 py-px rounded bg-red-100 text-red-700 font-bold uppercase tracking-wide">{tr("Required", "আবশ্যক")}</span>
                                )}
                              </span>
                              <span className="block text-[11px] text-slate-500 leading-relaxed mt-0.5">
                                {locale === "bn" ? item.descBn : item.descEn}
                              </span>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Readiness + disclaimer + CTA */}
          <div className="space-y-3 lg:sticky lg:top-28">
            <section className="bg-[#0B2A4A] text-white rounded-2xl shadow-sm p-4 sm:p-5">
              <h2 className="text-sm font-extrabold font-heading flex items-center gap-2">
                <ShieldCheck className="w-4.5 h-4.5 text-amber-400" /> {tr("File Readiness", "ফাইলের প্রস্তুতি")}
              </h2>
              <p className="text-[11px] text-slate-300 mt-1">
                {checked} {tr("of", "/")} {total} {tr("documents ready", "টি কাগজ প্রস্তুত")} · {authorityLabel}
              </p>
              <div className="flex items-end gap-2 mt-3">
                <span className="text-4xl font-black font-heading leading-none text-amber-400">{pct}%</span>
                <span className="text-[11px] text-slate-300 pb-0.5">
                  {pct === 100
                    ? tr(
                        "File preparation complete — the approval decision still rests with the authority.",
                        "ফাইল প্রস্তুতি সম্পূর্ণ — অনুমোদনের সিদ্ধান্ত তবুও কর্তৃপক্ষের হাতে।"
                      )
                    : pct >= 50
                    ? tr(
                        "Good progress — collect the remaining documents.",
                        "ভালো অগ্রগতি — বাকি কাগজগুলো সংগ্রহ করুন।"
                      )
                    : tr(
                        "Tick the documents you already have to see your readiness.",
                        "যে কাগজগুলো ইতিমধ্যে আছে টিক দিয়ে আপনার প্রস্তুতি দেখুন।"
                      )}
                </span>
              </div>
              <div className="w-full bg-white/10 h-2.5 rounded-full overflow-hidden mt-3" role="progressbar"
                aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={tr("File readiness", "ফাইলের প্রস্তুতি")}>
                <div className={`h-full rounded-full transition-all duration-500 ${pct === 100 ? "bg-emerald-400" : "bg-amber-400"}`}
                  style={{ width: `${pct}%` }} />
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4 no-print">
                <button onClick={() => window.print()}
                  className="py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors cursor-pointer">
                  <Printer className="w-3.5 h-3.5" /> {tr("Print Checklist", "চেকলিস্ট প্রিন্ট করুন")}
                </button>
                <button onClick={reset} disabled={checked === 0}
                  className="py-2.5 rounded-xl bg-white/10 hover:bg-white/15 disabled:opacity-40 border border-white/15 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer">
                  <RotateCcw className="w-3.5 h-3.5" /> {tr("Reset", "রিসেট")}
                </button>
              </div>
            </section>

            <section className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
              <h2 className="text-[13px] font-extrabold text-amber-900 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />{" "}
                {tr("Approval decision rests with the authority", "অনুমোদনের সিদ্ধান্ত কর্তৃপক্ষের হাতে")}
              </h2>
              <p className="text-[11px] text-amber-800/90 leading-relaxed mt-1.5">
                {tr(
                  "HF Engineering prepares your drawings and file. The final approval decision is made by the concerned authority and is not guaranteed. A 100% checklist means your file preparation is complete — not that approval is guaranteed.",
                  "এইচএফ ইঞ্জিনিয়ারিং আপনার ড্রয়িং ও ফাইল প্রস্তুত করে। অনুমোদনের চূড়ান্ত সিদ্ধান্ত সংশ্লিষ্ট কর্তৃপক্ষ নেয় এবং তা নিশ্চিত নয়। ১০০% চেকলিস্ট মানে আপনার ফাইল প্রস্তুতি সম্পূর্ণ — অনুমোদন নিশ্চিত নয়।"
                )}
              </p>
            </section>

            <section className="bg-white border border-slate-200 rounded-2xl shadow-xs p-4 no-print">
              <h2 className="text-sm font-extrabold font-heading text-slate-900">
                {tr("Not sure where to start?", "কোথা থেকে শুরু করবেন বুঝতে পারছেন না?")}
              </h2>
              <p className="text-[11px] text-slate-500 leading-relaxed mt-1">
                {tr(
                  "Send your plot details for a free consultation. We will tell you which authority applies and which documents you still need.",
                  "ফ্রি পরামর্শের জন্য আপনার প্লটের বিবরণ পাঠান। কোন কর্তৃপক্ষ প্রযোজ্য এবং আর কোন কাগজ লাগবে তা জানিয়ে দেওয়া হবে।"
                )}
              </p>
              <a href={`https://wa.me/8801778506500?text=${encodeURIComponent(
                  tr(
                    "Assalamu alaikum, I want a free consultation about building plan approval.",
                    "আসসালামু আলাইকুম, ভবন প্ল্যান অনুমোদন সম্পর্কে ফ্রি পরামর্শ চাই।"
                  )
                )}`}
                target="_blank" rel="noopener noreferrer"
                className="mt-3 w-full py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-extrabold flex items-center justify-center gap-2 transition-colors">
                <WhatsAppIcon className="w-4 h-4" /> WhatsApp: 01778-506500
              </a>
              <a href="tel:+8801631186218"
                className="mt-2 w-full py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold flex items-center justify-center gap-2 transition-colors">
                <Phone className="w-3.5 h-3.5 text-amber-600" /> {tr("Call", "কল করুন")}: 01631-186218
              </a>
              <p className="text-[10px] text-slate-400 text-center mt-2">
                {tr("Free consultation — no obligation", "ফ্রি পরামর্শ — কোনো বাধ্যবাধকতা নেই")}
              </p>
            </section>
          </div>
        </div>
      </div>
      <InternalLinkSection title="Related services & calculators" titleBn="সম্পর্কিত সেবা ও ক্যালকুলেটর" links={FAQ_LINKS} />
    </div>
  );
}
