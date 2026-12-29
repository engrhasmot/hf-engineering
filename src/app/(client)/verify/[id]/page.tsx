"use client";

import { use, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  ArrowLeft,
  Share2,
  FileX,
  AlertTriangle,
  Loader2,
  RotateCcw,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { bn as bnLocale } from "date-fns/locale";
import { toast } from "sonner";
import SEOHead from "@/components/shared/SEOHead";
import { useLanguage } from "@/context/LanguageContext";

interface VerifyRecord {
  verified: true;
  documentType?: string;
  documentId?: string;
  title?: string;
  clientName?: string;
  location?: string;
  serviceType?: string;
  totalAmount?: number;
  paidAmount?: number;
  issueDate?: string;
  status?: string;
  authority?: string;
}

// Three honest, distinct outcomes. A server/network problem is an error —
// it is never presented as "document not found" or "invalid".
type State =
  | { kind: "loading" }
  | { kind: "verified"; record: VerifyRecord }
  | { kind: "notfound" }
  | { kind: "error" };

const money = (v: unknown, locale: "en" | "bn"): string | null =>
  typeof v === "number" && Number.isFinite(v)
    ? `৳${Math.round(v).toLocaleString(locale === "bn" ? "bn-BD" : "en-IN")}`
    : null;

function Row({ label, value, mono }: { label: string; value?: string | null; mono?: boolean }) {
  if (!value) return null;
  return (
    <div className="flex items-start justify-between gap-4 py-2">
      <span className="shrink-0 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <span
        className={`text-right text-[13px] font-semibold text-foreground ${mono ? "font-mono" : ""}`}
      >
        {value}
      </span>
    </div>
  );
}

export default function DocumentVerificationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { tr } = useLanguage();
  const { id } = use(params);
  const [state, setState] = useState<State>({ kind: "loading" });

  const lookup = useCallback(async () => {
    setState({ kind: "loading" });
    try {
      const res = await fetch(`/api/verify/${encodeURIComponent(id)}`, {
        cache: "no-store",
      });
      const json = await res.json().catch(() => null);
      if (res.ok && json?.verified) {
        setState({ kind: "verified", record: json as VerifyRecord });
      } else if (res.status === 404) {
        setState({ kind: "notfound" });
      } else {
        setState({ kind: "error" });
      }
    } catch {
      setState({ kind: "error" });
    }
  }, [id]);

  useEffect(() => {
    lookup();
  }, [lookup]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success(tr("Verification link copied!", "ভেরিফিকেশন লিংক কপি করা হয়েছে!"));
    } catch {
      toast.error(tr("Could not copy the link — copy it from the browser address bar.", "লিংক কপি করা যায়নি — ব্রাউজারের ঠিকানা থেকে কপি করুন।"));
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-background pb-16">
      <SEOHead
        title={tr(`Verification - ${id}`, `যাচাই - ${id}`)}
        description={tr(
          "Document record verification for HF Design & Engineering Solutions.",
          "এইচএফ ডিজাইন অ্যান্ড ইঞ্জিনিয়ারিং সলিউশনস-এর ডকুমেন্ট রেকর্ড যাচাই।"
        )}
      />
      <div className="mx-auto max-w-2xl px-4 pt-5">
        <div className="flex items-center justify-between gap-2">
          <Link href="/verify">
            <Button variant="ghost" size="sm" className="gap-1.5 text-xs font-bold">
              <ArrowLeft className="h-4 w-4" /> {tr("Check another document", "অন্য ডকুমেন্ট খুঁজুন")}
            </Button>
          </Link>
          {state.kind === "verified" && (
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 bg-card text-xs font-bold"
              onClick={copyLink}
            >
              <Share2 className="h-3.5 w-3.5" /> {tr("Copy share link", "শেয়ার লিংক কপি")}
            </Button>
          )}
        </div>

        <div className="mt-4">
          {state.kind === "loading" && (
            <div
              className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card px-6 py-16 text-center shadow-sm"
              aria-live="polite"
            >
              <Loader2 className="h-9 w-9 animate-spin text-[#B97E00] dark:text-[#F2A900]" />
              <p className="text-sm font-semibold text-muted-foreground">
                {tr("Verifying reference ID", "রেফারেন্স আইডি")} <span className="font-mono text-foreground">{id}</span>{tr("…", " যাচাই করা হচ্ছে…")}
              </p>
            </div>
          )}

          {state.kind === "notfound" && (
            <div className="rounded-2xl border-2 border-dashed border-border bg-card px-6 py-10 text-center shadow-sm">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400">
                <FileX className="h-7 w-7" />
              </div>
              <h1 className="mt-4 font-heading text-xl font-black text-foreground">
                {tr("Document record not found", "ডকুমেন্ট রেকর্ড পাওয়া যায়নি")}
              </h1>
              <p className="mx-auto mt-2 max-w-sm text-[13px] leading-relaxed text-muted-foreground">
                {tr("No record was found for reference ID ", "রেফারেন্স আইডি ")}
                <strong className="font-mono text-foreground">{id}</strong>
                {tr(
                  ". Check the ID against the number printed on the document, exactly, and try again.",
                  " দিয়ে কোনো রেকর্ড পাওয়া যায়নি। আইডিটি নথিতে ছাপা নম্বরের সঙ্গে হুবহু মিলিয়ে আবার চেষ্টা করুন।"
                )}
              </p>
              <div className="mt-5 flex flex-col justify-center gap-2 sm:flex-row">
                <Link href="/verify">
                  <Button className="w-full bg-[#0B2A4A] text-xs font-bold text-white hover:bg-[#123a63] sm:w-auto">
                    {tr("Enter the reference ID again", "পুনরায় রেফারেন্স আইডি লিখুন")}
                  </Button>
                </Link>
                <a
                  href={`https://wa.me/8801778506500?text=${encodeURIComponent(
                    tr(
                      `Hello HF Engineering, I could not verify document reference ${id}. Please help.`,
                      `আসসালামু আলাইকুম HF Engineering, ${id} রেফারেন্সের ডকুমেন্ট যাচাই করতে পারিনি। সাহায্য করুন।`
                    )
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Button variant="outline" className="w-full gap-1.5 text-xs font-bold sm:w-auto">
                    <MessageCircle className="h-3.5 w-3.5 text-[#12805c]" /> {tr("Ask on WhatsApp", "WhatsApp-এ জিজ্ঞাসা")}
                  </Button>
                </a>
              </div>
            </div>
          )}

          {state.kind === "error" && (
            <div className="rounded-2xl border border-amber-500/40 bg-amber-500/5 px-6 py-10 text-center shadow-sm">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400">
                <AlertTriangle className="h-7 w-7" />
              </div>
              <h1 className="mt-4 font-heading text-xl font-black text-foreground">
                {tr("Could not verify", "যাচাই করা যায়নি")}
              </h1>
              <p className="mx-auto mt-2 max-w-sm text-[13px] leading-relaxed text-muted-foreground">
                {tr(
                  "A server or connection problem is stopping this record from showing right now. That does not mean the document does not exist or is invalid. Please try again in a moment.",
                  "সার্ভার বা সংযোগের সমস্যায় রেকর্ডটি এখন দেখা যাচ্ছে না। এর মানে ডকুমেন্টটি নেই বা অবৈধ — এমন নয়। একটু পরে আবার চেষ্টা করুন।"
                )}
              </p>
              <Button
                onClick={lookup}
                className="mt-5 gap-1.5 bg-[#F2A900] text-xs font-black text-[#0B2A4A] hover:bg-[#d89600]"
              >
                <RotateCcw className="h-3.5 w-3.5" /> {tr("Try again", "আবার চেষ্টা করুন")}
              </Button>
            </div>
          )}

          {state.kind === "verified" && (
            <VerifiedCard record={state.record} fallbackId={id} />
          )}
        </div>
      </div>
    </div>
  );
}

function VerifiedCard({ record, fallbackId }: { record: VerifyRecord; fallbackId: string }) {
  const { locale, tr } = useLanguage();
  const total = money(record.totalAmount, locale);
  const paid = money(record.paidAmount, locale);
  const issueDate = record.issueDate
    ? (() => {
        const d = new Date(record.issueDate);
        return Number.isNaN(d.getTime())
          ? null
          : format(d, "dd MMMM yyyy", locale === "bn" ? { locale: bnLocale } : undefined);
      })()
    : null;

  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
      {/* Navy verified band — shown only when the API returned verified:true */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0B2A4A] px-5 py-4 text-white">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F2A900] text-[#0B2A4A]">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <h1 className="font-heading text-base font-black uppercase tracking-wide">
              {tr("Record Verified", "রেকর্ড যাচাইকৃত")}
            </h1>
            <p className="text-[11px] text-slate-300">
              {record.authority || tr("HF Design & Engineering Solutions", "এইচএফ ডিজাইন অ্যান্ড ইঞ্জিনিয়ারিং সলিউশনস")}
            </p>
          </div>
        </div>
        {record.status && (
          <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#F2A900]">
            {record.status}
          </span>
        )}
      </div>

      <div className="px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3.5 border-b border-border pb-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo.png"
            alt={tr("HF Design & Engineering Solutions logo", "এইচএফ ডিজাইন অ্যান্ড ইঞ্জিনিয়ারিং সলিউশনস লোগো")}
            className="h-12 w-12 shrink-0 object-contain"
          />
          <div className="min-w-0">
            <p className="font-heading text-[15px] font-black leading-tight text-foreground">
              {tr("HF Design & Engineering Solutions", "এইচএফ ডিজাইন অ্যান্ড ইঞ্জিনিয়ারিং সলিউশনস")}
            </p>
            <p className="text-[11px] font-semibold text-muted-foreground">
              {tr(
                "Civil Engineering · Structural Design · Plan Submission Support",
                "সিভিল ইঞ্জিনিয়ারিং · স্ট্রাকচারাল ডিজাইন · প্ল্যান জমা দেওয়ার সহায়তা"
              )}
            </p>
          </div>
        </div>

        <div className="divide-y divide-border/70">
          <Row label={tr("Document Reference", "ডকুমেন্ট রেফারেন্স")} value={record.documentId || fallbackId} mono />
          <Row label={tr("Classification", "শ্রেণিবিভাগ")} value={record.documentType} />
          <Row label={tr("Project Title", "প্রজেক্টের শিরোনাম")} value={record.title} />
          <Row label={tr("Client Name", "ক্লায়েন্টের নাম")} value={record.clientName} />
          <Row label={tr("Location", "অবস্থান")} value={record.location} />
          <Row label={tr("Service", "সেবা")} value={record.serviceType} />
          <Row label={tr("Issue / Recorded Date", "ইস্যু / রেকর্ডের তারিখ")} value={issueDate} />
          <Row label={tr("Record Status", "রেকর্ডের অবস্থা")} value={record.status} />
          <Row label={tr("Total Amount", "মোট পরিমাণ")} value={total} mono />
          <Row label={tr("Paid Amount", "পরিশোধিত পরিমাণ")} value={paid} mono />
        </div>

        {/* Signatory: Founder only, per approved demo. The API designation
            string is intentionally not displayed. */}
        <div className="mt-4 flex items-center gap-3.5 rounded-xl border border-[#F2A900]/40 bg-[#F2A900]/5 px-4 py-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B2A4A] font-heading text-sm font-black text-[#F2A900]">
            HF
          </span>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              {tr("Document Signatory", "ডকুমেন্ট স্বাক্ষরকারী")}
            </p>
            <p className="text-sm font-black text-foreground">
              Engr. Md. Hasmot Ali{" "}
              <span className="font-bold text-[#B97E00] dark:text-[#F2A900]">— {tr("Founder", "প্রতিষ্ঠাতা")}</span>
            </p>
            <p className="text-[11px] text-muted-foreground">
              {tr("HF Design & Engineering Solutions", "এইচএফ ডিজাইন অ্যান্ড ইঞ্জিনিয়ারিং সলিউশনস")}
            </p>
          </div>
        </div>

        <p className="pt-4 text-center text-[11px] leading-relaxed text-muted-foreground">
          {tr(
            "This page shows that the record for the reference ID above exists in the records of HF Design & Engineering Solutions. If you have questions about the document contents, contact us with the reference ID.",
            "এই পেজটি দেখায় যে উপরের রেফারেন্স আইডির রেকর্ড HF Design & Engineering Solutions-এর রেকর্ডে রয়েছে। নথির বিষয়বস্তু নিয়ে প্রশ্ন থাকলে রেফারেন্স আইডিসহ যোগাযোগ করুন।"
          )}
        </p>
      </div>
    </article>
  );
}
