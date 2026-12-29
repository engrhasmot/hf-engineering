"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  Calendar,
  Clock,
  Phone,
  MapPin,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  MessageCircle,
  ShieldCheck,
  Building2,
  FileText,
  Compass,
  HardHat,
  Award,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import SEOHead from "@/components/shared/SEOHead";
import { SITE_CONFIG, bengaliNumber } from "@/lib/constants";
import { useSiteStats } from "@/lib/use-site-stats";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";
import InternalLinkSection from "@/components/seo/InternalLinks";
import { FAQ_LINKS } from "@/lib/internal-links";

function BookingFormLoading() {
  const { tr } = useLanguage();
  return (
    <div className="flex flex-col items-center justify-center py-24 bg-card rounded-3xl border border-border">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-accent mb-4" />
      <p className="text-sm text-muted-foreground font-medium">
        {tr("Loading booking form...", "বুকিং ফর্ম লোড হচ্ছে...")}
      </p>
    </div>
  );
}

const BookingForm = dynamic(() => import("@/components/booking/BookingForm"), {
  loading: () => <BookingFormLoading />,
});

const BOOKING_FAQS = [
  {
    q: "Is there any fee for the initial drawing consultation?",
    qBn: "প্রাথমিক ড্রয়িং পরামর্শে কি কোনো ফি দিতে হয়?",
    a: "Call or WhatsApp us for an initial discussion. The next steps and cost will be explained in advance, depending on the type of work.",
    aBn: "প্রাথমিক আলোচনার জন্য ফোন বা WhatsApp করুন। কাজের ধরন অনুযায়ী পরবর্তী ধাপ ও খরচ আগে জানিয়ে দেওয়া হবে।",
  },
  {
    q: "After I submit an appointment online, when do you get in touch?",
    qBn: "অনলাইনে অ্যাপয়েন্টমেন্ট সাবমিট করার পর আপনারা কখন যোগাযোগ করেন?",
    a: "After receiving your request, we will call your mobile number to discuss it or, if needed, fix a time for a site visit.",
    aBn: "রিকোয়েস্ট পাওয়ার পর আপনার মোবাইল নম্বরে ফোন করে আলোচনা বা প্রয়োজন হলে সাইট পরিদর্শনের সময় ঠিক করা হবে।",
  },
  {
    q: "Can I get an engineer immediately for urgent roof casting or foundation work?",
    qBn: "জরুরি ছাদ ঢালাই বা ফাউন্ডেশনের জন্য কি সাথে সাথে ইঞ্জিনিয়ার পাওয়া সম্ভব?",
    a: "For urgent roof casting or foundation inspection, call 01778-506500 directly. A site visit will depend on time and area.",
    aBn: "জরুরি ছাদ ঢালাই বা ফাউন্ডেশন পরিদর্শনের জন্য সরাসরি 01778-506500 নম্বরে কল করুন। সাইট ভিজিট সময় ও এলাকার ওপর নির্ভর করবে।",
  },
  {
    q: "Which areas do you visit for site visits?",
    qBn: "আপনারা কোন কোন এলাকায় সাইট ভিজিটে যান?",
    a: "We provide site visit and supervision services in Savar, Ashulia, Dhamrai, Birulia, Hemayetpur, Manikganj, Gabtoli, Mirpur, Uttara, and anywhere in Dhaka and the surrounding areas.",
    aBn: "আমরা সাভার, আশুলিয়া, ধামরাই, বিরুলিয়া, হেমায়েতপুর, মানিকগঞ্জ, গাবতলী, মিরপুর, উত্তরা সহ সমগ্র ঢাকা ও আশেপাশের যেকোনো লোকেশনে সাইট ভিজিট ও তদারকি সেবা প্রদান করি।",
  },
];

