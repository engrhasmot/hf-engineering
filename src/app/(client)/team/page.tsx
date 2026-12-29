"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Users,
  Compass,
  Award,
  ShieldCheck,
  Building2,
  HardHat,
  CheckCircle2,
  Calendar,
  MessageCircle,
  FileCheck2,
  ChevronDown,
} from "lucide-react";
import SEOHead from "@/components/shared/SEOHead";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG, bengaliNumber } from "@/lib/constants";
import { useSiteStats } from "@/lib/use-site-stats";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";
import InternalLinkSection from "@/components/seo/InternalLinks";
import { ABOUT_LINKS } from "@/lib/internal-links";

interface TeamMember {
  _id: string;
  name: string;
  designation: string;
  designationBn?: string;
  credential?: string;
  credentialBn?: string;
  bio: string;
  bioBn?: string;
  image?: { url: string; publicId: string };
  email?: string;
  phone?: string;
  whatsapp?: string;
  expertise: string[];
  expertiseBn?: string[];
  socialLinks: { platform: string; url: string }[];
  order: number;
  isActive: boolean;
}

// Fallback verified team data if database is still updating
const DEFAULT_MEMBERS: TeamMember[] = [
  {
    _id: "hasmot-ali",
    name: "Engr. Md. Hasmot Ali",
    designation: "Founder",
    designationBn: "প্রতিষ্ঠাতা",
    credential: "Diploma Engineer (Civil)",
    credentialBn: "ডিপ্লোমা ইঞ্জিনিয়ার (সিভিল)",
    bioBn: "স্থাপত্য ধারণাকে নিরাপদ, কাঠামোগত বাস্তবতায় রূপ দিতে নিবেদিত সিভিল ইঞ্জিনিয়ার। সাভার ও বৃহত্তর ঢাকায় ১০ বছরের বেশি পেশাদার অভিজ্ঞতা। কম্পিউটেশনাল স্ট্রাকচারাল অ্যানালাইসিস, BNBC 2020 অনুযায়ী ভূমিকম্প ও বাতাসের লোড ডিটেইলিং, AutoCAD (2D/3D) এবং Autodesk Revit মডেলিংয়ে দক্ষ। ফাউন্ডেশন ও ছাদ ঢালাইয়ের মান নিয়ন্ত্রণে উন্নত ইঞ্জিনিয়ারিং ডিজাইনের সঙ্গে সরাসরি সাইট ব্যবস্থাপনা যুক্ত করেন।",
    bio: "Passionate Civil Engineer dedicated to turning architectural concepts into safe, structural realities. Over 10 years of professional practice across Savar and greater Dhaka. Highly proficient in computational structural analysis, BNBC 2020 seismic & wind load detailing, AutoCAD (2D/3D), and Autodesk Revit modeling. Combines advanced engineering design with hands-on site management for foundation and roof casting quality control.",
    image: {
      url: "https://res.cloudinary.com/fcpqnule/image/upload/v1789671142/triple-h/uploads/nuno0wr0ihmfw2oxs3k3.png",
      publicId: "triple-h/uploads/nuno0wr0ihmfw2oxs3k3",
    },
    phone: "01778-506500",
    whatsapp: "8801778506500",
    expertise: [
      "Structural Engineering",
      "BNBC 2020 Standard",
      "AutoCAD 2D/3D",
      "Revit Architecture & Structure",
      "BOQ & Cost Estimation",
      "Site Quality Supervision",
    ],
    expertiseBn: [
      "স্ট্রাকচারাল ইঞ্জিনিয়ারিং",
      "BNBC 2020 মান",
      "AutoCAD 2D/3D",
      "Revit আর্কিটেকচার ও স্ট্রাকচার",
      "BOQ ও খরচের হিসাব",
      "সাইটের মান তদারকি",
    ],
    socialLinks: [
      {
        platform: "facebook",
        url: "https://www.facebook.com/profile.php?id=61592186641331",
      },
    ],
    order: 1,
    isActive: true,
  },
  {
    _id: "asraful-islam",
    name: "Engr. Md. Asraful Islam",
    designation: "Civil Engineer & GIS",
    designationBn: "সিভিল ইঞ্জিনিয়ার ও জিআইএস",
    credential: "B.Sc. in Civil Engineering",
    credentialBn: "সিভিল ইঞ্জিনিয়ারিংয়ে বি.এসসি.",
    bioBn: "সিভিল ইঞ্জিনিয়ারিংয়ে বি.এসসি., ভূ-স্থানিক বিশ্লেষণ, টপোগ্রাফিক ম্যাপিং, ডিজিটাল ভূমি জরিপ ও পৌরসভার সিভিল ইঞ্জিনিয়ারিং প্রকল্পে মাঠপর্যায়ের অভিজ্ঞতাসহ। জটিল স্থানিক তথ্যকে নির্ভুল, নির্মাণযোগ্য সীমানা ড্রয়িং ও স্ট্রাকচারাল গ্রেডিং লেআউটে রূপ দিতে দক্ষ।",
    bio: "B.Sc. in Civil Engineering with field experience in geospatial analysis, topographical mapping, digital land surveying, and municipal civil engineering projects. Skilled in transforming complex spatial data into accurate, constructible boundary drawings and structural grading layouts.",
    image: {
      url: "https://res.cloudinary.com/fcpqnule/image/upload/v1789671844/triple-h/uploads/gkfrh2ifjhpl4mudyzmb.png",
      publicId: "triple-h/uploads/gkfrh2ifjhpl4mudyzmb",
    },
    // Personal Gmail intentionally not published; contact via phone/WhatsApp.
    phone: "01745-125848",
    whatsapp: "8801745125848",
    expertise: [
      "ArcGIS & Spatial Mapping",
      "Digital Land Survey",
      "AutoCAD Civil",
      "Site Grading & Drainage",
      "Structural Layout Detailing",
    ],
    expertiseBn: [
      "ArcGIS ও স্থানিক ম্যাপিং",
      "ডিজিটাল ভূমি জরিপ",
      "AutoCAD সিভিল",
      "সাইট গ্রেডিং ও ড্রেনেজ",
      "স্ট্রাকচারাল লেআউট ডিটেইলিং",
    ],
    socialLinks: [],
    order: 2,
    isActive: true,
  },
];

