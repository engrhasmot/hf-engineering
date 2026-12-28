"use client";

import { useEffect, useState } from "react";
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
} from "lucide-react";
import SEOHead from "@/components/shared/SEOHead";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG, bengaliNumber } from "@/lib/constants";
import { useSiteStats } from "@/lib/use-site-stats";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";

interface TeamMember {
  _id: string;
  name: string;
  designation: string;
  credential?: string;
  bio: string;
  image?: { url: string; publicId: string };
  email?: string;
  phone?: string;
  whatsapp?: string;
  expertise: string[];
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
    credential: "Diploma Engineer (Civil)",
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
    credential: "B.Sc. in Civil Engineering",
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
    desc: "আধুনিক ফ্লোর প্ল্যান, স্পেস অপটিমাইজেশন এবং বাস্তবসম্মত 3D এক্সটেরিয়র ও ইন্টেরিয়র রেন্ডারিং।",
  },
  {
    icon: Compass,
    titleBn: "স্ট্রাকচারাল এনালাইসিস ও BNBC উইং",
    titleEn: "Structural Engineering & BNBC 2020",
    desc: "ETABS ও SAFE সফটওয়্যারের মাধ্যমে ভূমিকম্প ও ঝড় সহনশীল কলাম, বিম ও ফাউন্ডেশনের নির্ভুল লোড ক্যালকুলেশন।",
  },
  {
    icon: FileCheck2,
    titleBn: "পৌরসভা ও সরকারি অনুমোদন সেল",
    titleEn: "Plan Submission Support",
    desc: "পৌরসভা ও ইউনিয়ন পরিষদের বিল্ডিং বাই-ল মেনে সকল ড্রয়িং ও কাগজপত্র চূড়ান্তকরণ।",
  },
  {
    icon: HardHat,
    titleBn: "সাইট কোয়ালিটি ও কাস্টিং ইন্সপেকশন",
    titleEn: "Site Quality & Supervision",
    desc: "ঢালাইয়ের সময় রড বাইন্ডিং, ল্যাপিং, সাটারিং ও কংক্রিট রেশিও পরীক্ষা করে সরাসরি সাইটে তদারকি।",
  },
];

const TECHNICAL_STACK = [
  { name: "AutoCAD 2024", category: "2D/3D Drafting" },
  { name: "Autodesk Revit", category: "BIM & 3D Modeling" },
  { name: "ETABS", category: "Structural Analysis" },
  { name: "SAFE", category: "Foundation Design" },
  { name: "ArcGIS Pro", category: "Geospatial Survey" },
  { name: "Lumion / 3ds Max", category: "Photorealistic Render" },
  { name: "MS Excel BOQ", category: "Precision Costing" },
  { name: "BNBC 2020 Code", category: "National Standards" },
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

export default function TeamPage() {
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
              credential: def?.credential || "",
              bio: m.bio || def?.bio || "",
              expertise: m.expertise?.length > 0 ? m.expertise : def?.expertise || [],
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
        title="Our Team"
        description="Meet the people behind HF Design & Engineering Solutions — building design planned with 10+ years of practical work experience."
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
            <Users className="h-4 w-4" /> {members.length} Real Members
          </span>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight md:text-5xl">
            Meet Our <span className="text-accent">Team</span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-primary-foreground/85">
            Building design, planned with experience — 10+ years of practical work in 2D plans,
            3D views, structural design, BOQ and construction guidance.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-primary-foreground/85">
            <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
              <Award className="h-4 w-4 text-accent" /> 10+ Years Work Experience
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
              <ShieldCheck className="h-4 w-4 text-accent" /> BNBC 2020 Standards
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
              <Building2 className="h-4 w-4 text-accent" />
              {liveStats ? bengaliNumber(liveStats.legalApprovals) : "—"} Approved Plans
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
                    Member {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-0.5 font-heading text-xl font-bold leading-snug text-foreground">
                    {member.name}
                  </h2>
                  <p className="text-sm font-semibold text-accent">{member.designation}</p>
                  {member.credential && !member.credential.toLowerCase().includes("diploma") && (
                    <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                      {member.credential}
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
                        title="Call"
                        aria-label={`Call ${member.name}`}
                      >
                        <Phone className="h-4 w-4" />
                      </a>
                    )}
                    <a
                      href={`https://wa.me/${whatsappForMember(member)}?text=${encodeURIComponent(
                        `আসসালামু আলাইকুম, আমি ${member.name} এর সাথে ড্রয়িং ও প্রজেক্ট নিয়ে কথা বলতে চাই।`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg bg-emerald-500/10 p-2 text-emerald-600 transition-all hover:bg-emerald-600 hover:text-white"
                      title="WhatsApp"
                      aria-label={`WhatsApp ${member.name}`}
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                  {member.bio}
                </p>
                {member.expertise && member.expertise.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {member.expertise.slice(0, 6).map((skill) => (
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
                    Direct consultation available
                  </span>
                  <Link href="/book-appointment">
                    <Button size="sm" className="gap-1.5 rounded-xl text-xs font-bold">
                      <Calendar className="h-3.5 w-3.5" /> Book
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        {loading && (
          <p className="mt-4 text-center text-xs text-muted-foreground">Loading team…</p>
        )}
      </section>

      {/* Work areas */}
      <section className="border-t border-border bg-muted/30 py-10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-center font-heading text-2xl font-bold">What we do</h2>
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
                  <h3 className="font-heading text-sm font-bold text-foreground">{dept.titleBn}</h3>
                  <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-accent">
                    {dept.titleEn}
                  </p>
                  <p className="text-xs leading-relaxed text-muted-foreground">{dept.desc}</p>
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
                <span className="ml-1.5 font-normal text-muted-foreground">{tech.category}</span>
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
            Free consultation — talk to us
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-primary-foreground/85">
            Send your land details or draft drawing on WhatsApp, or call directly:
            01778-506500 · 01631-186218
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/book-appointment">
              <Button size="lg" className="h-12 rounded-xl bg-accent px-7 font-bold text-primary shadow-lg hover:bg-accent/90">
                <Calendar className="mr-2 h-5 w-5" /> Book Free Consultation
              </Button>
            </Link>
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
                "আসসালামু আলাইকুম HF Engineering, আমি ড্রয়িং নিয়ে আলোচনা করতে চাই।"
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
    </div>
  );
}
