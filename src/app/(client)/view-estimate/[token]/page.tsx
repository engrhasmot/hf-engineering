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

const taka = (v: unknown): string =>
  typeof v === "number" && Number.isFinite(v)
    ? `৳${Math.round(v).toLocaleString("en-IN")}`
    : "—";

const fmtDate = (v?: string): string | null => {
  if (!v) return null;
  const d = new Date(v);
  return Number.isNaN(d.getTime())
    ? null
    : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
};

const prettyStatus = (s?: string): string =>
  s ? s.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) : "";

export default function ClientEstimateViewPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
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
      toast.error("Please describe what revisions you require.");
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
            ? "Proposal accepted — thank you!"
            : "Revision request received."
        );
        setAcceptOpen(false);
        setRevisionOpen(false);
        setClientNotes("");
        await fetchEstimate();
      } else if (res.status === 410) {
        toast.error("This estimate has expired. Please ask us for an updated estimate.");
        setAcceptOpen(false);
        setRevisionOpen(false);
        await fetchEstimate();
      } else {
        toast.error(data?.error || "Submission failed. Please try again.");
      }
    } catch {
      toast.error("Submission failed — please check your connection and try again.");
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
              <p className="font-heading text-sm font-black">Loading your estimate…</p>
              <p className="text-[11px] text-slate-300">
                HF Design &amp; Engineering Solutions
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
            {notFound ? "Estimate not available" : "Estimate could not be loaded"}
          </h1>
          <p className="mx-auto mt-2 max-w-sm text-[13px] leading-relaxed text-muted-foreground">
            {notFound
              ? "This link may be incorrect, or the estimate may have been removed. Please check the full link you received, or ask us to send it again."
              : "A server or connection problem stopped this estimate from loading. That does not mean the link is wrong — please try again in a moment."}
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
                <RotateCcw className="h-3.5 w-3.5" /> Try again
              </Button>
            )}
            <a
              href="https://wa.me/8801778506500?text=Hello%20HF%20Engineering%2C%20my%20estimate%20link%20is%20not%20opening.%20Please%20send%20it%20again."
              target="_blank"
              rel="noreferrer"
            >
              <Button variant="outline" className="w-full gap-1.5 text-xs font-bold sm:w-auto">
                <MessageSquare className="h-3.5 w-3.5 text-[#12805c]" /> Ask on WhatsApp
              </Button>
            </a>
            <Link href="/">
              <Button variant="ghost" className="w-full text-xs font-bold sm:w-auto">
                Go to home page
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
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" /> Accept this estimate?
                </DialogTitle>
                <DialogDescription className="text-xs leading-relaxed">
                  Accepting records your decision and the date on this estimate
                  {estimate.projectName ? (
                    <>
                      {" "}
                      for <strong>{estimate.projectName}</strong>
                    </>
                  ) : null}{" "}
                  (total estimate{" "}
                  <strong>{taka(estimate.financials?.grandTotalCost)}</strong>). It is
                  not a fixed-price contract — final cost is confirmed after final
                  drawings, site check and scope agreement.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-1.5 py-1">
                <label htmlFor="accept-notes" className="text-xs font-bold text-foreground">
                  Additional notes (optional)
                </label>
                <textarea
                  id="accept-notes"
                  placeholder="e.g. Please call me on Sunday to discuss the next step…"
                  value={clientNotes}
                  onChange={(e) => setClientNotes(e.target.value)}
                  className="min-h-[70px] w-full rounded-md border border-input bg-background p-2.5 text-xs leading-relaxed"
                />
              </div>
              <DialogFooter className="gap-2 sm:gap-0">
                <Button variant="ghost" size="sm" onClick={() => setAcceptOpen(false)} disabled={isSubmitting}>
                  Cancel
                </Button>
                <Button
                  size="sm"
                  onClick={() => submitAction("accept")}
                  disabled={isSubmitting}
                  className="bg-emerald-600 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  {isSubmitting ? "Confirming…" : "Confirm acceptance"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={revisionOpen} onOpenChange={setRevisionOpen}>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 font-heading text-base font-black text-foreground">
                  <Clock className="h-5 w-5 text-[#B97E00] dark:text-[#F2A900]" /> Request a
                  revision
                </DialogTitle>
                <DialogDescription className="text-xs leading-relaxed">
                  Tell us what should change. A note is required so the estimate can be
                  updated correctly.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-1.5 py-1">
                <label htmlFor="revision-notes" className="text-xs font-bold text-foreground">
                  Requested changes <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="revision-notes"
                  placeholder="e.g. Change floor finishes to 24×24 homogeneous tiles, and check whether 5 floors is possible instead of 4…"
                  value={clientNotes}
                  onChange={(e) => setClientNotes(e.target.value)}
                  className="min-h-[100px] w-full rounded-md border border-input bg-background p-2.5 text-xs leading-relaxed"
                />
              </div>
              <DialogFooter className="gap-2 sm:gap-0">
                <Button variant="ghost" size="sm" onClick={() => setRevisionOpen(false)} disabled={isSubmitting}>
                  Cancel
                </Button>
                <Button
                  size="sm"
                  onClick={() => submitAction("request_revision")}
                  disabled={isSubmitting}
                  className="bg-[#0B2A4A] text-xs font-bold text-white hover:bg-[#123a63]"
                >
                  {isSubmitting ? "Submitting…" : "Send revision request"}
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
    `Hello HF Engineering team, I am viewing the estimate (${estimate.estimateNumber || ""}) for "${estimate.projectName || ""}". I have some questions regarding the proposal.`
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
              {estimate.company?.name || "HF Design & Engineering Solutions"}
            </span>
            <span className="hidden shrink-0 text-slate-300 sm:inline">
              · Estimate link shared with you
            </span>
          </div>
          <div className="flex items-center gap-2">
            <a href={pdfHref} target="_blank" rel="noopener noreferrer">
              <Button
                size="sm"
                className="h-8 gap-1.5 bg-[#F2A900] text-xs font-black text-[#0B2A4A] hover:bg-[#d89600]"
              >
                <Download className="h-3.5 w-3.5" /> Download PDF
              </Button>
            </a>
            <Button
              size="sm"
              variant="outline"
              onClick={() => window.print()}
              className="h-8 gap-1.5 border-white/25 bg-white/10 text-xs font-bold text-white hover:bg-white/20 hover:text-white"
            >
              <Printer className="h-3.5 w-3.5" /> Print
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-4 px-4 pt-5">
        {/* Honest estimate disclaimer */}
        <p className="flex items-start gap-2 rounded-xl border border-[#F2A900]/40 bg-[#F2A900]/5 px-4 py-2.5 text-[12px] leading-relaxed text-foreground">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B97E00] dark:text-[#F2A900]" />
          <span>
            <strong>Estimate only — not a fixed quotation.</strong> Final cost depends on
            final drawings, site condition, material prices at the time of work, and
            confirmed scope.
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
                  Accepted — thank you
                </h2>
                <p className="text-xs opacity-90">
                  Your acceptance
                  {fmtDate(estimate.clientAcceptedAt)
                    ? ` on ${fmtDate(estimate.clientAcceptedAt)}`
                    : ""}{" "}
                  is recorded on this estimate. We will contact you about the next step.
                </p>
              </div>
            </div>
            <span className="rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-bold uppercase text-white">
              Accepted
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
                  Revision requested
                </h2>
                <p className="text-xs opacity-90">
                  Your notes are recorded on this estimate. An updated estimate will be
                  shared on a new or revised link.
                </p>
              </div>
            </div>
            <span className="rounded-full bg-amber-500 px-3 py-1 text-[11px] font-bold uppercase text-white">
              In review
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
                  This estimate has expired
                </h2>
                <p className="text-xs text-muted-foreground">
                  Its validity date
                  {fmtDate(estimate.validityDate)
                    ? ` (${fmtDate(estimate.validityDate)})`
                    : ""}{" "}
                  has passed, so prices may no longer hold. You can still read it below —
                  please ask for an updated estimate before deciding.
                </p>
              </div>
            </div>
            <a
              href={`https://wa.me/8801778506500?text=${encodeURIComponent(
                `Hello HF Engineering, my estimate (${estimate.estimateNumber || ""}) has expired. Please send an updated estimate.`
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              <Button size="sm" className="gap-1.5 bg-[#12805c] text-xs font-bold text-white hover:bg-[#0e6b4d]">
                <MessageSquare className="h-3.5 w-3.5" /> Ask for updated estimate
              </Button>
            </a>
          </section>
        ) : (
          <section className="flex flex-col gap-3 rounded-2xl border border-border bg-card px-5 py-4 shadow-sm sm:flex-row sm:items-center sm:justify-between print:hidden">
            <div>
              <span className="rounded bg-[#0B2A4A] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#F2A900]">
                Awaiting decision
              </span>
              <h2 className="mt-1.5 font-heading text-sm font-black text-foreground">
                Please review this estimate
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Accept it, or send revision notes if something should change.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={onRevision} className="h-9 text-xs font-bold">
                Request revision
              </Button>
              <Button
                size="sm"
                onClick={onAccept}
                className="h-9 gap-1.5 bg-emerald-600 text-xs font-bold text-white hover:bg-emerald-700"
              >
                <CheckCircle2 className="h-4 w-4" /> Accept estimate
              </Button>
            </div>
          </section>
        )}

        {/* Document card */}
        <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-md">
          <header className="bg-[#0B2A4A] px-5 py-5 text-white sm:px-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-[#F2A900] px-2 py-0.5 text-[11px] font-black uppercase text-[#0B2A4A]">
                Estimate
              </span>
              {estimate.estimateNumber && (
                <span className="font-mono text-xs text-slate-300">
                  Ref: {estimate.estimateNumber}
                </span>
              )}
              {!!estimate.revision && estimate.revision > 0 && (
                <span className="rounded-full border border-[#F2A900]/50 px-2 py-0.5 text-[10px] font-bold text-[#F2A900]">
                  Rev {estimate.revision}
                </span>
              )}
              {(estimate.clientStatus || estimate.status) && (
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-200">
                  Status: {prettyStatus(estimate.clientStatus || estimate.status)}
                </span>
              )}
            </div>
            <h1 className="mt-2.5 font-heading text-xl font-black tracking-tight sm:text-2xl">
              {estimate.projectName || "Construction Estimate"}
            </h1>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-200">
              {estimate.clientName && (
                <span className="flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 text-[#F2A900]" /> Prepared for:{" "}
                  <strong className="text-white">{estimate.clientName}</strong>
                </span>
              )}
              {estimate.location && (
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#F2A900]" /> {estimate.location}
                </span>
              )}
              {fmtDate(estimate.createdAt) && (
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#F2A900]" /> Date:{" "}
                  {fmtDate(estimate.createdAt)}
                </span>
              )}
              {fmtDate(estimate.validityDate) && (
                <span className={`flex items-center gap-1.5 font-semibold ${expired ? "text-rose-300" : "text-[#F2A900]"}`}>
                  <Clock className="h-3.5 w-3.5" /> Valid until:{" "}
                  {fmtDate(estimate.validityDate)}
                  {expired ? " (expired)" : ""}
                </span>
              )}
            </div>
          </header>

          {/* Key metrics — only values saved with the estimate */}
          <div className="grid grid-cols-2 divide-border border-b border-border bg-muted/20 lg:grid-cols-4 lg:divide-x">
            <div className="border-b border-border p-4 lg:border-b-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                Built-up area
              </p>
              <p className="mt-1 font-heading text-lg font-black text-foreground">
                {typeof estimate.inputs?.totalBuiltUpArea === "number" &&
                estimate.inputs.totalBuiltUpArea > 0
                  ? `${estimate.inputs.totalBuiltUpArea.toLocaleString("en-IN")} ${estimate.inputs.unitType || "sqft"}`
                  : "—"}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {estimate.inputs?.floors
                  ? `${estimate.inputs.floors} floor${estimate.inputs.floors > 1 ? "s" : ""}`
                  : ""}
                {estimate.inputs?.buildingType ? ` · ${estimate.inputs.buildingType}` : ""}
              </p>
            </div>
            <div className="border-b border-border p-4 lg:border-b-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                Foundation
              </p>
              <p className="mt-1 truncate text-[15px] font-bold text-foreground">
                {estimate.inputs?.foundationType || "—"}
              </p>
              <p className="text-[11px] text-muted-foreground">As entered in estimate</p>
            </div>
            <div className="p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                Rate / sqft
              </p>
              <p className="mt-1 font-heading text-lg font-black text-foreground">
                {taka(estimate.financials?.costPerSqFt)}
              </p>
              <p className="text-[11px] text-muted-foreground">Estimated rate</p>
            </div>
            <div className="bg-[#F2A900]/5 p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#8a6100] dark:text-[#F2A900]">
                Total estimate
              </p>
              <p className="mt-1 font-heading text-xl font-black text-[#0B2A4A] dark:text-[#F2A900]">
                {taka(estimate.financials?.grandTotalCost)}
              </p>
              <p className="text-[11px] text-muted-foreground">See BOQ below</p>
            </div>
          </div>

          <div className="space-y-6 px-5 py-5 sm:px-6">
            {/* Category totals */}
            {!!estimate.financials?.categoryTotals?.length && (
              <section>
                <h2 className="flex items-center gap-2 font-heading text-sm font-black text-foreground">
                  <Layers className="h-4 w-4 text-[#B97E00] dark:text-[#F2A900]" /> Cost by
                  work package
                </h2>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  Share of the total estimate, from the saved category totals.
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
                          {cat.percentage}%
                        </span>
                      </div>
                      <p className="mt-1 font-heading text-base font-black text-foreground">
                        {taka(cat.cost)}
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
                    <FileText className="h-4 w-4 text-[#B97E00] dark:text-[#F2A900]" /> Bill
                    of Quantities (BOQ)
                  </h2>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    Search or filter by category. Quantities and rates are those saved with
                    this estimate.
                  </p>
                </div>
                <div className="flex flex-col gap-2 print:hidden sm:flex-row sm:items-center">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Search items…"
                      aria-label="Search BOQ items"
                      value={boqSearch}
                      onChange={(e) => setBoqSearch(e.target.value)}
                      className="h-9 w-full bg-background pl-8 pr-8 text-xs sm:w-52"
                    />
                    {boqSearch && (
                      <button
                        type="button"
                        aria-label="Clear BOQ search"
                        onClick={() => setBoqSearch("")}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  <select
                    aria-label="Filter BOQ by category"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="h-9 rounded-md border border-input bg-background px-2 text-xs font-medium"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c === "All" ? "All categories" : c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <p className="mt-2.5 text-[11px] text-muted-foreground" aria-live="polite">
                Showing {filteredBOQ.length} of {(estimate.boqItems || []).length} items
                {isFiltered ? ` · filtered total ${taka(filteredTotal)}` : ""}
              </p>

              {/* Desktop / print table */}
              <div className="mt-2 hidden overflow-hidden rounded-xl border border-border md:block print:block">
                <div className="max-h-[480px] overflow-auto print:max-h-none print:overflow-visible">
                  <table className="w-full text-left text-xs">
                    <thead className="sticky top-0 z-10 border-b border-border bg-muted/80 text-[10px] font-bold uppercase text-muted-foreground backdrop-blur">
                      <tr>
                        <th className="p-3">Code</th>
                        <th className="p-3">Category</th>
                        <th className="p-3">Description</th>
                        <th className="p-3 text-center">Unit</th>
                        <th className="p-3 text-right">Qty</th>
                        <th className="p-3 text-right">Rate ৳</th>
                        <th className="p-3 text-right">Amount ৳</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {filteredBOQ.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="p-8 text-center text-muted-foreground">
                            No BOQ item matches. Clear the search or choose All categories.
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
                                ? item.quantity.toLocaleString("en-IN", { maximumFractionDigits: 2 })
                                : "—"}
                            </td>
                            <td className="p-3 text-right font-mono text-muted-foreground">
                              {typeof item.unitRate === "number"
                                ? item.unitRate.toLocaleString("en-IN")
                                : "—"}
                            </td>
                            <td className="p-3 text-right font-mono font-bold text-foreground">
                              {typeof item.amount === "number"
                                ? Math.round(item.amount).toLocaleString("en-IN")
                                : "—"}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                    <tfoot className="border-t-2 border-border bg-muted/50 font-bold">
                      <tr>
                        <td colSpan={6} className="p-3 text-right font-heading text-[11px] uppercase">
                          {isFiltered ? "Filtered total:" : "Total estimate:"}
                        </td>
                        <td className="p-3 text-right font-mono text-sm font-black text-[#8a6100] dark:text-[#F2A900]">
                          {isFiltered
                            ? taka(filteredTotal)
                            : taka(estimate.financials?.grandTotalCost)}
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
                    No BOQ item matches. Clear the search or choose All categories.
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
                          {taka(item.amount)}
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
                            {item.quantity.toLocaleString("en-IN", { maximumFractionDigits: 2 })}{" "}
                            {item.unit || ""}
                            {typeof item.unitRate === "number"
                              ? ` × ৳${item.unitRate.toLocaleString("en-IN")}`
                              : ""}
                          </span>
                        )}
                      </p>
                    </div>
                  ))
                )}
                <div className="flex items-center justify-between rounded-xl bg-[#0B2A4A] px-4 py-3 text-white">
                  <span className="text-[11px] font-bold uppercase tracking-wider">
                    {isFiltered ? "Filtered total" : "Total estimate"}
                  </span>
                  <span className="font-mono text-sm font-black text-[#F2A900]">
                    {isFiltered ? taka(filteredTotal) : taka(estimate.financials?.grandTotalCost)}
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
                      Specs in this estimate
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-xs text-muted-foreground">
                      {specs?.concreteGrade && (
                        <li>
                          Concrete grade:{" "}
                          <strong className="text-foreground">{specs.concreteGrade}</strong>
                        </li>
                      )}
                      {specs?.rebarGrade && (
                        <li>
                          Steel grade:{" "}
                          <strong className="text-foreground">{specs.rebarGrade}</strong>
                        </li>
                      )}
                      {estimate.inputs?.foundationType && (
                        <li>
                          Foundation:{" "}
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
                      Assumptions &amp; exclusions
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
                          Not included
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
                    <CheckCircle2 className="h-4 w-4" /> Accept estimate
                  </Button>
                  <Button variant="outline" size="sm" onClick={onRevision} className="h-9 text-xs font-bold">
                    Request revision
                  </Button>
                </>
              )}
              <a
                href={`https://wa.me/8801778506500?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="sm" className="h-9 gap-1.5 bg-[#12805c] text-xs font-bold text-white hover:bg-[#0e6b4d]">
                  <MessageSquare className="h-3.5 w-3.5" /> Question on WhatsApp
                </Button>
              </a>
              <a href={pdfHref} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm" className="h-9 gap-1.5 text-xs font-bold">
                  <Download className="h-3.5 w-3.5" /> Download PDF
                </Button>
              </a>
            </section>
          </div>
        </article>

        <p className="px-1 text-center text-[11px] leading-relaxed text-muted-foreground">
          This page shows the estimate saved under your private link. Prices are estimates
          based on the quantities and rates above; they can change with material prices,
          site condition and final scope. Please confirm the final scope and cost in
          writing before work begins.
        </p>
      </div>

      {dialogs}
    </div>
  );
}
