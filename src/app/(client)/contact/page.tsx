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

const SERVICES = [
  "2D Floor Plan",
  "3D Design",
  "Structural Design (BNBC)",
  "BOQ / Cost Estimate",
  "Soil Test & Survey",
  "Construction Supervision",
  "Plan Preparation & Submission Support",
  "Complete Building Design",
];

const STEPS = [
  { n: "1", title: "Send your details", text: "Fill the short form, or call / WhatsApp us directly." },
  { n: "2", title: "We call you back", text: "We call your mobile number to confirm a convenient time." },
  { n: "3", title: "Discussion / site visit", text: "Free discussion first — site visit by agreement if needed." },
];

const FAQS = [
  {
    q: "Is the first consultation really free?",
    a: "Yes. The first consultation has no initial fee. You only pay when you decide to start work with us.",
  },
  {
    q: "What happens after I send the request?",
    a: "We call your mobile number to confirm the discussion time. Nothing is charged for this call.",
  },
  {
    q: "Urgent casting or foundation work?",
    a: "Do not wait for a callback — call us directly at 01778-506500 for urgent casting / foundation matters.",
  },
];

const inputCls =
  "h-11 rounded-xl border-[1.5px] bg-[#fbfcfe] px-3 text-sm font-semibold focus-visible:ring-2 focus-visible:ring-accent/40";
const labelCls = "text-xs font-extrabold text-foreground mb-1.5 block";

