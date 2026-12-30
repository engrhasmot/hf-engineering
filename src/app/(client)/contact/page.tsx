"use client";

import { useState } from "react";
import {
  Phone,
  CheckCircle2,
  X,
  MessageCircle,
  ArrowRight,
  ChevronDown,
  HardHat,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { format } from "date-fns";
import SEOHead from "@/components/shared/SEOHead";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import InternalLinkSection from "@/components/seo/InternalLinks";
import { CLIENT_HELP_LINKS } from "@/lib/internal-links";

// value is submitted with the request — keep it stable; labelBn is display only.
const SERVICES = [
  { value: "Digital Land Survey", labelBn: "ডিজিটাল ল্যান্ড সার্ভে" },
  { value: "Architectural Drawing", labelBn: "আর্কিটেকচারাল ড্রইং" },
  { value: "Structural Drawing", labelBn: "স্ট্রাকচারাল ড্রইং" },
  { value: "3D Design (Interior & Exterior)", labelBn: "3D ডিজাইন (ইন্টেরিয়র ও এক্সটেরিয়র)" },
  { value: "Electrical Drawing", labelBn: "ইলেকট্রিক্যাল ড্রইং" },
  { value: "Plumbing Drawing", labelBn: "প্লাম্বিং ড্রইং" },
  { value: "Working Drawing", labelBn: "ওয়ার্কিং ড্রইং" },
  { value: "Bar Bending Schedule", labelBn: "বার বেন্ডিং শিডিউল" },
  { value: "Estimate / BOQ", labelBn: "এস্টিমেট / BOQ" },
  { value: "Approval Drawing & Submission", labelBn: "অনুমোদনের ড্রইং ও জমা" },
  { value: "Soil Test Support", labelBn: "সয়েল টেস্ট সহায়তা" },
];

const STEPS = [
  { n: "1", nBn: "১", title: "Send your details", titleBn: "আপনার তথ্য পাঠান", text: "Fill the short form, or call / WhatsApp us directly.", textBn: "ছোট ফর্মটি পূরণ করুন, অথবা সরাসরি কল / WhatsApp করুন।" },
  { n: "2", nBn: "২", title: "We call you back", titleBn: "আমরা কল করে জানাব", text: "We call your mobile number to confirm a convenient time.", textBn: "সুবিধাজনক সময় নিশ্চিত করতে আপনার মোবাইলে কল করব।" },
  { n: "3", nBn: "৩", title: "Discussion / site visit", titleBn: "আলোচনা / সাইট ভিজিট", text: "Free discussion first — site visit by agreement if needed.", textBn: "আগে ফ্রি আলোচনা — প্রয়োজনে সম্মতিতে সাইট ভিজিট।" },
];

const FAQS = [
  {
    q: "Is the first consultation really free?",
    qBn: "প্রথম পরামর্শ কি সত্যিই ফ্রি?",
    a: "Yes. The first consultation has no initial fee. You only pay when you decide to start work with us.",
    aBn: "হ্যাঁ। প্রথম পরামর্শে কোনো প্রাথমিক ফি নেই। আমাদের সঙ্গে কাজ শুরুর সিদ্ধান্ত নিলেই কেবল অর্থ দিতে হবে।",
  },
  {
    q: "What happens after I send the request?",
    qBn: "অনুরোধ পাঠানোর পর কী হবে?",
    a: "We call your mobile number to confirm the discussion time. Nothing is charged for this call.",
    aBn: "আলোচনার সময় নিশ্চিত করতে আপনার মোবাইলে কল করব। এই কলের জন্য কোনো অর্থ নেওয়া হয় না।",
  },
  {
    q: "Urgent casting or foundation work?",
    qBn: "জরুরি ঢালাই বা ফাউন্ডেশনের কাজ?",
    a: "Do not wait for a callback — call us directly at 01778-506500 for urgent casting / foundation matters.",
    aBn: "কলের অপেক্ষা করবেন না — জরুরি ঢালাই / ফাউন্ডেশনের বিষয়ে সরাসরি 01778-506500 নম্বরে কল করুন।",
  },
];

const inputCls =
  "h-11 rounded-xl border-[1.5px] bg-[#fbfcfe] px-3 text-sm font-semibold focus-visible:ring-2 focus-visible:ring-accent/40";
const labelCls = "text-xs font-extrabold text-foreground mb-1.5 block";

export default function ContactPage() {
  const { tr } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    date: "",
    timeSlot: "",
    location: "",
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [minDate] = useState(() => format(new Date(Date.now() + 86400000), "yyyy-MM-dd"));

  const set = (key: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFormData({ ...formData, [key]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.service) {
      toast.error(tr("Please select a service.", "একটি সেবা নির্বাচন করুন।"));
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim() || undefined,
          appointmentType: "consultation",
          date: formData.date,
          timeSlot: formData.timeSlot,
          location: formData.location.trim(),
          notes: [`Service needed: ${formData.service}`, formData.notes.trim()]
            .filter(Boolean)
            .join(" | "),
        }),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setShowSuccess(true);
        setFormData({
          name: "", phone: "", email: "", service: "",
          date: "", timeSlot: "", location: "", notes: "",
        });
      } else {
        toast.error(json.error || tr("Failed to send request", "অনুরোধ পাঠানো যায়নি"));
      }
    } catch {
      toast.error(tr("Something went wrong. Please try again.", "কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#f4f7fc]">
      <SEOHead
        title={tr("Contact Us", "যোগাযোগ করুন")}
        description={tr(
          "Contact HF Engineering by phone, WhatsApp or contact form. First consultation is free.",
          "ফোন, WhatsApp বা যোগাযোগ ফর্মে এইচএফ ইঞ্জিনিয়ারিং-এর সঙ্গে যোগাযোগ করুন। প্রথম পরামর্শ ফ্রি।"
        )}
      />

      {/* ─── HERO + FORM ─── */}
      <section className="relative bg-primary text-primary-foreground overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.13] pointer-events-none [mask-image:linear-gradient(115deg,#000_30%,transparent_85%)]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(140,175,230,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(140,175,230,.5) 1px, transparent 1px)",
            backgroundSize: "34px 34px",
          }}
        />
        <div className="absolute -top-24 right-0 w-[480px] h-[260px] bg-accent/20 blur-[110px] rounded-full pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-10 md:pt-32 md:pb-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/15 border border-accent/50 text-accent text-xs font-extrabold">
              <span className="w-2 h-2 rounded-full bg-accent" />
              {tr("Free Consultation — no initial fee", "ফ্রি পরামর্শ — কোনো প্রাথমিক ফি নেই")}
            </span>
            <h1 className="text-4xl md:text-[44px] font-extrabold font-heading leading-[1.08] tracking-tight mt-4 mb-3">
              {tr("Talk to us about", "আপনার")} <br />{tr("your ", "")}<span className="text-accent">{tr("building", "বাড়ি")}</span>{tr("", " নিয়ে কথা বলুন")}
            </h1>
            <p className="text-[15px] text-primary-foreground/80 font-semibold leading-relaxed max-w-[46ch]">
              {tr(
                "Plot, floor plan, structure or full building design — first discussion is ",
                "জমি, ফ্লোর প্ল্যান, স্ট্রাকচার বা সম্পূর্ণ বিল্ডিং ডিজাইন — প্রথম আলোচনা "
              )}
              <b className="text-white">{tr("completely free", "সম্পূর্ণ ফ্রি")}</b>
              {tr(
                ". Tell us what you want to build, we will guide you on the next step.",
                "। কী বানাতে চান জানান, পরের ধাপ সম্পর্কে আমরা পথ দেখাব।"
              )}
            </p>

            <div className="flex items-center gap-4 my-5">
              <span className="text-4xl font-extrabold text-accent leading-none">{tr("10+", "১০+")}</span>
              <span className="text-xs font-bold text-primary-foreground/75 leading-relaxed border-l border-white/20 pl-4">
                {tr("Years of practical work experience", "বছরের বাস্তব কাজের অভিজ্ঞতা")}<br />{tr("in building design & construction", "বিল্ডিং ডিজাইন ও নির্মাণে")}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-[520px]">
              <a
                href="tel:+8801631186218"
                className="flex items-center gap-3 bg-white text-primary rounded-2xl px-4 py-3.5 hover:-translate-y-0.5 transition-transform"
              >
                <span className="w-10 h-10 rounded-xl bg-primary/10 grid place-items-center shrink-0">
                  <Phone className="w-5 h-5" />
                </span>
                <span>
                  <small className="block text-[11px] font-extrabold uppercase tracking-widest opacity-80">{tr("Call us", "কল করুন")}</small>
                  <b className="font-mono text-base">01631-186218</b>
                </span>
              </a>
              <a
                href={`https://wa.me/8801778506500?text=${encodeURIComponent(
                  tr(
                    "Hello, I am contacting you from the website. I would like to discuss my land drawing and plan.",
                    "আসসালামু আলাইকুম, আমি ওয়েবসাইট থেকে যোগাযোগ করছি। আমার জমির ড্রয়িং ও প্ল্যান নিয়ে আলোচনা করতে চাই।"
                  )
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 bg-[#22b45e] text-white rounded-2xl px-4 py-3.5 shadow-lg shadow-emerald-600/30 hover:-translate-y-0.5 transition-transform"
              >
                <span className="w-10 h-10 rounded-xl bg-white/20 grid place-items-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </span>
                <span>
                  <small className="block text-[11px] font-extrabold uppercase tracking-widest opacity-90">WhatsApp</small>
                  <b className="font-mono text-base">01778-506500</b>
                </span>
              </a>
            </div>
            <p className="mt-3.5 text-xs font-bold text-primary-foreground/60">
              {tr("Site visits in ", "সম্মতিতে সাইট ভিজিট ")}<b className="text-primary-foreground/90">{tr("Dhaka & nearby areas", "ঢাকা ও আশপাশের এলাকায়")}</b>{tr(", by agreement.", "।")}
            </p>
          </div>

          {/* Form card */}
          <div className="bg-white text-foreground rounded-[20px] p-5 sm:p-6 shadow-2xl shadow-black/40">
            <h2 className="text-lg font-extrabold tracking-tight">{tr("Request a free consultation", "ফ্রি পরামর্শের অনুরোধ করুন")}</h2>
            <p className="text-[13px] text-muted-foreground font-semibold mt-1 mb-4">
              {tr("Short form — takes under a minute. ", "ছোট ফর্ম — এক মিনিটেরও কম সময় লাগবে। ")}
              <b className="text-emerald-600">{tr("First consultation is free.", "প্রথম পরামর্শ ফ্রি।")}</b>
            </p>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelCls} htmlFor="c-name">{tr("Your name *", "আপনার নাম *")}</label>
                <Input id="c-name" required autoComplete="name" placeholder={tr("e.g. Md. Rahim", "যেমন: মো. রহিম")}
                  className={inputCls} value={formData.name} onChange={set("name")} />
              </div>
              <div>
                <label className={labelCls} htmlFor="c-phone">{tr("Mobile number *", "মোবাইল নম্বর *")}</label>
                <Input id="c-phone" required type="tel" inputMode="tel" autoComplete="tel"
                  placeholder="01XXXXXXXXX" className={`${inputCls} font-mono`}
                  value={formData.phone} onChange={set("phone")} />
              </div>
              <div>
                <label className={labelCls} htmlFor="c-service">{tr("Service needed *", "প্রয়োজনীয় সেবা *")}</label>
                <select id="c-service" required value={formData.service} onChange={set("service")}
                  className="flex h-11 w-full rounded-xl border-[1.5px] border-input bg-[#fbfcfe] px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40">
                  <option value="">{tr("Select a service", "একটি সেবা নির্বাচন করুন")}</option>
                  {SERVICES.map((s) => (
                    <option key={s.value} value={s.value}>{tr(s.value, s.labelBn)}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelCls} htmlFor="c-date">{tr("Preferred date *", "পছন্দের তারিখ *")}</label>
                <Input id="c-date" required type="date" min={minDate} className={inputCls}
                  value={formData.date} onChange={set("date")} />
              </div>
              <div>
                <label className={labelCls} htmlFor="c-time">{tr("Preferred time *", "পছন্দের সময় *")}</label>
                <select id="c-time" required value={formData.timeSlot} onChange={set("timeSlot")}
                  className="flex h-11 w-full rounded-xl border-[1.5px] border-input bg-[#fbfcfe] px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40">
                  <option value="">{tr("Select a time…", "সময় নির্বাচন করুন…")}</option>
                  <option value="10:00 AM">{tr("10:00 AM (Morning)", "সকাল ১০:০০")}</option>
                  <option value="11:30 AM">{tr("11:30 AM (Late Morning)", "সকাল ১১:৩০")}</option>
                  <option value="02:30 PM">{tr("02:30 PM (Afternoon)", "দুপুর ২:৩০")}</option>
                  <option value="04:30 PM">{tr("04:30 PM (Evening)", "বিকেল ৪:৩০")}</option>
                  <option value="06:30 PM">{tr("06:30 PM (Night)", "সন্ধ্যা ৬:৩০")}</option>
                </select>
              </div>
              <div>
                <label className={labelCls} htmlFor="c-location">{tr("Project location *", "প্রজেক্টের অবস্থান *")}</label>
                <Input id="c-location" required placeholder={tr("e.g. Uttara, Dhaka", "যেমন: উত্তরা, ঢাকা")} className={inputCls}
                  value={formData.location} onChange={set("location")} />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls} htmlFor="c-email">
                  {tr("Email", "ইমেইল")} <span className="text-muted-foreground font-bold">{tr("(optional)", "(ঐচ্ছিক)")}</span>
                </label>
                <Input id="c-email" type="email" autoComplete="email" placeholder="name@example.com"
                  className={inputCls} value={formData.email} onChange={set("email")} />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls} htmlFor="c-notes">
                  {tr("Short message", "সংক্ষিপ্ত বার্তা")} <span className="text-muted-foreground font-bold">{tr("(plot size / floors)", "(জমির পরিমাণ / তলা)")}</span>
                </label>
                <textarea id="c-notes" rows={2}
                  placeholder={tr("e.g. 3 katha plot, want G+5 building design", "যেমন: ৩ কাঠা জমি, G+5 বিল্ডিং ডিজাইন চাই")}
                  className="flex w-full rounded-xl border-[1.5px] border-input bg-[#fbfcfe] px-3 py-2.5 text-sm font-semibold placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 resize-none"
                  value={formData.notes} onChange={set("notes")} />
              </div>
              <Button type="submit" disabled={loading}
                className="sm:col-span-2 h-12 rounded-xl bg-accent hover:bg-accent/90 text-primary font-extrabold text-[15px] shadow-lg shadow-accent/30 gap-2">
                {loading ? tr("Sending…", "পাঠানো হচ্ছে…") : <>{tr("Request Free Consultation", "ফ্রি পরামর্শের অনুরোধ করুন")} <ArrowRight className="w-4 h-4" /></>}
              </Button>
              <p className="sm:col-span-2 text-center text-xs font-bold text-muted-foreground">
                {tr("We will call your mobile to confirm the time.", "সময় নিশ্চিত করতে আপনার মোবাইলে কল করব।")}
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* ─── PROCESS + FAQ + FEE ─── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {STEPS.map((s) => (
            <div key={s.n} className="bg-white border border-border rounded-2xl p-4 flex gap-3">
              <span className="w-9 h-9 shrink-0 rounded-[11px] bg-primary text-accent grid place-items-center font-extrabold">
                {tr(s.n, s.nBn)}
              </span>
              <div>
                <b className="text-sm font-extrabold block">{tr(s.title, s.titleBn)}</b>
                <p className="text-xs text-muted-foreground font-semibold leading-relaxed mt-0.5">{tr(s.text, s.textBn)}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_.75fr] gap-3.5 mt-3.5 items-start">
          <div className="bg-white border border-border rounded-2xl overflow-hidden">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-primary px-5 pt-4 pb-1">
              {tr("Common questions", "সাধারণ প্রশ্ন")}
            </h3>
            {FAQS.map((f, i) => (
              <div key={f.q} className={i > 0 ? "border-t border-border" : ""}>
                <button
                  type="button"
                  aria-expanded={openFaq === i}
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  className="w-full flex items-center gap-2 text-left px-5 py-3.5 text-sm font-extrabold"
                >
                  {tr(f.q, f.qBn)}
                  <ChevronDown
                    className={`w-4 h-4 ml-auto shrink-0 text-muted-foreground transition-transform ${openFaq === i ? "rotate-180" : ""}`}
                  />
                </button>
                {openFaq === i && (
                  <p className="px-5 pb-4 text-[13px] text-muted-foreground font-semibold leading-relaxed">{tr(f.a, f.aBn)}</p>
                )}
              </div>
            ))}
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-primary text-primary-foreground p-5">
            <div
              className="absolute inset-0 opacity-[0.12] pointer-events-none [mask-image:linear-gradient(120deg,#000,transparent_80%)]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(140,175,230,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(140,175,230,.5) 1px, transparent 1px)",
                backgroundSize: "26px 26px",
              }}
            />
            <div className="relative">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-accent">{tr("Fee", "ফি")}</h3>
              <p className="mt-2 text-sm font-semibold leading-relaxed text-primary-foreground/85">
                <b className="text-white">{tr("Contractual", "চুক্তিভিত্তিক")}</b>
                {tr(
                  " — fixed quotation before work, no hidden charges, advance before work.",
                  " — কাজের আগে নির্দিষ্ট কোটেশন, কোনো লুকানো খরচ নেই, কাজের আগে অগ্রিম।"
                )}
              </p>
              <div className="mt-4 pt-4 border-t border-white/15 flex items-center gap-3">
                <HardHat className="w-6 h-6 text-accent shrink-0" />
                <p className="text-xs font-semibold text-primary-foreground/80 leading-relaxed">
                  {tr("Roof or foundation casting scheduled? ", "ছাদ বা ফাউন্ডেশনের ঢালাই নির্ধারিত আছে? ")}
                  <a href="tel:+8801778506500" className="text-accent font-extrabold hover:underline">
                    {tr("Call 01778-506500", "01778-506500 নম্বরে কল করুন")}
                  </a>
                </p>
              </div>
              <Link href="/book-appointment" className="inline-block mt-4 text-xs font-extrabold text-accent hover:underline">
                {tr("Book an appointment with date & time →", "তারিখ ও সময় দিয়ে অ্যাপয়েন্টমেন্ট বুক করুন →")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SUCCESS MODAL ─── */}
      {showSuccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
          <div className="bg-card rounded-3xl shadow-2xl p-8 max-w-md w-full text-center border border-border relative">
            <button
              onClick={() => setShowSuccess(false)}
              aria-label={tr("Close", "বন্ধ করুন")}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-muted transition-colors"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-8 h-8 text-emerald-600" />
            </div>
            <h2 className="text-xl font-extrabold font-heading mb-2">{tr("Request received", "অনুরোধ গৃহীত হয়েছে")}</h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              {tr(
                "Your request has been received successfully. We will call your mobile number to confirm the free consultation time.",
                "আপনার অনুরোধ সফলভাবে গ্রহণ করা হয়েছে। আমরা আপনার মোবাইল নম্বরে কল করে ফ্রি পরামর্শের সময় নিশ্চিত করব।"
              )}
            </p>
            <Button
              onClick={() => setShowSuccess(false)}
              className="w-full h-11 bg-accent hover:bg-accent/90 text-primary font-extrabold"
            >
              {tr("OK", "ঠিক আছে")}
            </Button>
          </div>
        </div>
      )}
      <InternalLinkSection title="Helpful pages" titleBn="দরকারি পেজ" links={CLIENT_HELP_LINKS} />
    </div>
  );
}
