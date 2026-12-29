"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Users,
  Building2,
  Compass,
  FileCheck2,
  HardHat,
  Phone,
  MessageCircle,
  ArrowRight,
  Layers,
  Calendar,
  Contact2,
  ClipboardList,
  PencilRuler,
  Calculator,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_STATS } from "@/lib/constants";
import { formatStat, useSiteStats } from "@/lib/use-site-stats";
import { useLanguage } from "@/context/LanguageContext";

const FOUNDER_PHOTO =
  "https://res.cloudinary.com/fcpqnule/image/upload/v1789671142/triple-h/uploads/nuno0wr0ihmfw2oxs3k3.png";

const blueprint = {
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.14) 1px, transparent 1px)",
  backgroundSize: "36px 36px",
} as const;

export function AboutHero() {
  const { tr } = useLanguage();
  const liveStats = useSiteStats();
  const stats = [
    { value: `${SITE_STATS.yearsExperience}+`, label: tr("Years Work Experience", "বছরের কাজের অভিজ্ঞতা") },
    { value: formatStat(liveStats?.projects), label: tr("Projects", "প্রজেক্ট") },
    { value: formatStat(liveStats?.legalApprovals), label: tr("Approved Plans", "অনুমোদিত প্ল্যান") },
    { value: formatStat(liveStats?.clients), label: tr("Clients", "ক্লায়েন্ট") },
  ];
  return (
    <section className="relative overflow-hidden bg-primary px-4 pb-12 pt-28 text-center">
      <div className="pointer-events-none absolute inset-0 opacity-10" style={blueprint} />
      <div className="relative z-10 mx-auto max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-heading text-3xl font-extrabold leading-tight text-primary-foreground md:text-5xl"
        >
          {tr("Building design,", "বিল্ডিং ডিজাইন,")} <span className="text-accent">{tr("planned with experience", "অভিজ্ঞতা দিয়ে পরিকল্পিত")}</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/85 md:text-lg"
        >
          {tr("10+ years of practical work experience in residential building design — 2D plans, 3D views, structural design, BOQ and construction guidance, prepared with care for safety, space and budget.", "আবাসিক ভবন ডিজাইনে 10+ বছরের বাস্তব কাজের অভিজ্ঞতা — 2D প্ল্যান, 3D ভিউ, স্ট্রাকচারাল ডিজাইন, BOQ ও নির্মাণ নির্দেশনা, নিরাপত্তা, জায়গা ও বাজেটের যত্নে তৈরি।")}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-3 md:grid-cols-4"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm"
            >
              <p className="font-heading text-2xl font-extrabold text-accent">{stat.value}</p>
              <p className="mt-0.5 text-xs font-bold text-primary-foreground">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function AboutStory() {
  const { tr } = useLanguage();
  const values = [
    { mark: "H", title: tr("Honesty", "সততা"), desc: tr("Transparent BOQ, no hidden charges.", "স্বচ্ছ BOQ, কোনো গোপন চার্জ নেই।") },
    { mark: "F", title: tr("Fortitude", "দৃঢ়তা"), desc: tr("Durable, earthquake-resilient structures.", "টেকসই, ভূমিকম্প-সহনশীল কাঠামো।") },
    { mark: "S", title: tr("Solutions", "সমাধান"), desc: tr("Support from 2D design to plan submission.", "2D ডিজাইন থেকে প্ল্যান জমা পর্যন্ত সহায়তা।") },
  ];
  return (
    <section className="bg-background py-12">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-2xl border border-border bg-primary shadow-lg"
        >
          <div aria-hidden="true" className="relative h-56 md:h-64" style={blueprint}>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center text-primary-foreground">
              <Building2 className="h-14 w-14 text-accent" />
              <p className="font-heading text-xl font-bold">{tr("Design · Drawing · Supervision", "ডিজাইন · ড্রয়িং · তত্ত্বাবধান")}</p>
              <p className="flex items-center gap-2 text-xs font-semibold text-primary-foreground/80">
                <ShieldCheck className="h-4 w-4 text-accent" />
                {tr("BNBC & authority requirements", "BNBC ও কর্তৃপক্ষের শর্তাবলি")}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <div>
            <span className="mb-1 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent">
              <span className="h-px w-8 bg-accent" /> {tr("Who We Are", "আমরা কারা")}
            </span>
            <h2 className="font-heading text-2xl font-bold text-foreground md:text-3xl">
              {tr("Practical design, uncompromising standards", "বাস্তবসম্মত ডিজাইন, আপসহীন মান")}
            </h2>
          </div>
          <p className="leading-relaxed text-muted-foreground">
            <strong>HF Design &amp; Engineering Solutions</strong>{" "}
            {tr("provides architectural drafting, structural drawings and plan submission support for property owners in Dhaka and other areas by agreement — following the", "ঢাকা ও সম্মতিতে অন্যান্য এলাকার সম্পত্তির মালিকদের জন্য আর্কিটেকচারাল ড্রাফটিং, স্ট্রাকচারাল ড্রয়িং ও প্ল্যান জমা দেওয়ার সহায়তা দেয় — নিরাপদ, টেকসই ভবনের জন্য অনুসরণ করে")}{" "}
            <strong>{tr("Bangladesh National Building Code (BNBC)", "বাংলাদেশ জাতীয় ভবন কোড (BNBC)")}</strong>
            {tr(" for safe, durable buildings.", "।")}
          </p>
          <div className="grid grid-cols-3 gap-3">
            {values.map((v) => (
              <div key={v.mark} className="rounded-xl border border-border bg-muted/40 p-3">
                <p className="font-heading text-lg font-black text-accent">{v.mark}</p>
                <p className="mt-0.5 text-sm font-bold text-foreground">{v.title}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function AboutLeadership() {
  const { tr } = useLanguage();
  return (
    <section className="border-y border-border bg-muted/30 py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <span className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent">
            <span className="h-px w-8 bg-accent" /> {tr("Meet the Founder", "প্রতিষ্ঠাতার সঙ্গে পরিচিত হোন")}
          </span>
          <h2 className="font-heading text-2xl font-bold md:text-3xl">
            {tr("The people behind your design", "আপনার ডিজাইনের পেছনের মানুষ")}
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden rounded-3xl border border-border bg-card shadow-lg"
        >
          <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-start md:p-8">
            <div className="relative h-32 w-28 shrink-0 overflow-hidden rounded-2xl border-2 border-accent/60 bg-primary sm:h-36 sm:w-32">
              <Image
                src={FOUNDER_PHOTO}
                alt="Engr. Md. Hasmot Ali"
                fill
                sizes="128px"
                className="object-cover object-top"
              />
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-xs font-bold uppercase tracking-widest text-accent">
                {tr("Founder", "প্রতিষ্ঠাতা")}
              </span>
              <h3 className="mt-1 font-heading text-2xl font-extrabold text-foreground">
                Engr. Md. Hasmot Ali
              </h3>
              <blockquote className="mt-3 border-l-2 border-accent pl-3 text-sm italic leading-relaxed text-foreground/90 md:text-base">
                {tr("\u201CA home is often a family\u2019s lifetime dream and largest investment. Every pillar, beam and blueprint should be engineered with zero compromise on safety, longevity and clear documentation.\u201D", "\u201Cএকটি বাড়ি প্রায়ই একটি পরিবারের সারাজীবনের স্বপ্ন ও সবচেয়ে বড় বিনিয়োগ। প্রতিটি পিলার, বিম ও ব্লুপ্রিন্ট নিরাপত্তা, স্থায়িত্ব ও স্পষ্ট কাগজপত্রে কোনো আপস ছাড়াই তৈরি হওয়া উচিত।\u201D")}
              </blockquote>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {tr("With 10+ years of hands-on structural design, foundation engineering and plan preparation experience, he personally oversees structural drawings, soil test interpretation and document preparation — from submission through roof casting.", "স্ট্রাকচারাল ডিজাইন, ফাউন্ডেশন ইঞ্জিনিয়ারিং ও প্ল্যান তৈরিতে 10+ বছরের হাতে-কলমে অভিজ্ঞতা নিয়ে তিনি নিজে স্ট্রাকচারাল ড্রয়িং, মাটি পরীক্ষার ব্যাখ্যা ও কাগজপত্র প্রস্তুতি তত্ত্বাবধান করেন — জমা দেওয়া থেকে ছাদ ঢালাই পর্যন্ত।")}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm font-semibold">
                <a
                  href="tel:+8801778506500"
                  className="flex items-center gap-1.5 text-foreground hover:text-accent"
                >
                  <Phone className="h-4 w-4 text-accent" /> 01778-506500
                </a>
                <a
                  href="https://wa.me/8801778506500"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-emerald-600 hover:text-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
                <Link href="/team">
                  <Button variant="outline" size="sm" className="font-bold">
                    <Users className="mr-1.5 h-4 w-4" /> {tr("Meet the Team", "টিমের সঙ্গে পরিচিত হোন")}
                  </Button>
                </Link>
                <Link href="/card">
                  <Button size="sm" className="bg-accent font-bold text-primary-foreground hover:bg-accent/90">
                    <Contact2 className="mr-1.5 h-4 w-4" /> {tr("Digital Card", "ডিজিটাল কার্ড")}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function AboutWhyChoose() {
  const { tr } = useLanguage();
  const pillars = [
    {
      icon: Compass,
      title: tr("End-to-End Support", "শুরু থেকে শেষ পর্যন্ত সহায়তা"),
      desc: tr("Soil test guidance, 2D/3D drafts, submission support and casting inspection — one contact point.", "মাটি পরীক্ষার নির্দেশনা, 2D/3D ড্রাফট, জমা দেওয়ার সহায়তা ও ঢালাই পরিদর্শন — একটিই যোগাযোগের জায়গা।"),
    },
    {
      icon: ShieldCheck,
      title: tr("Structural Safety", "স্ট্রাকচারাল নিরাপত্তা"),
      desc: tr("Column, beam and footing designed with load analysis and seismic guidelines.", "লোড বিশ্লেষণ ও ভূমিকম্প নির্দেশনা অনুযায়ী কলাম, বিম ও ফুটিং ডিজাইন করা হয়।"),
    },
    {
      icon: FileCheck2,
      title: tr("Plan Submission Support", "প্ল্যান জমা দেওয়ার সহায়তা"),
      desc: tr("Drawings and documents prepared for the relevant authority. Approval remains with the authority.", "সংশ্লিষ্ট কর্তৃপক্ষের জন্য ড্রয়িং ও কাগজপত্র তৈরি করা হয়। অনুমোদন কর্তৃপক্ষের হাতেই থাকে।"),
    },
    {
      icon: Layers,
      title: tr("Detailed BOQ", "বিস্তারিত BOQ"),
      desc: tr("Rod, cement, sand, brick and labor quantities with current market rates.", "বর্তমান বাজারদরে রড, সিমেন্ট, বালি, ইট ও শ্রমিকের পরিমাণ।"),
    },
    {
      icon: HardHat,
      title: tr("Site Supervision", "সাইট তত্ত্বাবধান"),
      desc: tr("Foundation and roof casting checked in person — cement ratio and rod spacing verified.", "ফাউন্ডেশন ও ছাদ ঢালাই সশরীরে যাচাই করা হয় — সিমেন্টের অনুপাত ও রডের ব্যবধান পরীক্ষা করা হয়।"),
    },
    {
      icon: Users,
      title: tr("Clear Quotation", "স্পষ্ট কোটেশন"),
      desc: tr("Contractual fee confirmed before work begins, no hidden charges.", "কাজ শুরুর আগে চুক্তিভিত্তিক ফি নিশ্চিত করা হয়, কোনো গোপন চার্জ নেই।"),
    },
  ];
  const steps = [
    { icon: ClipboardList, title: tr("Consultation", "পরামর্শ"), desc: tr("Free discussion of land & needs", "জমি ও চাহিদা নিয়ে ফ্রি আলোচনা") },
    { icon: PencilRuler, title: tr("Design", "ডিজাইন"), desc: tr("2D plan, 3D view, structural", "2D প্ল্যান, 3D ভিউ, স্ট্রাকচারাল") },
    { icon: Calculator, title: tr("BOQ & Quotation", "BOQ ও কোটেশন"), desc: tr("Clear cost before work", "কাজের আগে স্পষ্ট খরচ") },
    { icon: Send, title: tr("Submission", "জমা দেওয়া"), desc: tr("Documents for authority", "কর্তৃপক্ষের জন্য কাগজপত্র") },
    { icon: HardHat, title: tr("Supervision", "তত্ত্বাবধান"), desc: tr("Casting checks on site", "সাইটে ঢালাই যাচাই") },
  ];
  return (
    <section className="bg-background py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <span className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent">
            <span className="h-px w-8 bg-accent" /> {tr("Why Choose HF", "কেন HF বেছে নেবেন")}
          </span>
          <h2 className="font-heading text-2xl font-bold md:text-3xl">
            {tr("Support you can build on", "যে সহায়তার উপর ভরসা করে নির্মাণ করতে পারেন")}
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:border-accent/40 hover:shadow-md"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
                  <Icon className="h-5 w-5 text-accent" />
                </div>
                <h3 className="mb-1.5 font-bold text-foreground">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10">
          <h3 className="mb-5 text-center font-heading text-xl font-bold">{tr("How we work", "আমরা কীভাবে কাজ করি")}</h3>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="rounded-2xl border border-border bg-muted/30 p-4 text-center"
                >
                  <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                    <Icon className="h-5 w-5 text-accent" />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-wide text-accent">
                    {tr(`Step ${i + 1}`, `ধাপ ${i + 1}`)}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-foreground">{step.title}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutCTA({ children }: { children?: React.ReactNode }) {
  const { tr } = useLanguage();
  return (
    <section className="relative overflow-hidden bg-primary py-12 text-center text-primary-foreground">
      <div className="pointer-events-none absolute inset-0 opacity-10" style={blueprint} />
      <div className="relative z-10 mx-auto max-w-3xl space-y-4 px-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-accent">
          <Calendar className="h-4 w-4" /> {tr("Free Consultation", "ফ্রি পরামর্শ")}
        </span>
        <h2 className="font-heading text-2xl font-bold leading-tight md:text-4xl">
          {tr("Let\u2019s plan your building together", "আসুন একসঙ্গে আপনার ভবনের পরিকল্পনা করি")}
        </h2>
        <p className="mx-auto max-w-2xl text-primary-foreground/85">
          {tr("Call or WhatsApp to discuss your project, drawings and required documents.", "আপনার প্রজেক্ট, ড্রয়িং ও প্রয়োজনীয় কাগজপত্র নিয়ে আলোচনা করতে কল বা WhatsApp করুন।")}
        </p>
        <div className="pt-2">{children}</div>
        <p className="flex items-center justify-center gap-2 pt-1 text-sm font-semibold text-primary-foreground/90">
          <Phone className="h-4 w-4 text-accent" /> 01778-506500
          <span aria-hidden="true">·</span> 01631-186218
          <ArrowRight className="hidden" />
        </p>
      </div>
    </section>
  );
}

/* CTA buttons — extracted from the server page so they follow the BN/ENG toggle. */
export function AboutCTAButtons() {
  const { tr } = useLanguage();
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
      <Link href="/book-appointment">
        <Button
          size="lg"
          className="bg-accent hover:bg-accent/90 text-primary-foreground font-bold h-14 px-8 text-base shadow-lg shadow-accent/20"
        >
          {tr("Book Free Consultation", "ফ্রি পরামর্শ বুক করুন")} <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
      </Link>
      <a href="https://wa.me/8801778506500" target="_blank" rel="noreferrer">
        <Button
          size="lg"
          className="h-14 px-8 text-base font-bold bg-[#25D366] hover:bg-[#20b858] text-white"
        >
          <MessageCircle className="mr-2 w-5 h-5" /> {tr("WhatsApp Us", "WhatsApp করুন")}
        </Button>
      </a>
      <a href="tel:+8801778506500">
        <Button
          size="lg"
          className="h-14 px-8 text-base font-bold bg-white/15 border border-white/30 text-white hover:bg-white/25 hover:text-white"
        >
          <Phone className="mr-2 w-5 h-5" /> 01778-506500
        </Button>
      </a>
    </div>
  );
}