export default function ContactPage() {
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
      toast.error("Please select a service.");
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
        toast.error(json.error || "Failed to send request");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#f4f7fc]">
      <SEOHead
        title="Contact Us"
        description="Contact HF Engineering by phone, WhatsApp or contact form. First consultation is free."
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
              Free Consultation — no initial fee
            </span>
            <h1 className="text-4xl md:text-[44px] font-extrabold font-heading leading-[1.08] tracking-tight mt-4 mb-3">
              Talk to us about<br />your <span className="text-accent">building</span>
            </h1>
            <p className="text-[15px] text-primary-foreground/80 font-semibold leading-relaxed max-w-[46ch]">
              Plot, floor plan, structure or full building design — first discussion is{" "}
              <b className="text-white">completely free</b>. Tell us what you want to build,
              we will guide you on the next step.
            </p>

            <div className="flex items-center gap-4 my-5">
              <span className="text-4xl font-extrabold text-accent leading-none">10+</span>
              <span className="text-xs font-bold text-primary-foreground/75 leading-relaxed border-l border-white/20 pl-4">
                Years of practical work experience<br />in building design &amp; construction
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
                  <small className="block text-[11px] font-extrabold uppercase tracking-widest opacity-80">Call us</small>
                  <b className="font-mono text-base">01631-186218</b>
                </span>
              </a>
              <a
                href={`https://wa.me/8801778506500?text=${encodeURIComponent(
                  "আসসালামু আলাইকুম, আমি ওয়েবসাইট থেকে যোগাযোগ করছি। আমার জমির ড্রয়িং ও প্ল্যান নিয়ে আলোচনা করতে চাই।"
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
              Site visits in <b className="text-primary-foreground/90">Dhaka &amp; nearby areas</b>, by agreement.
            </p>
          </div>

          {/* Form card */}
          <div className="bg-white text-foreground rounded-[20px] p-5 sm:p-6 shadow-2xl shadow-black/40">
            <h2 className="text-lg font-extrabold tracking-tight">Request a free consultation</h2>
            <p className="text-[13px] text-muted-foreground font-semibold mt-1 mb-4">
              Short form — takes under a minute.{" "}
              <b className="text-emerald-600">First consultation is free.</b>
            </p>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelCls} htmlFor="c-name">Your name *</label>
                <Input id="c-name" required autoComplete="name" placeholder="e.g. Md. Rahim"
                  className={inputCls} value={formData.name} onChange={set("name")} />
              </div>
              <div>
                <label className={labelCls} htmlFor="c-phone">Mobile number *</label>
                <Input id="c-phone" required type="tel" inputMode="tel" autoComplete="tel"
                  placeholder="01XXXXXXXXX" className={`${inputCls} font-mono`}
                  value={formData.phone} onChange={set("phone")} />
              </div>
              <div>
                <label className={labelCls} htmlFor="c-service">Service needed *</label>
                <select id="c-service" required value={formData.service} onChange={set("service")}
                  className="flex h-11 w-full rounded-xl border-[1.5px] border-input bg-[#fbfcfe] px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40">
                  <option value="">Select a service</option>
                  {SERVICES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelCls} htmlFor="c-date">Preferred date *</label>
                <Input id="c-date" required type="date" min={minDate} className={inputCls}
                  value={formData.date} onChange={set("date")} />
              </div>
              <div>
                <label className={labelCls} htmlFor="c-time">Preferred time *</label>
                <select id="c-time" required value={formData.timeSlot} onChange={set("timeSlot")}
                  className="flex h-11 w-full rounded-xl border-[1.5px] border-input bg-[#fbfcfe] px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40">
                  <option value="">Select a time…</option>
                  <option value="10:00 AM">10:00 AM (Morning)</option>
                  <option value="11:30 AM">11:30 AM (Late Morning)</option>
                  <option value="02:30 PM">02:30 PM (Afternoon)</option>
                  <option value="04:30 PM">04:30 PM (Evening)</option>
                  <option value="06:30 PM">06:30 PM (Night)</option>
                </select>
              </div>
              <div>
                <label className={labelCls} htmlFor="c-location">Project location *</label>
                <Input id="c-location" required placeholder="e.g. Uttara, Dhaka" className={inputCls}
                  value={formData.location} onChange={set("location")} />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls} htmlFor="c-email">
                  Email <span className="text-muted-foreground font-bold">(optional)</span>
                </label>
                <Input id="c-email" type="email" autoComplete="email" placeholder="name@example.com"
                  className={inputCls} value={formData.email} onChange={set("email")} />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls} htmlFor="c-notes">
                  Short message <span className="text-muted-foreground font-bold">(plot size / floors)</span>
                </label>
                <textarea id="c-notes" rows={2}
                  placeholder="e.g. 3 katha plot, want G+5 building design"
                  className="flex w-full rounded-xl border-[1.5px] border-input bg-[#fbfcfe] px-3 py-2.5 text-sm font-semibold placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 resize-none"
                  value={formData.notes} onChange={set("notes")} />
              </div>
              <Button type="submit" disabled={loading}
                className="sm:col-span-2 h-12 rounded-xl bg-accent hover:bg-accent/90 text-primary font-extrabold text-[15px] shadow-lg shadow-accent/30 gap-2">
                {loading ? "Sending…" : <>Request Free Consultation <ArrowRight className="w-4 h-4" /></>}
              </Button>
              <p className="sm:col-span-2 text-center text-xs font-bold text-muted-foreground">
                We will call your mobile to confirm the time.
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
                {s.n}
              </span>
              <div>
                <b className="text-sm font-extrabold block">{s.title}</b>
                <p className="text-xs text-muted-foreground font-semibold leading-relaxed mt-0.5">{s.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_.75fr] gap-3.5 mt-3.5 items-start">
          <div className="bg-white border border-border rounded-2xl overflow-hidden">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-primary px-5 pt-4 pb-1">
              Common questions
            </h3>
            {FAQS.map((f, i) => (
              <div key={f.q} className={i > 0 ? "border-t border-border" : ""}>
                <button
                  type="button"
                  aria-expanded={openFaq === i}
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  className="w-full flex items-center gap-2 text-left px-5 py-3.5 text-sm font-extrabold"
                >
                  {f.q}
                  <ChevronDown
                    className={`w-4 h-4 ml-auto shrink-0 text-muted-foreground transition-transform ${openFaq === i ? "rotate-180" : ""}`}
                  />
                </button>
                {openFaq === i && (
                  <p className="px-5 pb-4 text-[13px] text-muted-foreground font-semibold leading-relaxed">{f.a}</p>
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
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-accent">Fee</h3>
              <p className="mt-2 text-sm font-semibold leading-relaxed text-primary-foreground/85">
                <b className="text-white">Contractual</b> — fixed quotation before work,
                no hidden charges, advance before work.
              </p>
              <div className="mt-4 pt-4 border-t border-white/15 flex items-center gap-3">
                <HardHat className="w-6 h-6 text-accent shrink-0" />
                <p className="text-xs font-semibold text-primary-foreground/80 leading-relaxed">
                  Roof or foundation casting scheduled?{" "}
                  <a href="tel:+8801778506500" className="text-accent font-extrabold hover:underline">
                    Call 01778-506500
                  </a>
                </p>
              </div>
              <Link href="/book-appointment" className="inline-block mt-4 text-xs font-extrabold text-accent hover:underline">
                Book an appointment with date &amp; time →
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
              aria-label="Close"
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-muted transition-colors"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-8 h-8 text-emerald-600" />
            </div>
            <h2 className="text-xl font-extrabold font-heading mb-2">Request received</h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              আপনার অনুরোধ সফলভাবে গ্রহণ করা হয়েছে। আমরা আপনার মোবাইল নম্বরে কল করে
              ফ্রি পরামর্শের সময় নিশ্চিত করব।
            </p>
            <Button
              onClick={() => setShowSuccess(false)}
              className="w-full h-11 bg-accent hover:bg-accent/90 text-primary font-extrabold"
            >
              ঠিক আছে
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
