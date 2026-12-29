"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ShieldCheck,
  Search,
  ArrowRight,
  FileText,
  AlertCircle,
  MessageCircle,
  Route,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/shared/SEOHead";
import { useLanguage } from "@/context/LanguageContext";
import InternalLinkSection from "@/components/seo/InternalLinks";
import { CLIENT_HELP_LINKS } from "@/lib/internal-links";

// Record types the /api/verify/[id] endpoint actually checks, in order.
const RECORD_TYPES = [
  { en: "Plan / Drawing File", bn: "প্ল্যান / ড্রয়িং ফাইল" },
  { en: "Service Agreement", bn: "সেবা চুক্তি" },
  { en: "Site Inspection Report", bn: "সাইট পরিদর্শন রিপোর্ট" },
  { en: "Payment Receipt", bn: "পেমেন্ট রিসিট" },
  { en: "Cost Estimate", bn: "খরচের হিসাব" },
];

export default function VerifyIndexPage() {
  const { tr } = useLanguage();
  const [docId, setDocId] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const id = docId.trim();
    if (!id) {
      setError(tr("Enter the reference ID — exactly as printed on the document.", "রেফারেন্স আইডি লিখুন — নথিতে ছাপা নম্বরটি হুবহু দিন।"));
      return;
    }
    setError("");
    router.push(`/verify/${encodeURIComponent(id)}`);
  };

  return (
    <div className="bg-slate-50 dark:bg-background pb-16 print:pb-0">
      <SEOHead
        title={tr("Document & Drawing Verification", "ডকুমেন্ট ও ড্রয়িং ভেরিফিকেশন")}
        description={tr(
          "Verify records by the reference ID on drawings, quotations, bills and plans issued by HF Design & Engineering Solutions.",
          "HF Design & Engineering Solutions কর্তৃক ইস্যুকৃত ড্রয়িং, কোটেশন, বিল ও প্ল্যানের রেফারেন্স আইডি দিয়ে রেকর্ড যাচাই করুন।"
        )}
      />

      {/* Compact navy hero */}
      <section className="bg-[#0B2A4A] text-white">
        <div className="mx-auto max-w-3xl px-4 py-8 sm:py-10 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2A900]/40 bg-white/5 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#F2A900]">
            <ShieldCheck className="h-3.5 w-3.5" /> {tr("Document Verification", "ডকুমেন্ট যাচাই")}
          </span>
          <h1 className="mt-3 font-heading text-2xl font-black tracking-tight sm:text-3xl">
            {tr("Document & Drawing Verification", "ডকুমেন্ট ও ড্রয়িং ভেরিফিকেশন")}
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-[13px] leading-relaxed text-slate-300">
            {tr(
              "Enter the reference ID from your drawing, quotation, bill, money receipt or engineering report — if it matches, that record will be shown; if not, we will clearly say “not found”.",
              "আপনার ড্রয়িং, কোটেশন, বিল, মানি রিসিট বা ইঞ্জিনিয়ারিং রিপোর্টের রেফারেন্স আইডি দিন — মিল থাকলে সেই রেকর্ডের তথ্য দেখানো হবে, মিল না থাকলে স্পষ্টভাবে “পাওয়া যায়নি” জানানো হবে।"
            )}
          </p>
        </div>
      </section>

      <div className="mx-auto -mt-5 max-w-xl px-4">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-lg sm:p-6">
          <form onSubmit={handleVerify} noValidate className="space-y-3">
            <label
              htmlFor="verify-ref"
              className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-foreground"
            >
              <FileText className="h-3.5 w-3.5 text-[#B97E00] dark:text-[#F2A900]" />
              {tr("Document Reference ID", "ডকুমেন্ট রেফারেন্স আইডি")}
              <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted-foreground" />
              <Input
                id="verify-ref"
                className="h-12 bg-background pl-11 font-mono text-base uppercase tracking-wide"
                placeholder={tr("e.g. HF-20261101-0001", "যেমন: HF-20261101-0001")}
                value={docId}
                onChange={(e) => {
                  setDocId(e.target.value);
                  if (error) setError("");
                }}
                autoComplete="off"
                autoCapitalize="characters"
                aria-invalid={!!error}
                aria-describedby={error ? "verify-ref-error" : "verify-ref-hint"}
              />
            </div>
            {error ? (
              <p
                id="verify-ref-error"
                role="alert"
                className="flex items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" /> {error}
              </p>
            ) : (
              <p id="verify-ref-hint" className="text-[11px] text-muted-foreground">
                {tr("Type the reference number printed on the document or seal, exactly as shown.", "নথির উপরে বা সিলে ছাপা রেফারেন্স নম্বরটি হুবহু লিখুন।")}
              </p>
            )}
            <Button
              type="submit"
              className="h-11 w-full gap-2 bg-[#F2A900] text-base font-black text-[#0B2A4A] shadow-sm hover:bg-[#d89600]"
            >
              {tr("Verify", "যাচাই করুন")} <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <div className="mt-5 border-t border-border pt-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              {tr("Records we check", "যে রেকর্ডগুলো খোঁজা হয়")}
            </p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {RECORD_TYPES.map((t) => (
                <li
                  key={t.en}
                  className="rounded-full border border-border bg-muted/50 px-2.5 py-1 text-[11px] font-semibold text-foreground"
                >
                  {tr(t.en, t.bn)}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
              {tr(
                "A record is shown only when the reference ID matches exactly. If there is no match, the document is not called verified.",
                "শুধু হুবহু রেফারেন্স আইডি মিললেই রেকর্ড দেখানো হয়। কোনো মিল না পাওয়া গেলে নথিটিকে যাচাইকৃত বলা হয় না।"
              )}
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <Link
            href="/track-plan"
            className="flex items-center gap-2.5 rounded-2xl border border-border bg-card px-4 py-3 text-xs font-bold text-foreground shadow-xs transition-colors hover:border-[#F2A900]/60"
          >
            <Route className="h-4 w-4 shrink-0 text-[#B97E00] dark:text-[#F2A900]" />
            {tr("Check file status — Plan Tracker", "ফাইল স্ট্যাটাস দেখুন — প্ল্যান ট্র্যাকার")}
          </Link>
          <a
            href={`https://wa.me/8801778506500?text=${encodeURIComponent(
              tr(
                "Hello HF Engineering, I need help verifying a document reference ID.",
                "আসসালামু আলাইকুম HF Engineering, ডকুমেন্টের রেফারেন্স আইডি যাচাইয়ে সাহায্য দরকার।"
              )
            )}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2.5 rounded-2xl border border-border bg-card px-4 py-3 text-xs font-bold text-foreground shadow-xs transition-colors hover:border-[#F2A900]/60"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-[#12805c]" />
            {tr("Cannot find the ID? Message on WhatsApp", "আইডি খুঁজে পাচ্ছেন না? WhatsApp করুন")}
          </a>
        </div>
      </div>
      <InternalLinkSection title="Helpful pages" titleBn="দরকারি পেজ" links={CLIENT_HELP_LINKS} />
    </div>
  );
}