const DEPARTMENTS = [
  {
    icon: Building2,
    titleBn: "আর্কিটেকচারাল ও 3D ডিজাইন ইউনিট",
    titleEn: "Architectural & 3D Modeling",
    descEn: "Modern floor plans, space optimisation and realistic 3D exterior and interior rendering.",
    descBn: "আধুনিক ফ্লোর প্ল্যান, স্পেস অপটিমাইজেশন এবং বাস্তবসম্মত 3D এক্সটেরিয়র ও ইন্টেরিয়র রেন্ডারিং।",
  },
  {
    icon: Compass,
    titleBn: "স্ট্রাকচারাল এনালাইসিস ও BNBC উইং",
    titleEn: "Structural Engineering & BNBC 2020",
    descEn: "Accurate load calculation for earthquake- and storm-resistant columns, beams and foundations using ETABS and SAFE software.",
    descBn: "ETABS ও SAFE সফটওয়্যারের মাধ্যমে ভূমিকম্প ও ঝড় সহনশীল কলাম, বিম ও ফাউন্ডেশনের নির্ভুল লোড ক্যালকুলেশন।",
  },
  {
    icon: FileCheck2,
    titleBn: "পৌরসভা ও সরকারি অনুমোদন সেল",
    titleEn: "Plan Submission Support",
    descEn: "Finalising all drawings and papers in line with municipality and union parishad building by-laws.",
    descBn: "পৌরসভা ও ইউনিয়ন পরিষদের বিল্ডিং বাই-ল মেনে সকল ড্রয়িং ও কাগজপত্র চূড়ান্তকরণ।",
  },
  {
    icon: HardHat,
    titleBn: "সাইট কোয়ালিটি ও কাস্টিং ইন্সপেকশন",
    titleEn: "Site Quality & Supervision",
    descEn: "On-site supervision during casting, checking rebar binding, lapping, shuttering and concrete ratio.",
    descBn: "ঢালাইয়ের সময় রড বাইন্ডিং, ল্যাপিং, সাটারিং ও কংক্রিট রেশিও পরীক্ষা করে সরাসরি সাইটে তদারকি।",
  },
];

