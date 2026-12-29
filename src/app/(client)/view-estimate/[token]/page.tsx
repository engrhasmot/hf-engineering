"use client";

import { useCallback, useEffect, useMemo, useState, use } from "react";
import Link from "next/link";
import {
  Download,
  Printer,
  CheckCircle2,
  AlertCircle,
  Building2,
  MapPin,
  Calendar,
  Layers,
  ShieldCheck,
  FileText,
  Search,
  MessageSquare,
  Clock,
  RotateCcw,
  X,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { useLanguage } from "@/context/LanguageContext";

interface BoqItem {
  itemCode?: string;
  category?: string;
  description?: string;
  unit?: string;
  quantity?: number;
  unitRate?: number;
  amount?: number;
}

interface Estimate {
  company?: { name?: string };
  estimateNumber?: string;
  projectName?: string;
  clientName?: string;
  location?: string;
  revision?: number;
  status?: string;
  clientStatus?: string;
  clientAcceptedAt?: string;
  validityDate?: string;
  createdAt?: string;
  inputs?: {
    buildingType?: string;
    floors?: number;
    totalBuiltUpArea?: number;
    unitType?: string;
    foundationType?: string;
    structuralSpecs?: { concreteGrade?: string; rebarGrade?: string };
  };
  financials?: {
    grandTotalCost?: number;
    costPerSqFt?: number;
    categoryTotals?: { category: string; cost: number; percentage: number }[];
  };
  boqItems?: BoqItem[];
  assumptions?: string[];
  exclusions?: string[];
  notes?: string;
}

// Distinct outcomes: a missing link is not the same as a server problem,
// and an expired estimate is shown (not hidden) with actions closed.
type LoadState =
  | { kind: "loading" }
  | { kind: "ready"; estimate: Estimate; fetchedAt: number }
  | { kind: "notfound" }
  | { kind: "error" };

type Locale = "en" | "bn";
const numLocale = (locale: Locale) => (locale === "bn" ? "bn-BD" : "en-IN");

const taka = (v: unknown, locale: Locale): string =>
  typeof v === "number" && Number.isFinite(v)
    ? `৳${Math.round(v).toLocaleString(numLocale(locale))}`
    : "—";

const fmtDate = (v: string | undefined, locale: Locale): string | null => {
  if (!v) return null;
  const d = new Date(v);
  return Number.isNaN(d.getTime())
    ? null
    : d.toLocaleDateString(locale === "bn" ? "bn-BD" : "en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
};

const STATUS_BN: Record<string, string> = {
  accepted: "গৃহীত",
  revision_requested: "সংশোধনের অনুরোধ করা হয়েছে",
  pending: "অপেক্ষমাণ",
  draft: "খসড়া",
  sent: "পাঠানো হয়েছে",
  expired: "মেয়াদ শেষ",
  awaiting_decision: "সিদ্ধান্তের অপেক্ষায়",
  in_review: "পর্যালোচনাধীন",
};

const prettyStatus = (s: string | undefined, locale: Locale): string => {
  if (!s) return "";
  if (locale === "bn" && STATUS_BN[s]) return STATUS_BN[s];
  return s.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
};

export default function ClientEstimateViewPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { locale, tr } = useLanguage();
  const { token } = use(params);
  const encToken = encodeURIComponent(token);

  const [state, setState] = useState<LoadState>({ kind: "loading" });
  const [boqSearch, setBoqSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [acceptOpen, setAcceptOpen] = useState(false);
  const [revisionOpen, setRevisionOpen] = useState(false);
  const [clientNotes, setClientNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchEstimate = useCallback(async () => {
    try {
      const res = await fetch(`/api/estimate-portal/${encToken}`, { cache: "no-store" });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.success && data.data) {
        setState({ kind: "ready", estimate: data.data as Estimate, fetchedAt: Date.now() });
      } else if (res.status === 404) {
        setState({ kind: "notfound" });
      } else {
        setState({ kind: "error" });
      }
    } catch {
      setState({ kind: "error" });
    }
  }, [encToken]);

  useEffect(() => {
    fetchEstimate();
  }, [fetchEstimate]);

  const submitAction = async (action: "accept" | "request_revision") => {
    if (action === "request_revision" && !clientNotes.trim()) {
      toast.error(tr("Please describe what revisions you require.", "কী সংশোধন দরকার তা লিখুন।"));
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/estimate-portal/${encToken}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, notes: clientNotes }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.success) {
        toast.success(
          action === "accept"
            ? tr("Proposal accepted — thank you!", "প্রস্তাব গৃহীত হয়েছে — ধন্যবাদ!")
            : tr("Revision request received.", "সংশোধনের অনুরোধ পাওয়া গেছে।")
        );
        setAcceptOpen(false);
        setRevisionOpen(false);
        setClientNotes("");
        await fetchEstimate();
      } else if (res.status === 410) {
        toast.error(tr("This estimate has expired. Please ask us for an updated estimate.", "এই হিসাবের মেয়াদ শেষ হয়ে গেছে। হালনাগাদ হিসাব চেয়ে নিন।"));
        setAcceptOpen(false);
        setRevisionOpen(false);
        await fetchEstimate();
      } else {
        toast.error(data?.error || tr("Submission failed. Please try again.", "জমা দেওয়া যায়নি। আবার চেষ্টা করুন।"));
      }
    } catch {
      toast.error(tr("Submission failed — please check your connection and try again.", "জমা দেওয়া যায়নি — সংযোগ যাচাই করে আবার চেষ্টা করুন।"));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (state.kind === "loading") {
    return (
      <div className="bg-slate-50 dark:bg-background px-4 py-10 pb-16" aria-live="polite">
        <div className="mx-auto max-w-3xl space-y-3">
          <div className="flex items-center gap-3 rounded-2xl bg-[#0B2A4A] px-5 py-4 text-white">
            <span className="h-8 w-8 animate-spin rounded-full border-[3px] border-[#F2A900] border-t-transparent" />
            <div>
              <p className="font-heading text-sm font-black">{tr("Loading your estimate…", "আপনার হিসাব লোড হচ্ছে…")}</p>
              <p className="text-[11px] text-slate-300">
                {tr("HF Design & Engineering Solutions", "এইচএফ ডিজাইন অ্যান্ড ইঞ্জিনিয়ারিং সলিউশনস")}
              </p>
            </div>
          </div>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="animate-pulse rounded-2xl border border-border bg-card px-5 py-6"
            >
              <div className="h-3 w-1/3 rounded bg-muted" />
              <div className="mt-3 h-3 w-2/3 rounded bg-muted" />
              <div className="mt-2 h-3 w-1/2 rounded bg-muted" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (state.kind === "notfound" || state.kind === "error") {
    const notFound = state.kind === "notfound";
    return (
      <div className="bg-slate-50 dark:bg-background px-4 py-12 pb-16">
        <div className="mx-auto max-w-md rounded-2xl border border-border bg-card px-6 py-10 text-center shadow-md">
          <div
            className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full ${
              notFound
                ? "bg-rose-500/10 text-rose-600 dark:text-rose-400"
                : "bg-amber-500/15 text-amber-600 dark:text-amber-400"
            }`}
          >
            <AlertCircle className="h-7 w-7" />
          </div>
          <h1 className="mt-4 font-heading text-xl font-black text-foreground">
            {notFound ? tr("Estimate not available", "হিসাবটি পাওয়া যাচ্ছে না") : tr("Estimate could not be loaded", "হিসাবটি লোড করা যায়নি")}
          </h1>
          <p className="mx-auto mt-2 max-w-sm text-[13px] leading-relaxed text-muted-foreground">
            {notFound
              ? tr(
                  "This link may be incorrect, or the estimate may have been removed. Please check the full link you received, or ask us to send it again.",
                  "লিংকটি ভুল হতে পারে, অথবা হিসাবটি সরিয়ে ফেলা হয়ে থাকতে পারে। পাওয়া সম্পূর্ণ লিংকটি যাচাই করুন, অথবা আবার পাঠাতে বলুন।"
                )
              : tr(
                  "A server or connection problem stopped this estimate from loading. That does not mean the link is wrong — please try again in a moment.",
                  "সার্ভার বা সংযোগের সমস্যায় হিসাবটি লোড হয়নি। এর মানে লিংকটি ভুল — এমন নয়। একটু পরে আবার চেষ্টা করুন।"
                )}
          </p>
          <div className="mt-5 flex flex-col justify-center gap-2 sm:flex-row">
            {!notFound && (
              <Button
                onClick={() => {
                  setState({ kind: "loading" });
                  fetchEstimate();
                }}
                className="gap-1.5 bg-[#F2A900] text-xs font-black text-[#0B2A4A] hover:bg-[#d89600]"
              >
                <RotateCcw className="h-3.5 w-3.5" /> {tr("Try again", "আবার চেষ্টা করুন")}
              </Button>
            )}
            <a
              href={`https://wa.me/8801778506500?text=${encodeURIComponent(
                tr(
                  "Hello HF Engineering, my estimate link is not opening. Please send it again.",
                  "আসসালামু আলাইকুম HF Engineering, আমার হিসাবের লিংকটি খুলছে না। আবার পাঠান।"
                )
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              <Button variant="outline" className="w-full gap-1.5 text-xs font-bold sm:w-auto">
                <MessageSquare className="h-3.5 w-3.5 text-[#12805c]" /> {tr("Ask on WhatsApp", "WhatsApp-এ জিজ্ঞাসা করুন")}
              </Button>
            </a>
            <Link href="/">
              <Button variant="ghost" className="w-full text-xs font-bold sm:w-auto">
                {tr("Go to home page", "হোম পেজে যান")}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const estimate = state.estimate;
  return (
    <EstimateDocument
      estimate={estimate}
      fetchedAt={state.fetchedAt}
      encToken={encToken}
      boqSearch={boqSearch}
      setBoqSearch={setBoqSearch}
      selectedCategory={selectedCategory}
      setSelectedCategory={setSelectedCategory}
      onAccept={() => setAcceptOpen(true)}
      onRevision={() => setRevisionOpen(true)}
      dialogs={
        <>
          <Dialog open={acceptOpen} onOpenChange={setAcceptOpen}>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 font-heading text-base font-black text-foreground">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" /> {tr("Accept this estimate?", "এই হিসাবটি গ্রহণ করবেন?")}
                </DialogTitle>
                <DialogDescription className="text-xs leading-relaxed">
                  {tr(
                    "Accepting records your decision and the date on this estimate",
                    "গ্রহণ করলে এই হিসাবে আপনার সিদ্ধান্ত ও তারিখ লিপিবদ্ধ হবে"
                  )}
                  {estimate.projectName ? (
                    <>
                      {tr(" for ", " — ")}
                      <strong>{estimate.projectName}</strong>
                    </>
                  ) : null}{" "}
                  ({tr("total estimate", "মোট হিসাব")}{" "}
                  <strong>{taka(estimate.financials?.grandTotalCost, locale)}</strong>
                  {tr(
                    "). It is not a fixed-price contract — final cost is confirmed after final drawings, site check and scope agreement.",
                    ")। এটি নির্দিষ্ট দামের চুক্তি নয় — চূড়ান্ত ড্রয়িং, সাইট যাচাই ও কাজের পরিধি ঠিক হওয়ার পর চূড়ান্ত খরচ নিশ্চিত করা হবে।"
                  )}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-1.5 py-1">
                <label htmlFor="accept-notes" className="text-xs font-bold text-foreground">
                  {tr("Additional notes (optional)", "অতিরিক্ত নোট (ঐচ্ছিক)")}
                </label>
                <textarea
                  id="accept-notes"
                  placeholder={tr("e.g. Please call me on Sunday to discuss the next step…", "যেমন: পরের ধাপ নিয়ে আলোচনার জন্য রবিবারে কল করুন…")}
                  value={clientNotes}
                  onChange={(e) => setClientNotes(e.target.value)}
                  className="min-h-[70px] w-full rounded-md border border-input bg-background p-2.5 text-xs leading-relaxed"
                />
              </div>
              <DialogFooter className="gap-2 sm:gap-0">
                <Button variant="ghost" size="sm" onClick={() => setAcceptOpen(false)} disabled={isSubmitting}>
                  {tr("Cancel", "বাতিল করুন")}
                </Button>
                <Button
                  size="sm"
                  onClick={() => submitAction("accept")}
                  disabled={isSubmitting}
                  className="bg-emerald-600 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  {isSubmitting ? tr("Confirming…", "নিশ্চিত করা হচ্ছে…") : tr("Confirm acceptance", "গ্রহণ নিশ্চিত করুন")}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={revisionOpen} onOpenChange={setRevisionOpen}>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 font-heading text-base font-black text-foreground">
                  <Clock className="h-5 w-5 text-[#B97E00] dark:text-[#F2A900]" /> {tr("Request a revision", "সংশোধনের অনুরোধ করুন")}
                </DialogTitle>
                <DialogDescription className="text-xs leading-relaxed">
                  {tr(
                    "Tell us what should change. A note is required so the estimate can be updated correctly.",
                    "কী বদলাতে হবে জানান। হিসাবটি ঠিকভাবে হালনাগাদ করতে নোট দেওয়া আবশ্যক।"
                  )}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-1.5 py-1">
                <label htmlFor="revision-notes" className="text-xs font-bold text-foreground">
                  {tr("Requested changes", "অনুরোধ করা পরিবর্তন")} <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="revision-notes"
                  placeholder={tr("e.g. Change floor finishes to 24×24 homogeneous tiles, and check whether 5 floors is possible instead of 4…", "যেমন: মেঝের ফিনিশ ২৪×২৪ হোমোজিনিয়াস টাইলস করুন, আর ৪ তলার বদলে ৫ তলা সম্ভব কিনা যাচাই করুন…")}
                  value={clientNotes}
                  onChange={(e) => setClientNotes(e.target.value)}
                  className="min-h-[100px] w-full rounded-md border border-input bg-background p-2.5 text-xs leading-relaxed"
                />
              </div>
              <DialogFooter className="gap-2 sm:gap-0">
                <Button variant="ghost" size="sm" onClick={() => setRevisionOpen(false)} disabled={isSubmitting}>
                  {tr("Cancel", "বাতিল করুন")}
                </Button>
                <Button
                  size="sm"
                  onClick={() => submitAction("request_revision")}
                  disabled={isSubmitting}
                  className="bg-[#0B2A4A] text-xs font-bold text-white hover:bg-[#123a63]"
                >
                  {isSubmitting ? tr("Submitting…", "পাঠানো হচ্ছে…") : tr("Send revision request", "সংশোধনের অনুরোধ পাঠান")}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </>
      }
    />
  );
}

function EstimateDocument({
  estimate,
  fetchedAt,
  encToken,
  boqSearch,
  setBoqSearch,
  selectedCategory,
  setSelectedCategory,
  onAccept,
  onRevision,
  dialogs,
}: {
  estimate: Estimate;
  fetchedAt: number;
  encToken: string;
  boqSearch: string;
  setBoqSearch: (v: string) => void;
  selectedCategory: string;
  setSelectedCategory: (v: string) => void;
  onAccept: () => void;
  onRevision: () => void;
  dialogs: React.ReactNode;
}) {
  const { locale, tr } = useLanguage();
  const accepted = estimate.clientStatus === "accepted";
  const revisionRequested = estimate.clientStatus === "revision_requested";
  const validity = estimate.validityDate ? new Date(estimate.validityDate) : null;
  const expired =
    !accepted && !!validity && !Number.isNaN(validity.getTime()) && validity.getTime() < fetchedAt;
  const canDecide = !accepted && !revisionRequested && !expired;

  const categories = useMemo(
    () => [
      "All",
      ...Array.from(
        new Set((estimate.boqItems || []).map((i) => String(i.category || "")).filter(Boolean))
      ),
    ],
    [estimate.boqItems]
  );

  const filteredBOQ = useMemo(() => {
    const q = boqSearch.trim().toLowerCase();
    return (estimate.boqItems || []).filter((item) => {
      const matchesCat = selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch =
        !q ||
        item.description?.toLowerCase().includes(q) ||
        item.itemCode?.toLowerCase().includes(q) ||
        item.category?.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [estimate.boqItems, boqSearch, selectedCategory]);

  const filteredTotal = filteredBOQ.reduce(
    (sum, i) => sum + (typeof i.amount === "number" ? i.amount : 0),
    0
  );
  const isFiltered = boqSearch.trim() !== "" || selectedCategory !== "All";

  const whatsappMessage = encodeURIComponent(
    tr(
      `Hello HF Engineering team, I am viewing the estimate (${estimate.estimateNumber || ""}) for "${estimate.projectName || ""}". I have some questions regarding the proposal.`,
      `আসসালামু আলাইকুম HF Engineering টিম, আমি "${estimate.projectName || ""}"-এর হিসাবটি (${estimate.estimateNumber || ""}) দেখছি। প্রস্তাবটি নিয়ে আমার কিছু প্রশ্ন আছে।`
    )
  );
  const pdfHref = `/api/estimate-portal/${encToken}/pdf`;
  const specs = estimate.inputs?.structuralSpecs;
  const hasSpecs = !!(specs?.concreteGrade || specs?.rebarGrade || estimate.inputs?.foundationType);
  const assumptions = (estimate.assumptions || []).filter(Boolean);
  const exclusions = (estimate.exclusions || []).filter(Boolean);
  const notes = estimate.notes?.trim();

  return (
    <div className="bg-slate-50 dark:bg-background pb-16 print:bg-white print:pb-0">
      {/* Compact navy action ribbon */}
      <div className="sticky top-[106px] lg:top-[100px] z-30 border-b border-[#F2A900]/30 bg-[#0B2A4A] text-white shadow-md print:hidden">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-2 text-xs">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#F2A900]" />
            <span className="truncate font-bold">
              {estimate.company?.name || tr("HF Design & Engineering Solutions", "এইচএফ ডিজাইন অ্যান্ড ইঞ্জিনিয়ারিং সলিউশনস")}
            </span>
            <span className="hidden shrink-0 text-slate-300 sm:inline">
              · {tr("Estimate link shared with you", "হিসাবের লিংক আপনার সঙ্গে শেয়ার করা হয়েছে")}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <a href={pdfHref} target="_blank" rel="noopener noreferrer">
              <Button
                size="sm"
                className="h-8 gap-1.5 bg-[#F2A900] text-xs font-black text-[#0B2A4A] hover:bg-[#d89600]"
              >
                <Download className="h-3.5 w-3.5" /> {tr("Download PDF", "PDF ডাউনলোড করুন")}
              </Button>
            </a>
            <Button
              size="sm"
              variant="outline"
              onClick={() => window.print()}
              className="h-8 gap-1.5 border-white/25 bg-white/10 text-xs font-bold text-white hover:bg-white/20 hover:text-white"
            >
              <Printer className="h-3.5 w-3.5" /> {tr("Print", "প্রিন্ট করুন")}
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-4 px-4 pt-5">
        {/* Honest estimate disclaimer */}
        <p className="flex items-start gap-2 rounded-xl border border-[#F2A900]/40 bg-[#F2A900]/5 px-4 py-2.5 text-[12px] leading-relaxed text-foreground">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B97E00] dark:text-[#F2A900]" />
          <span>
            <strong>{tr("Estimate only — not a fixed quotation.", "শুধু হিসাব — নির্দিষ্ট কোটেশন নয়।")}</strong>{" "}
            {tr(
              "Final cost depends on final drawings, site condition, material prices at the time of work, and confirmed scope.",
              "চূড়ান্ত খরচ নির্ভর করে চূড়ান্ত ড্রয়িং, সাইটের অবস্থা, কাজের সময়ের মালামালের দাম ও নিশ্চিত কাজের পরিধির ওপর।"
            )}
          </span>
        </p>

        {/* Status / decision banner */}
        {accepted ? (
          <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-4 text-emerald-900 dark:text-emerald-200">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                <CheckCircle2 className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-heading text-sm font-black sm:text-base">
                  {tr("Accepted — thank you", "গৃহীত হয়েছে — ধন্যবাদ")}
                </h2>
                <p className="text-xs opacity-90">
                  {tr("Your acceptance", "আপনার গ্রহণ")}
                  {fmtDate(estimate.clientAcceptedAt, locale)
                    ? tr(` on ${fmtDate(estimate.clientAcceptedAt, locale)}`, ` ${fmtDate(estimate.clientAcceptedAt, locale)} তারিখে`)
                    : ""}{" "}
                  {tr(
                    "is recorded on this estimate. We will contact you about the next step.",
                    "এই হিসাবে লিপিবদ্ধ আছে। পরের ধাপ নিয়ে আমরা যোগাযোগ করব।"
                  )}
                </p>
              </div>
            </div>
            <span className="rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-bold uppercase text-white">
              {tr("Accepted", "গৃহীত")}
            </span>
          </section>
        ) : revisionRequested ? (
          <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 px-5 py-4 text-amber-900 dark:text-amber-200">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-500 text-white">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-heading text-sm font-black sm:text-base">
                  {tr("Revision requested", "সংশোধনের অনুরোধ করা হয়েছে")}
                </h2>
                <p className="text-xs opacity-90">
                  {tr(
                    "Your notes are recorded on this estimate. An updated estimate will be shared on a new or revised link.",
                    "আপনার নোট এই হিসাবে লিপিবদ্ধ আছে। হালনাগাদ হিসাব নতুন বা সংশোধিত লিংকে শেয়ার করা হবে।"
                  )}
                </p>
              </div>
            </div>
            <span className="rounded-full bg-amber-500 px-3 py-1 text-[11px] font-bold uppercase text-white">
              {tr("In review", "পর্যালোচনাধীন")}
            </span>
          </section>
        ) : expired ? (
          <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/5 px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-600 text-white">
                <AlertCircle className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-heading text-sm font-black text-foreground sm:text-base">
                  {tr("This estimate has expired", "এই হিসাবের মেয়াদ শেষ হয়ে গেছে")}
                </h2>
                <p className="text-xs text-muted-foreground">
                  {tr("Its validity date", "এর মেয়াদের তারিখ")}
                  {fmtDate(estimate.validityDate, locale)
                    ? ` (${fmtDate(estimate.validityDate, locale)})`
                    : ""}{" "}
                  {tr(
                    "has passed, so prices may no longer hold. You can still read it below — please ask for an updated estimate before deciding.",
                    "পেরিয়ে গেছে, তাই দাম আর প্রযোজ্য নাও থাকতে পারে। নিচে এখনো পড়তে পারবেন — সিদ্ধান্তের আগে হালনাগাদ হিসাব চেয়ে নিন।"
                  )}
                </p>
              </div>
            </div>
            <a
              href={`https://wa.me/8801778506500?text=${encodeURIComponent(
                tr(
                  `Hello HF Engineering, my estimate (${estimate.estimateNumber || ""}) has expired. Please send an updated estimate.`,
                  `আসসালামু আলাইকুম HF Engineering, আমার হিসাবের (${estimate.estimateNumber || ""}) মেয়াদ শেষ হয়ে গেছে। হালনাগাদ হিসাব পাঠান।`
                )
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              <Button size="sm" className="gap-1.5 bg-[#12805c] text-xs font-bold text-white hover:bg-[#0e6b4d]">
                <MessageSquare className="h-3.5 w-3.5" /> {tr("Ask for updated estimate", "হালনাগাদ হিসাব চান")}
              </Button>
            </a>
          </section>
        ) : (
          <section className="flex flex-col gap-3 rounded-2xl border border-border bg-card px-5 py-4 shadow-sm sm:flex-row sm:items-center sm:justify-between print:hidden">
            <div>
              <span className="rounded bg-[#0B2A4A] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#F2A900]">
                {tr("Awaiting decision", "সিদ্ধান্তের অপেক্ষায়")}
              </span>
              <h2 className="mt-1.5 font-heading text-sm font-black text-foreground">
                {tr("Please review this estimate", "অনুগ্রহ করে হিসাবটি দেখুন")}
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {tr("Accept it, or send revision notes if something should change.", "গ্রহণ করুন, অথবা কিছু বদলাতে হলে সংশোধনের নোট পাঠান।")}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={onRevision} className="h-9 text-xs font-bold">
                {tr("Request revision", "সংশোধনের অনুরোধ করুন")}
              </Button>
              <Button
                size="sm"
                onClick={onAccept}
                className="h-9 gap-1.5 bg-emerald-600 text-xs font-bold text-white hover:bg-emerald-700"
              >
                <CheckCircle2 className="h-4 w-4" /> {tr("Accept estimate", "হিসাব গ্রহণ করুন")}
              </Button>
            </div>
          </section>
        )}

        {/* Document card */}
        <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-md">
          <header className="bg-[#0B2A4A] px-5 py-5 text-white sm:px-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-[#F2A900] px-2 py-0.5 text-[11px] font-black uppercase text-[#0B2A4A]">
                {tr("Estimate", "হিসাব")}
              </span>
              {estimate.estimateNumber && (
                <span className="font-mono text-xs text-slate-300">
                  {tr("Ref:", "রেফারেন্স:")} {estimate.estimateNumber}
                </span>
              )}
              {!!estimate.revision && estimate.revision > 0 && (
                <span className="rounded-full border border-[#F2A900]/50 px-2 py-0.5 text-[10px] font-bold text-[#F2A900]">
                  {tr("Rev", "সংশোধন")} {locale === "bn" ? estimate.revision.toLocaleString("bn-BD") : estimate.revision}
                </span>
              )}
              {(estimate.clientStatus || estimate.status) && (
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-200">
                  {tr("Status:", "অবস্থা:")} {prettyStatus(estimate.clientStatus || estimate.status, locale)}
                </span>
              )}
            </div>
            <h1 className="mt-2.5 font-heading text-xl font-black tracking-tight sm:text-2xl">
              {estimate.projectName || tr("Construction Estimate", "নির্মাণের হিসাব")}
            </h1>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-200">
              {estimate.clientName && (
                <span className="flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 text-[#F2A900]" /> {tr("Prepared for:", "যার জন্য তৈরি:")}{" "}
                  <strong className="text-white">{estimate.clientName}</strong>
                </span>
              )}
              {estimate.location && (
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#F2A900]" /> {estimate.location}
                </span>
              )}
              {fmtDate(estimate.createdAt, locale) && (
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#F2A900]" /> {tr("Date:", "তারিখ:")}{" "}
                  {fmtDate(estimate.createdAt, locale)}
                </span>
              )}
              {fmtDate(estimate.validityDate, locale) && (
                <span className={`flex items-center gap-1.5 font-semibold ${expired ? "text-rose-300" : "text-[#F2A900]"}`}>
                  <Clock className="h-3.5 w-3.5" /> {tr("Valid until:", "মেয়াদ পর্যন্ত:")}{" "}
                  {fmtDate(estimate.validityDate, locale)}
                  {expired ? tr(" (expired)", " (মেয়াদ শেষ)") : ""}
                </span>
              )}
            </div>
          </header>

          {/* Key metrics — only values saved with the estimate */}
          <div className="grid grid-cols-2 divide-border border-b border-border bg-muted/20 lg:grid-cols-4 lg:divide-x">
            <div className="border-b border-border p-4 lg:border-b-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                {tr("Built-up area", "নির্মিত এলাকা")}
              </p>
              <p className="mt-1 font-heading text-lg font-black text-foreground">
                {typeof estimate.inputs?.totalBuiltUpArea === "number" &&
                estimate.inputs.totalBuiltUpArea > 0
                  ? `${estimate.inputs.totalBuiltUpArea.toLocaleString(numLocale(locale))} ${estimate.inputs.unitType || tr("sqft", "বর্গফুট")}`
                  : "—"}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {estimate.inputs?.floors
                  ? tr(
                      `${estimate.inputs.floors} floor${estimate.inputs.floors > 1 ? "s" : ""}`,
                      `${estimate.inputs.floors.toLocaleString("bn-BD")} তলা`
                    )
                  : ""}
                {estimate.inputs?.buildingType ? ` · ${estimate.inputs.buildingType}` : ""}
              </p>
            </div>
            <div className="border-b border-border p-4 lg:border-b-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                {tr("Foundation", "ফাউন্ডেশন")}
              </p>
              <p className="mt-1 truncate text-[15px] font-bold text-foreground">
                {estimate.inputs?.foundationType || "—"}
              </p>
              <p className="text-[11px] text-muted-foreground">{tr("As entered in estimate", "হিসাবে যেভাবে দেওয়া আছে")}</p>
            </div>
            <div className="p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                {tr("Rate / sqft", "দর / বর্গফুট")}
              </p>
              <p className="mt-1 font-heading text-lg font-black text-foreground">
                {taka(estimate.financials?.costPerSqFt, locale)}
              </p>
              <p className="text-[11px] text-muted-foreground">{tr("Estimated rate", "আনুমানিক দর")}</p>
            </div>
            <div className="bg-[#F2A900]/5 p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#8a6100] dark:text-[#F2A900]">
                {tr("Total estimate", "মোট হিসাব")}
              </p>
              <p className="mt-1 font-heading text-xl font-black text-[#0B2A4A] dark:text-[#F2A900]">
                {taka(estimate.financials?.grandTotalCost, locale)}
              </p>
              <p className="text-[11px] text-muted-foreground">{tr("See BOQ below", "নিচে BOQ দেখুন")}</p>
            </div>
          </div>

          <div className="space-y-6 px-5 py-5 sm:px-6">
            {/* Category totals */}
            {!!estimate.financials?.categoryTotals?.length && (
              <section>
                <h2 className="flex items-center gap-2 font-heading text-sm font-black text-foreground">
                  <Layers className="h-4 w-4 text-[#B97E00] dark:text-[#F2A900]" />{" "}
                  {tr("Cost by work package", "কাজের প্যাকেজ অনুযায়ী খরচ")}
                </h2>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {tr("Share of the total estimate, from the saved category totals.", "সংরক্ষিত ক্যাটাগরি মোট থেকে মোট হিসাবের অংশ।")}
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {estimate.financials.categoryTotals.map((cat, idx) => (
                    <div
                      key={`${cat.category}-${idx}`}
                      className="rounded-xl border border-border bg-muted/30 p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="truncate font-bold text-foreground">{cat.category}</span>
                        <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                          {locale === "bn" ? cat.percentage.toLocaleString("bn-BD") : cat.percentage}%
                        </span>
                      </div>
                      <p className="mt-1 font-heading text-base font-black text-foreground">
                        {taka(cat.cost, locale)}
                      </p>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-[#0B2A4A] dark:bg-[#F2A900]"
                          style={{
                            width: `${Math.min(100, Math.max(0, cat.percentage || 0))}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* BOQ */}
            <section className="border-t border-border pt-5">
              <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <h2 className="flex items-center gap-2 font-heading text-sm font-black text-foreground">
                    <FileText className="h-4 w-4 text-[#B97E00] dark:text-[#F2A900]" />{" "}
                    {tr("Bill of Quantities (BOQ)", "পরিমাণের তালিকা (BOQ)")}
                  </h2>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {tr(
                      "Search or filter by category. Quantities and rates are those saved with this estimate.",
                      "খুঁজুন অথবা ক্যাটাগরি অনুযায়ী ফিল্টার করুন। পরিমাণ ও দর এই হিসাবের সঙ্গে সংরক্ষিতগুলোই।"
                    )}
                  </p>
                </div>
                <div className="flex flex-col gap-2 print:hidden sm:flex-row sm:items-center">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder={tr("Search items…", "আইটেম খুঁজুন…")}
                      aria-label={tr("Search BOQ items", "BOQ আইটেম খুঁজুন")}
                      value={boqSearch}
                      onChange={(e) => setBoqSearch(e.target.value)}
                      className="h-9 w-full bg-background pl-8 pr-8 text-xs sm:w-52"
                    />
                    {boqSearch && (
                      <button
                        type="button"
                        aria-label={tr("Clear BOQ search", "BOQ খোঁজা মুছে ফেলুন")}
                        onClick={() => setBoqSearch("")}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  <select
                    aria-label={tr("Filter BOQ by category", "ক্যাটাগরি অনুযায়ী BOQ ফিল্টার করুন")}
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="h-9 rounded-md border border-input bg-background px-2 text-xs font-medium"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c === "All" ? tr("All categories", "সব ক্যাটাগরি") : c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <p className="mt-2.5 text-[11px] text-muted-foreground" aria-live="polite">
                {tr(
                  `Showing ${filteredBOQ.length} of ${(estimate.boqItems || []).length} items`,
                  `${filteredBOQ.length.toLocaleString("bn-BD")}টির মধ্যে ${(estimate.boqItems || []).length.toLocaleString("bn-BD")}টি আইটেম দেখানো হচ্ছে`
                )}
                {isFiltered
                  ? tr(` · filtered total ${taka(filteredTotal, locale)}`, ` · ফিল্টার করা মোট ${taka(filteredTotal, locale)}`)
                  : ""}
              </p>

              {/* Desktop / print table */}
              <div className="mt-2 hidden overflow-hidden rounded-xl border border-border md:block print:block">
                <div className="max-h-[480px] overflow-auto print:max-h-none print:overflow-visible">
                  <table className="w-full text-left text-xs">
                    <thead className="sticky top-0 z-10 border-b border-border bg-muted/80 text-[10px] font-bold uppercase text-muted-foreground backdrop-blur">
                      <tr>
                        <th className="p-3">{tr("Code", "কোড")}</th>
                        <th className="p-3">{tr("Category", "ক্যাটাগরি")}</th>
                        <th className="p-3">{tr("Description", "বিবরণ")}</th>
                        <th className="p-3 text-center">{tr("Unit", "একক")}</th>
                        <th className="p-3 text-right">{tr("Qty", "পরিমাণ")}</th>
                        <th className="p-3 text-right">{tr("Rate ৳", "দর ৳")}</th>
                        <th className="p-3 text-right">{tr("Amount ৳", "পরিমাণ ৳")}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {filteredBOQ.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="p-8 text-center text-muted-foreground">
                            {tr("No BOQ item matches. Clear the search or choose All categories.", "কোনো BOQ আইটেম মেলেনি। খোঁজা মুছে ফেলুন অথবা সব ক্যাটাগরি বেছে নিন।")}
                          </td>
                        </tr>
                      ) : (
                        filteredBOQ.map((item, i) => (
                          <tr key={`${item.itemCode || "item"}-${i}`} className="hover:bg-muted/20">
                            <td className="p-3 font-mono font-bold text-[#8a6100] dark:text-[#F2A900]">
                              {item.itemCode || "—"}
                            </td>
                            <td className="p-3 font-medium text-muted-foreground">
                              {item.category || "—"}
                            </td>
                            <td className="max-w-sm p-3 font-semibold text-foreground">
                              {item.description || "—"}
                            </td>
                            <td className="p-3 text-center font-mono uppercase text-muted-foreground">
                              {item.unit || "—"}
                            </td>
                            <td className="p-3 text-right font-mono font-bold text-foreground">
                              {typeof item.quantity === "number"
                                ? item.quantity.toLocaleString(numLocale(locale), { maximumFractionDigits: 2 })
                                : "—"}
                            </td>
                            <td className="p-3 text-right font-mono text-muted-foreground">
                              {typeof item.unitRate === "number"
                                ? item.unitRate.toLocaleString(numLocale(locale))
                                : "—"}
                            </td>
                            <td className="p-3 text-right font-mono font-bold text-foreground">
                              {typeof item.amount === "number"
                                ? Math.round(item.amount).toLocaleString(numLocale(locale))
                                : "—"}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                    <tfoot className="border-t-2 border-border bg-muted/50 font-bold">
                      <tr>
                        <td colSpan={6} className="p-3 text-right font-heading text-[11px] uppercase">
                          {isFiltered ? tr("Filtered total:", "ফিল্টার করা মোট:") : tr("Total estimate:", "মোট হিসাব:")}
                        </td>
                        <td className="p-3 text-right font-mono text-sm font-black text-[#8a6100] dark:text-[#F2A900]">
                          {isFiltered
                            ? taka(filteredTotal, locale)
                            : taka(estimate.financials?.grandTotalCost, locale)}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              {/* Mobile compact rows — no sideways scroll */}
              <div className="mt-2 space-y-2 md:hidden print:hidden">
                {filteredBOQ.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-border px-4 py-8 text-center text-xs text-muted-foreground">
                    {tr("No BOQ item matches. Clear the search or choose All categories.", "কোনো BOQ আইটেম মেলেনি। খোঁজা মুছে ফেলুন অথবা সব ক্যাটাগরি বেছে নিন।")}
                  </p>
                ) : (
                  filteredBOQ.map((item, i) => (
                    <div
                      key={`${item.itemCode || "item"}-${i}`}
                      className="rounded-xl border border-border bg-background px-3.5 py-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-[13px] font-semibold leading-snug text-foreground">
                          {item.description || "—"}
                        </p>
                        <p className="shrink-0 font-mono text-[13px] font-black text-foreground">
                          {taka(item.amount, locale)}
                        </p>
                      </div>
                      <p className="mt-1.5 flex flex-wrap gap-x-2 gap-y-0.5 text-[11px] text-muted-foreground">
                        {item.itemCode && (
                          <span className="font-mono font-bold text-[#8a6100] dark:text-[#F2A900]">
                            {item.itemCode}
                          </span>
                        )}
                        {item.category && <span>{item.category}</span>}
                        {typeof item.quantity === "number" && (
                          <span>
                            {item.quantity.toLocaleString(numLocale(locale), { maximumFractionDigits: 2 })}{" "}
                            {item.unit || ""}
                            {typeof item.unitRate === "number"
                              ? ` × ৳${item.unitRate.toLocaleString(numLocale(locale))}`
                              : ""}
                          </span>
                        )}
                      </p>
                    </div>
                  ))
                )}
                <div className="flex items-center justify-between rounded-xl bg-[#0B2A4A] px-4 py-3 text-white">
                  <span className="text-[11px] font-bold uppercase tracking-wider">
                    {isFiltered ? tr("Filtered total", "ফিল্টার করা মোট") : tr("Total estimate", "মোট হিসাব")}
                  </span>
                  <span className="font-mono text-sm font-black text-[#F2A900]">
                    {isFiltered ? taka(filteredTotal, locale) : taka(estimate.financials?.grandTotalCost, locale)}
                  </span>
                </div>
              </div>
            </section>

            {/* Specs / assumptions / exclusions / notes — only when saved */}
            {(hasSpecs || assumptions.length > 0 || exclusions.length > 0 || notes) && (
              <section className="grid grid-cols-1 gap-3 border-t border-border pt-5 md:grid-cols-2">
                {hasSpecs && (
                  <div className="rounded-xl border border-border bg-muted/20 p-4">
                    <h3 className="flex items-center gap-1.5 font-heading text-[13px] font-black text-foreground">
                      <ShieldCheck className="h-4 w-4 text-[#B97E00] dark:text-[#F2A900]" />{" "}
                      {tr("Specs in this estimate", "এই হিসাবের স্পেসিফিকেশন")}
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-xs text-muted-foreground">
                      {specs?.concreteGrade && (
                        <li>
                          {tr("Concrete grade:", "কংক্রিটের গ্রেড:")}{" "}
                          <strong className="text-foreground">{specs.concreteGrade}</strong>
                        </li>
                      )}
                      {specs?.rebarGrade && (
                        <li>
                          {tr("Steel grade:", "স্টিলের গ্রেড:")}{" "}
                          <strong className="text-foreground">{specs.rebarGrade}</strong>
                        </li>
                      )}
                      {estimate.inputs?.foundationType && (
                        <li>
                          {tr("Foundation:", "ফাউন্ডেশন:")}{" "}
                          <strong className="text-foreground">
                            {estimate.inputs.foundationType}
                          </strong>
                        </li>
                      )}
                    </ul>
                  </div>
                )}
                {(assumptions.length > 0 || exclusions.length > 0 || notes) && (
                  <div className="rounded-xl border border-border bg-muted/20 p-4">
                    <h3 className="flex items-center gap-1.5 font-heading text-[13px] font-black text-foreground">
                      <FileText className="h-4 w-4 text-[#B97E00] dark:text-[#F2A900]" />{" "}
                      {tr("Assumptions & exclusions", "ধারণা ও বাদ দেওয়া বিষয়")}
                    </h3>
                    {assumptions.length > 0 && (
                      <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-muted-foreground">
                        {assumptions.map((a, i) => (
                          <li key={`a-${i}`}>{a}</li>
                        ))}
                      </ul>
                    )}
                    {exclusions.length > 0 && (
                      <>
                        <p className="mt-2.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                          {tr("Not included", "অন্তর্ভুক্ত নয়")}
                        </p>
                        <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-muted-foreground">
                          {exclusions.map((x, i) => (
                            <li key={`x-${i}`}>{x}</li>
                          ))}
                        </ul>
                      </>
                    )}
                    {notes && (
                      <p className="mt-2.5 whitespace-pre-line text-xs leading-relaxed text-muted-foreground">
                        {notes}
                      </p>
                    )}
                  </div>
                )}
              </section>
            )}

            {/* Actions */}
            <section className="flex flex-wrap gap-2 border-t border-border pt-5 print:hidden">
              {canDecide && (
                <>
                  <Button
                    size="sm"
                    onClick={onAccept}
                    className="h-9 gap-1.5 bg-emerald-600 text-xs font-bold text-white hover:bg-emerald-700"
                  >
                    <CheckCircle2 className="h-4 w-4" /> {tr("Accept estimate", "হিসাব গ্রহণ করুন")}
                  </Button>
                  <Button variant="outline" size="sm" onClick={onRevision} className="h-9 text-xs font-bold">
                    {tr("Request revision", "সংশোধনের অনুরোধ করুন")}
                  </Button>
                </>
              )}
              <a
                href={`https://wa.me/8801778506500?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="sm" className="h-9 gap-1.5 bg-[#12805c] text-xs font-bold text-white hover:bg-[#0e6b4d]">
                  <MessageSquare className="h-3.5 w-3.5" /> {tr("Question on WhatsApp", "WhatsApp-এ প্রশ্ন করুন")}
                </Button>
              </a>
              <a href={pdfHref} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm" className="h-9 gap-1.5 text-xs font-bold">
                  <Download className="h-3.5 w-3.5" /> {tr("Download PDF", "PDF ডাউনলোড করুন")}
                </Button>
              </a>
            </section>
          </div>
        </article>

        <p className="px-1 text-center text-[11px] leading-relaxed text-muted-foreground">
          {tr(
            "This page shows the estimate saved under your private link. Prices are estimates based on the quantities and rates above; they can change with material prices, site condition and final scope. Please confirm the final scope and cost in writing before work begins.",
            "এই পেজে আপনার ব্যক্তিগত লিংকে সংরক্ষিত হিসাবটি দেখানো হচ্ছে। দামগুলো উপরের পরিমাণ ও দরের ভিত্তিতে আনুমানিক; মালামালের দাম, সাইটের অবস্থা ও চূড়ান্ত কাজের পরিধি অনুযায়ী বদলাতে পারে। কাজ শুরুর আগে চূড়ান্ত পরিধি ও খরচ লিখিতভাবে নিশ্চিত করুন।"
          )}
        </p>
      </div>

      {dialogs}
    </div>
  );
}
