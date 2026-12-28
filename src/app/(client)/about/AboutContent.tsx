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

const FOUNDER_PHOTO =
  "https://res.cloudinary.com/fcpqnule/image/upload/v1789671142/triple-h/uploads/nuno0wr0ihmfw2oxs3k3.png";

const blueprint = {
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.14) 1px, transparent 1px)",
  backgroundSize: "36px 36px",
} as const;

export function AboutHero() {
  const liveStats = useSiteStats();
  const stats = [
    { value: `${SITE_STATS.yearsExperience}+`, label: "Years Work Experience" },
    { value: formatStat(liveStats?.projects), label: "Projects" },
    { value: formatStat(liveStats?.legalApprovals), label: "Approved Plans" },
    { value: formatStat(liveStats?.clients), label: "Clients" },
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
          Building design, <span className="text-accent">planned with experience</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/85 md:text-lg"
        >
          10+ years of practical work experience in residential building design — 2D plans,
          3D views, structural design, BOQ and construction guidance, prepared with care for
          safety, space and budget.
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
  const values = [
    { mark: "H", title: "Honesty", desc: "Transparent BOQ, no hidden charges." },
    { mark: "F", title: "Fortitude", desc: "Durable, earthquake-resilient structures." },
    { mark: "S", title: "Solutions", desc: "Support from 2D design to plan submission." },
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
              <p className="font-heading text-xl font-bold">Design · Drawing · Supervision</p>
              <p className="flex items-center gap-2 text-xs font-semibold text-primary-foreground/80">
                <ShieldCheck className="h-4 w-4 text-accent" />
                BNBC &amp; authority requirements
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
              <span className="h-px w-8 bg-accent" /> Who We Are
            </span>
            <h2 className="font-heading text-2xl font-bold text-foreground md:text-3xl">
              Practical design, uncompromising standards
            </h2>
          </div>
          <p className="leading-relaxed text-muted-foreground">
            <strong>HF Design &amp; Engineering Solutions</strong> provides architectural
            drafting, structural drawings and plan submission support for property owners in
            Dhaka and other areas by agreement — following the{" "}
            <strong>Bangladesh National Building Code (BNBC)</strong> for safe, durable
            buildings.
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
  return (
    <section className="border-y border-border bg-muted/30 py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <span className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent">
            <span className="h-px w-8 bg-accent" /> Meet the Founder
          </span>
          <h2 className="font-heading text-2xl font-bold md:text-3xl">
            The people behind your design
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
                Founder
              </span>
              <h3 className="mt-1 font-heading text-2xl font-extrabold text-foreground">
                Engr. Md. Hasmot Ali
              </h3>
              <blockquote className="mt-3 border-l-2 border-accent pl-3 text-sm italic leading-relaxed text-foreground/90 md:text-base">
                &ldquo;A home is often a family&apos;s lifetime dream and largest investment.
                Every pillar, beam and blueprint should be engineered with zero compromise on
                safety, longevity and clear documentation.&rdquo;
              </blockquote>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                With 10+ years of hands-on structural design, foundation engineering and plan
                preparation experience, he personally oversees structural drawings, soil test
                interpretation and document preparation — from submission through roof casting.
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
                    <Users className="mr-1.5 h-4 w-4" /> Meet the Team
                  </Button>
                </Link>
                <Link href="/card">
                  <Button size="sm" className="bg-accent font-bold text-primary-foreground hover:bg-accent/90">
                    <Contact2 className="mr-1.5 h-4 w-4" /> Digital Card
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
  const pillars = [
    {
      icon: Compass,
      title: "End-to-End Support",
      desc: "Soil test guidance, 2D/3D drafts, submission support and casting inspection — one contact point.",
    },
    {
      icon: ShieldCheck,
      title: "Structural Safety",
      desc: "Column, beam and footing designed with load analysis and seismic guidelines.",
    },
    {
      icon: FileCheck2,
      title: "Plan Submission Support",
      desc: "Drawings and documents prepared for the relevant authority. Approval remains with the authority.",
    },
    {
      icon: Layers,
      title: "Detailed BOQ",
      desc: "Rod, cement, sand, brick and labor quantities with current market rates.",
    },
    {
      icon: HardHat,
      title: "Site Supervision",
      desc: "Foundation and roof casting checked in person — cement ratio and rod spacing verified.",
    },
    {
      icon: Users,
      title: "Clear Quotation",
      desc: "Contractual fee confirmed before work begins, no hidden charges.",
    },
  ];
  const steps = [
    { icon: ClipboardList, title: "Consultation", desc: "Free discussion of land & needs" },
    { icon: PencilRuler, title: "Design", desc: "2D plan, 3D view, structural" },
    { icon: Calculator, title: "BOQ & Quotation", desc: "Clear cost before work" },
    { icon: Send, title: "Submission", desc: "Documents for authority" },
    { icon: HardHat, title: "Supervision", desc: "Casting checks on site" },
  ];
  return (
    <section className="bg-background py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <span className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent">
            <span className="h-px w-8 bg-accent" /> Why Choose HF
          </span>
          <h2 className="font-heading text-2xl font-bold md:text-3xl">
            Support you can build on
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
          <h3 className="mb-5 text-center font-heading text-xl font-bold">How we work</h3>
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
                    Step {i + 1}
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
  return (
    <section className="relative overflow-hidden bg-primary py-12 text-center text-primary-foreground">
      <div className="pointer-events-none absolute inset-0 opacity-10" style={blueprint} />
      <div className="relative z-10 mx-auto max-w-3xl space-y-4 px-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-accent">
          <Calendar className="h-4 w-4" /> Free Consultation
        </span>
        <h2 className="font-heading text-2xl font-bold leading-tight md:text-4xl">
          Let&apos;s plan your building together
        </h2>
        <p className="mx-auto max-w-2xl text-primary-foreground/85">
          Call or WhatsApp to discuss your project, drawings and required documents.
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