const TECHNICAL_STACK = [
  { name: "AutoCAD 2024", categoryEn: "2D/3D Drafting", categoryBn: "2D/3D ড্রাফটিং" },
  { name: "Autodesk Revit", categoryEn: "BIM & 3D Modeling", categoryBn: "BIM ও 3D মডেলিং" },
  { name: "ETABS", categoryEn: "Structural Analysis", categoryBn: "স্ট্রাকচারাল অ্যানালাইসিস" },
  { name: "SAFE", categoryEn: "Foundation Design", categoryBn: "ফাউন্ডেশন ডিজাইন" },
  { name: "ArcGIS Pro", categoryEn: "Geospatial Survey", categoryBn: "ভূ-স্থানিক জরিপ" },
  { name: "Lumion / 3ds Max", categoryEn: "Photorealistic Render", categoryBn: "বাস্তবসম্মত রেন্ডার" },
  { name: "MS Excel BOQ", categoryEn: "Precision Costing", categoryBn: "নির্ভুল খরচের হিসাব" },
  { name: "BNBC 2020 Code", categoryEn: "National Standards", categoryBn: "জাতীয় মান" },
];

// Each member's WhatsApp must be their OWN number — never the site/Hasmot
// number for another member. Asraful: +8801745125848 (user-confirmed).
function whatsappForMember(member: TeamMember): string {
  if (member.whatsapp) return member.whatsapp.replace(/[^0-9]/g, "");
  if (member.name.toLowerCase().includes("asraful")) return "8801745125848";
  const digits = (member.phone || "").replace(/[^0-9]/g, "");
  if (digits.startsWith("880")) return digits;
  if (digits.startsWith("0")) return `88${digits}`;
  return SITE_CONFIG.whatsapp;
}

function MemberBio({ bio, name }: { bio: string; name: string }) {
  const { tr } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const [hasOverflow, setHasOverflow] = useState(false);
  const textRef = useRef<HTMLParagraphElement>(null);
  const bioId = useId();

  const measure = useCallback(() => {
    const el = textRef.current;
    if (!el) return;
    if (!expanded) {
      setHasOverflow(el.scrollHeight > el.clientHeight + 1);
      return;
    }
    // Expanded: measure a clamped clone at the same width so a resize
    // (PC <-> phone) still decides button visibility correctly.
    const clone = el.cloneNode(true) as HTMLParagraphElement;
    clone.className = "line-clamp-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground";
    clone.style.position = "absolute";
    clone.style.visibility = "hidden";
    clone.style.pointerEvents = "none";
    clone.style.width = `${el.clientWidth}px`;
    el.parentElement?.appendChild(clone);
    setHasOverflow(clone.scrollHeight > clone.clientHeight + 1);
    clone.remove();
  }, [expanded]);

  useLayoutEffect(() => {
    measure();
  }, [measure, bio]);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => measure());
    if (el.parentElement) observer.observe(el.parentElement);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  return (
    <div className="relative">
      <p
        ref={textRef}
        id={bioId}
        className={
          expanded
            ? "whitespace-pre-line text-sm leading-relaxed text-muted-foreground"
            : "line-clamp-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground"
        }
      >
        {bio}
      </p>
      {(hasOverflow || expanded) && (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          aria-controls={bioId}
          aria-label={expanded ? tr(`Show less about ${name}`, `${name} সম্পর্কে কম দেখুন`) : tr(`Read more about ${name}`, `${name} সম্পর্কে আরও পড়ুন`)}
          className="mt-1 inline-flex min-h-10 items-center gap-1 pr-3 text-sm font-semibold text-accent transition-colors hover:text-accent/80 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 rounded-md"
        >
          {expanded ? tr("Show less", "কম দেখুন") : tr("Read more", "আরও পড়ুন")}
          <ChevronDown
            className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>
      )}
    </div>
  );
}