export default function BookAppointmentPage() {
  const { locale, tr } = useLanguage();
  const liveStats = useSiteStats();
  return (
    <div className="w-full min-h-screen bg-background selection:bg-accent/20 selection:text-accent">
      <SEOHead
        title={tr("Book Appointment - Engineering Consultation & Site Visit", "অ্যাপয়েন্টমেন্ট বুক করুন - ইঞ্জিনিয়ারিং পরামর্শ ও সাইট ভিজিট")}
        description={tr("Schedule an appointment directly with an experienced civil engineer for building drawing, plan approval, soil test and roof casting supervision anywhere in Savar and Dhaka.", "সাভার ও ঢাকার যেকোনো স্থানে ভবন নির্মাণের ড্রয়িং, প্ল্যান অনুমোদন, সয়েল টেস্ট ও ছাদ ঢালাই তদারকির জন্য অভিজ্ঞ সিভিল ইঞ্জিনিয়ারের সাথে সরাসরি অ্যাপয়েন্টমেন্ট শিডিউল করুন।")}
      />

      {/* ─── HERO SECTION ─── */}
      <section className="relative bg-primary pt-28 pb-10 md:pt-32 md:pb-12 overflow-hidden text-primary-foreground border-b border-primary/20">
        {/* Engineering Blueprint Watermark */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Ambient Gradient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-accent/20 blur-[130px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Top Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/20 border border-accent/40 text-accent text-sm font-semibold mb-6 shadow-sm"
          >
            <Calendar className="w-4 h-4 text-accent" />
            {tr("Engineering Consultation & Site Visit Booking", "ইঞ্জিনিয়ারিং পরামর্শ ও সাইট ভিজিট বুকিং")}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading tracking-tight mb-5"
          >
            {locale === "bn" ? (<>আপনার <span className="text-accent">পরামর্শের</span> সময় ঠিক করুন</>) : (<>Schedule Your <span className="text-accent">Consultation</span></>)}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-base md:text-lg text-primary-foreground/85 max-w-3xl mx-auto font-normal leading-relaxed mb-8"
          >
{tr("Book an appointment directly with our experienced civil engineer for land inspection, a detailed drawing discussion, or urgent roof casting supervision anywhere in Savar and Dhaka.", "সাভার ও ঢাকার যেকোনো প্রান্তে জমি পরিদর্শন, ড্রয়িং নিয়ে বিস্তারিত আলোচনা, অথবা জরুরি ছাদ ঢালাই তদারকির জন্য সরাসরি আমাদের অভিজ্ঞ সিভিল ইঞ্জিনিয়ারের সাথে অ্যাপয়েন্টমেন্ট বুক করুন।")}
          </motion.p>

          {/* Quick Highlight Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm font-medium text-primary-foreground/80"
          >
            <span className="flex items-center gap-1.5 bg-white/10 px-3.5 py-1.5 rounded-full border border-white/15">
              <Building2 className="w-4 h-4 text-accent" />
              {tr("Phone / WhatsApp consultation", "ফোন / WhatsApp পরামর্শ")}
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3.5 py-1.5 rounded-full border border-white/15">
              <ShieldCheck className="w-4 h-4 text-accent" />
              {tr("Advice as per BNBC 2020 code", "BNBC ২০২০ কোড অনুযায়ী পরামর্শ")}
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3.5 py-1.5 rounded-full border border-white/15">
              <Clock className="w-4 h-4 text-accent" />
              {tr("Confirmation by call after your request", "রিকোয়েস্টের পর কল করে নিশ্চিতকরণ")}
            </span>
          </motion.div>
        </div>
      </section>

      {/* ─── MAIN BOOKING LAYOUT ─── */}
      <section className="py-8 md:py-10 bg-[#f4f7fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* ─── LEFT COLUMN: THE BOOKING WIZARD (7 Cols) ─── */}
            <div className="lg:col-span-7">
              <BookingForm />
            </div>

            {/* ─── RIGHT COLUMN: TRUST, PREPARATION & DIRECT HOTLINE (5 Cols) ─── */}
            <div className="lg:col-span-5 space-y-6">
              {/* 1. Chief Engineer Spotlight Card */}
              <div className="bg-card rounded-2xl p-5 sm:p-6 border border-border shadow-xs relative overflow-hidden">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#0B2A4A] border-2 border-accent flex flex-col items-center justify-center text-accent shrink-0 shadow-md">
                    <Compass className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-accent uppercase tracking-wider block">
                      {tr("Founder", "প্রতিষ্ঠাতা")}
                    </span>
                    <h3 className="text-xl font-bold font-heading text-foreground">
                      {tr("Engr. Md. Hasmot Ali", "ইঞ্জিনিয়ার মোঃ হাসমত আলী")}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {tr("10+ years of real work experience", "১০+ বছরের বাস্তব কাজের অভিজ্ঞতা")}
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-muted-foreground mt-4 leading-relaxed">
                  {tr("You can discuss your land location, drawing plan and municipality or union parishad approval documents directly with us over the phone.", "আপনার জমির অবস্থান, ড্রয়িং প্ল্যান এবং পৌরসভা বা ইউনিয়ন পরিষদ অনুমোদনের কাগজপত্র নিয়ে সরাসরি আমাদের সাথে ফোনে আলোচনা করতে পারবেন।")}
                </p>

                <div className="mt-4 pt-4 border-t border-border/80 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    {tr("Direct discussion", "সরাসরি আলোচনা")}
                  </span>
                  <span className="text-accent font-semibold">{liveStats ? (locale === "bn" ? bengaliNumber(liveStats.projects) : String(liveStats.projects)) : "—"} {tr("project records", "প্রজেক্ট রেকর্ড")}</span>
                </div>
              </div>

              {/* 2. "What to Bring" Client Checklist */}
              <div className="bg-card rounded-2xl p-5 sm:p-6 border border-border shadow-xs">
                <div className="flex items-center gap-2 mb-4">
                  <FileText className="w-5 h-5 text-accent" />
                  <h3 className="text-base font-bold font-heading text-foreground">
                    {tr("What information should you keep ready before the discussion?", "আলোচনার আগে কী কী তথ্য রাখবেন?")}
                  </h3>
                </div>
                <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
                  {tr("If possible, send photos of the documents below on WhatsApp or keep them at hand during the discussion:", "সম্ভব হলে নিচের নথিপত্রের ছবি WhatsApp-এ পাঠান বা আলোচনার সময় হাতে রাখুন:")}
                </p>

                <ul className="space-y-2.5 text-xs sm:text-sm text-foreground/90">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    {locale === "bn" ? <span><strong>মূল দলিলের ফটোকপি</strong> (জমির মালিকানা নিশ্চিতকরণে)</span> : <span><strong>Photocopy of the main deed</strong> (to confirm land ownership)</span>}
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    {locale === "bn" ? <span><strong>নামজারি পরচা ও ডিসিআর</strong> (হালনাগাদ খারিজ)</span> : <span><strong>Mutation khatian and DCR</strong> (updated mutation)</span>}
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    {locale === "bn" ? <span><strong>খাজনা রশিদ ও মৌজা ম্যাপ</strong> (রাস্তা ও সেটব্যাক যাচাইয়ে)</span> : <span><strong>Land tax receipt and mouza map</strong> (to check road and setback)</span>}
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    {locale === "bn" ? <span><strong>জমির আনুমানিক মাপের স্কেচ</strong> এবং ফ্যামিলির প্রয়োজনীয়তা</span> : <span><strong>Sketch of the approximate land measurements</strong> and your family requirements</span>}
                  </li>
                </ul>
              </div>

              {/* 3. Urgent Casting / Emergency Hotline Card */}
              <div className="bg-gradient-to-br from-rose-500/10 via-card to-card rounded-3xl p-6 sm:p-7 border-2 border-rose-500/30 shadow-xs relative overflow-hidden">
                <div className="flex items-center gap-2 text-rose-600 font-bold text-xs uppercase tracking-wider mb-2">
                  <AlertCircle className="w-4 h-4" />
                  <span>{tr("Urgent site visit or roof casting", "জরুরি সাইট পরিদর্শন বা ছাদ ঢালাই")}</span>
                </div>
                <h3 className="text-lg font-bold font-heading text-foreground mb-2">
                  {tr("Need an engineer today or tomorrow morning?", "আজ বা কাল সকালেই ইঞ্জিনিয়ার প্রয়োজন?")}
                </h3>
                <p className="text-xs text-muted-foreground mb-5 leading-relaxed">
                  {tr("A mistake during casting causes lifelong damage. Call directly to check whether a site visit is possible. It will depend on time and area.", "ঢালাই চলাকালে কোনো ভুল হলে সারা জীবনের ক্ষতি। সাইট ভিজিটের সম্ভাবনা জানতে সরাসরি ফোন দিন। সময় ও এলাকা অনুযায়ী সিদ্ধান্ত হবে।")}
                </p>

                <div className="space-y-2">
                  <a
                    href="tel:01778506500"
                    className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl font-bold text-sm bg-rose-600 hover:bg-rose-700 text-white transition-colors shadow-md shadow-rose-600/20"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{tr("Hotline call: 01778-506500", "হটলাইন কল: 01778-506500")}</span>
                  </a>
                  <a
                    href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
                      tr("Assalamu Alaikum, I need an urgent site visit / roof casting supervision.", "আসসালামু আলাইকুম, আমার জরুরি সাইট ভিজিট / ছাদ ঢালাই তদারকির প্রয়োজন।")
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl font-bold text-xs bg-emerald-600 hover:bg-emerald-700 text-white transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>{tr("Message quickly on WhatsApp", "হোয়াটসঅ্যাপে দ্রুত মেসেজ দিন")}</span>
                  </a>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ─── BOOKING FAQS SECTION ─── */}
      <section className="py-8 md:py-10 bg-muted/30 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <span className="text-accent text-xs font-bold uppercase tracking-wider block mb-2">
              {tr("FAQ", "সাধারণ জিজ্ঞাসা")}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-foreground">
              {tr("Appointment questions and answers", "অ্যাপয়েন্টমেন্ট সম্পর্কিত প্রশ্নোত্তর")}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BOOKING_FAQS.map((faq, i) => (
              <div key={i} className="bg-card rounded-2xl p-5 border border-border shadow-xs">
                <h4 className="text-sm font-bold text-foreground mb-2 flex items-start gap-2">
                  <HelpCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <span>{locale === "bn" ? faq.qBn : faq.q}</span>
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed pl-6">
                  {locale === "bn" ? faq.aBn : faq.a}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-xs text-muted-foreground">
              {locale === "bn" ? (
                <>আরও কোনো প্রশ্ন থাকলে আমাদের{" "}<Link href="/faq" className="text-accent font-bold hover:underline">সম্পূর্ণ সাধারণ জিজ্ঞাসার পেজ</Link>{" "}দেখুন অথবা সরাসরি ফোনে যোগাযোগ করুন।</>
              ) : (
                <>If you have more questions, see our{" "}<Link href="/faq" className="text-accent font-bold hover:underline">full FAQ page</Link>{" "}or contact us directly by phone.</>
              )}
            </p>
          </div>
        </div>
      </section>
      <InternalLinkSection title="Before your consultation" titleBn="পরামর্শের আগে দেখে নিন" links={FAQ_LINKS} />
    </div>
  );
}