export default function TeamPage() {
  const { locale, tr } = useLanguage();
  const [members, setMembers] = useState<TeamMember[]>(DEFAULT_MEMBERS);
  const [loading, setLoading] = useState(true);
  const liveStats = useSiteStats();

  useEffect(() => {
    fetch("/api/team")
      .then((res) => res.json())
      .then((json) => {
        if (json && json.data && Array.isArray(json.data) && json.data.length > 0) {
          // Merge API data with default fallback details per member
          const mapped = json.data.map((m: any) => {
            const nameLower = m.name.toLowerCase();
            const def = DEFAULT_MEMBERS.find((d) =>
              d.name.toLowerCase().split(" ").some((word) => word.length > 3 && nameLower.includes(word))
            );
            return {
              ...m,
              designation: (m.designation || def?.designation || "").replace(/\s*&\s*Lead Structural\s+Consultant/i, ""),
              designationBn: m.designation ? undefined : def?.designationBn,
              credential: def?.credential || "",
              credentialBn: def?.credentialBn,
              bio: m.bio || def?.bio || "",
              bioBn: m.bio ? undefined : def?.bioBn,
              expertise: m.expertise?.length > 0 ? m.expertise : def?.expertise || [],
              expertiseBn: m.expertise?.length > 0 ? undefined : def?.expertiseBn,
              phone: m.phone || def?.phone || "",
              whatsapp: m.whatsapp || def?.whatsapp || "",
              // Do not publish personal Gmail addresses from the DB either.
              email:
                m.email &&
                !m.email.toLowerCase().endsWith("@gmail.com") &&
                !m.email.toLowerCase().endsWith("@hfengineeringbd" + ".com")
                  ? m.email
                  : def?.email || "",
              socialLinks: m.socialLinks?.length > 0 ? m.socialLinks : def?.socialLinks || [],
            };
          });
          setMembers(mapped);
        }
      })
      .catch(() => {
        // Fallback to DEFAULT_MEMBERS smoothly
      })
      .finally(() => setLoading(false));
  }, []);


  return (
    <div className="w-full bg-background">
      <SEOHead
        title={tr("Our Team", "আমাদের টিম")}
        description={tr(
          "Meet the people behind HF Design & Engineering Solutions — building design planned with 10+ years of practical work experience.",
          "এইচএফ ডিজাইন অ্যান্ড ইঞ্জিনিয়ারিং সলিউশনস-এর পেছনের মানুষদের সঙ্গে পরিচিত হোন — ১০+ বছরের বাস্তব কাজের অভিজ্ঞতায় পরিকল্পিত বিল্ডিং ডিজাইন।"
        )}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-primary px-4 pb-10 pt-28 text-center text-primary-foreground">
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative z-10 mx-auto max-w-3xl">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/20 px-4 py-1.5 text-xs font-semibold text-accent">
            <Users className="h-4 w-4" /> {tr("Our Team", "আমাদের টিম")}
          </span>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight md:text-5xl">
            {tr("Meet Our ", "আমাদের ")}<span className="text-accent">{tr("Team", "টিম")}</span>{tr("", "-এর সঙ্গে পরিচিত হোন")}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-primary-foreground/85">
            {tr(
              "Building design, planned with experience — 10+ years of practical work in 2D plans, 3D views, structural design, BOQ and construction guidance.",
              "অভিজ্ঞতায় পরিকল্পিত বিল্ডিং ডিজাইন — 2D প্ল্যান, 3D ভিউ, স্ট্রাকচারাল ডিজাইন, BOQ ও নির্মাণ নির্দেশনায় ১০+ বছরের বাস্তব কাজ।"
            )}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-primary-foreground/85">
            <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
              <Award className="h-4 w-4 text-accent" /> {tr("10+ Years Work Experience", "১০+ বছরের কাজের অভিজ্ঞতা")}
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
              <ShieldCheck className="h-4 w-4 text-accent" /> {tr("BNBC 2020 Standards", "BNBC 2020 মান")}
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
              <Building2 className="h-4 w-4 text-accent" />
              {liveStats
                ? locale === "bn"
                  ? bengaliNumber(liveStats.legalApprovals)
                  : liveStats.legalApprovals
                : "—"}{" "}
              {tr("Approved Plans", "অনুমোদিত প্ল্যান")}
            </span>
          </div>
        </div>
      </section>

      {/* Members */}
      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {members.map((member, idx) => (
            <motion.article
              key={member._id || idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all hover:border-accent/40 hover:shadow-lg"
            >
              <div className="flex gap-4 p-5 pb-0">
                <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-accent/50 bg-primary sm:h-32 sm:w-28">
                  {member.image?.url ? (
                    <Image
                      src={member.image.url}
                      alt={member.name}
                      fill
                      sizes="112px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-accent">
                      <Compass className="h-9 w-9" />
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-accent">
                    {tr(`Member ${String(idx + 1).padStart(2, "0")}`, `সদস্য ${bengaliNumber(idx + 1).padStart(2, "০")}`)}
                  </span>
                  <h2 className="mt-0.5 font-heading text-xl font-bold leading-snug text-foreground">
                    {member.name}
                  </h2>
                  <p className="text-sm font-semibold text-accent">{locale === "bn" && member.designationBn ? member.designationBn : member.designation}</p>
                  {member.credential && !member.credential.toLowerCase().includes("diploma") && (
                    <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                      {locale === "bn" && member.credentialBn ? member.credentialBn : member.credential}
                    </p>
                  )}
                  {member.phone && (
                    <p className="mt-1.5 text-xs font-medium text-muted-foreground">
                      <a href={`tel:${member.phone.replace(/[^0-9+]/g, "")}`} className="hover:text-accent">
                        {member.phone}
                      </a>
                    </p>
                  )}
                  <div className="mt-3 flex gap-2">
                    {member.phone && (
                      <a
                        href={`tel:${member.phone.replace(/[^0-9+]/g, "")}`}
                        className="rounded-lg bg-muted p-2 text-foreground transition-all hover:bg-primary hover:text-primary-foreground"
                        title={tr("Call", "কল করুন")}
                        aria-label={tr(`Call ${member.name}`, `${member.name}-কে কল করুন`)}
                      >
                        <Phone className="h-4 w-4" />
                      </a>
                    )}
                    <a
                      href={`https://wa.me/${whatsappForMember(member)}?text=${encodeURIComponent(
                        tr(
                          `Hello, I would like to talk to ${member.name} about a drawing and project.`,
                          `আসসালামু আলাইকুম, আমি ${member.name} এর সাথে ড্রয়িং ও প্রজেক্ট নিয়ে কথা বলতে চাই।`
                        )
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg bg-emerald-500/10 p-2 text-emerald-600 transition-all hover:bg-emerald-600 hover:text-white"
                      title="WhatsApp"
                      aria-label={tr(`WhatsApp ${member.name}`, `${member.name}-কে WhatsApp করুন`)}
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                <MemberBio
                  bio={locale === "bn" && member.bioBn ? member.bioBn : member.bio}
                  name={member.name}
                />
                {member.expertise && member.expertise.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {(locale === "bn" && member.expertiseBn ? member.expertiseBn : member.expertise).slice(0, 6).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-border/60 bg-muted px-2.5 py-1 text-xs font-medium text-foreground/80"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    {tr("Direct consultation available", "সরাসরি পরামর্শ পাওয়া যাবে")}
                  </span>
                  <Link href="/book-appointment">
                    <Button size="sm" className="gap-1.5 rounded-xl text-xs font-bold">
                      <Calendar className="h-3.5 w-3.5" /> {tr("Book", "বুক করুন")}
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        {loading && (
          <p className="mt-4 text-center text-xs text-muted-foreground">{tr("Loading team…", "টিম লোড হচ্ছে…")}</p>
        )}
      </section>

      {/* Work areas */}
      <section className="border-t border-border bg-muted/30 py-10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-center font-heading text-2xl font-bold">{tr("What we do", "আমরা যা করি")}</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DEPARTMENTS.map((dept) => {
              const Icon = dept.icon;
              return (
                <div
                  key={dept.titleEn}
                  className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:border-accent/40"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-1.5 font-heading text-sm font-bold text-foreground">{tr(dept.titleEn, dept.titleBn)}</h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">{tr(dept.descEn, dept.descBn)}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {TECHNICAL_STACK.map((tech) => (
              <span
                key={tech.name}
                className="rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground"
              >
                {tech.name}
                <span className="ml-1.5 font-normal text-muted-foreground">{tr(tech.categoryEn, tech.categoryBn)}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-primary py-10 text-primary-foreground">
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-heading text-2xl font-extrabold md:text-3xl">
            {tr("Free consultation — talk to us", "ফ্রি পরামর্শ — আমাদের সঙ্গে কথা বলুন")}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-primary-foreground/85">
            {tr(
              "Send your land details or draft drawing on WhatsApp, or call directly: 01778-506500 · 01631-186218",
              "WhatsApp-এ জমির তথ্য বা খসড়া ড্রয়িং পাঠান, অথবা সরাসরি কল করুন: 01778-506500 · 01631-186218"
            )}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/book-appointment">
              <Button size="lg" className="h-12 rounded-xl bg-accent px-7 font-bold text-primary shadow-lg hover:bg-accent/90">
                <Calendar className="mr-2 h-5 w-5" /> {tr("Book Free Consultation", "ফ্রি পরামর্শ বুক করুন")}
              </Button>
            </Link>
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
                tr(
                  "Hello HF Engineering, I would like to discuss a drawing.",
                  "আসসালামু আলাইকুম HF Engineering, আমি ড্রয়িং নিয়ে আলোচনা করতে চাই।"
                )
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                variant="outline"
                className="h-12 rounded-xl border-white/25 bg-white/10 px-7 font-bold text-white hover:bg-white/20"
              >
                <WhatsAppIcon className="mr-2 h-5 w-5" /> WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </section>
      <InternalLinkSection title="Explore HF services & projects" titleBn="HF-এর সেবা ও প্রজেক্ট দেখুন" links={ABOUT_LINKS} />
    </div>
  );
}
