"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Loader2,
  FileText,
  CheckCircle2,
  Clock,
  AlertTriangle,
  FileX,
  MapPin,
  Download,
  Phone,
  ChevronRight,
  User,
  Eye,
  ExternalLink,
  HardDrive,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { bn as bnLocale } from "date-fns/locale";
import SEOHead from "@/components/shared/SEOHead";
import PdfPreviewModal, { formatFileSize } from "@/components/shared/PdfPreviewModal";
import { useLanguage } from "@/context/LanguageContext";
import { bengaliNumber } from "@/lib/constants";

interface PlanData {
  _id: string;
  fileId: string;
  clientName: string;
  phone: string;
  projectTitle: string;
  location: string;
  currentStatus: string;
  statusHistory: { status: string; note: string; date: string }[];
  documents: {
    name: string;
    url: string;
    uploadedAt?: string;
    sizeBytes?: number;
    publicId?: string;
  }[];
  submissionDate: string;
}

function TrackPlanContent() {
  const { locale, tr } = useLanguage();
  const num = (n: number) => (locale === "bn" ? bengaliNumber(n) : n);
  const dateFmt = (d: string, pattern: string) =>
    format(new Date(d), pattern, locale === "bn" ? { locale: bnLocale } : undefined);
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("query") || "";
  
  const [query, setQuery] = useState(initialQuery);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<PlanData[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<PlanData | null>(null);
  const [searched, setSearched] = useState(false);

  // PDF Preview State
  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<{
    url: string;
    title: string;
    fileId?: string;
    uploadedAt?: any;
    sizeBytes?: number;
  } | null>(null);

  const handleOpenPreview = (doc: any, fileId: string) => {
    setPreviewDoc({
      url: doc.url,
      title: doc.name,
      fileId,
      uploadedAt: doc.uploadedAt,
      sizeBytes: doc.sizeBytes,
    });
    setPreviewModalOpen(true);
  };

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    setSearched(true);
    setResults([]);
    setSelectedPlan(null);

    try {
      const res = await fetch(`/api/track?query=${encodeURIComponent(searchQuery)}`);
      const json = await res.json();
      if (json.success && json.data) {
        const plans = Array.isArray(json.data) ? json.data : [json.data];
        setResults(plans);
        // If only one result, auto-select it
        if (plans.length === 1) {
          setSelectedPlan(plans[0]);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialQuery) {
      handleSearch(initialQuery);
    }
  }, [initialQuery]);

  const statusFlow = ['submitted', 'under-review', 'revision-required', 'approved', 'rejected'];
  
  const getStatusIcon = (status: string, currentStatus: string, index: number) => {
    const currentIndex = statusFlow.indexOf(currentStatus);
    if (status === 'rejected') return currentIndex === 4 ? <FileX className="w-5 h-5" /> : <Clock className="w-5 h-5 text-muted-foreground" />;
    if (index < currentIndex || status === 'approved' && currentStatus === 'approved') return <CheckCircle2 className="w-5 h-5" />;
    if (index === currentIndex) {
      if (status === 'revision-required') return <AlertTriangle className="w-5 h-5" />;
      return <Clock className="w-5 h-5" />;
    }
    return <Clock className="w-5 h-5 text-muted-foreground" />;
  };

  const getStatusBg = (status: string, currentStatus: string, index: number) => {
    const currentIndex = statusFlow.indexOf(currentStatus);
    if (status === 'rejected' && currentIndex === 4) return 'bg-destructive text-destructive-foreground';
    if (index < currentIndex || (status === 'approved' && currentStatus === 'approved')) return 'status-approved';
    if (index === currentIndex) {
      if (status === 'revision-required') return 'status-correction';
      if (status === 'under-review') return 'status-review';
      return 'status-submitted';
    }
    return 'bg-muted border border-border text-muted-foreground';
  };

  const statusLabel: Record<string, string> = {
    'submitted': tr('Submitted', 'জমা দেওয়া হয়েছে'),
    'under-review': tr('Under review', 'পর্যালোচনাধীন'),
    'revision-required': tr('Revision required', 'সংশোধন প্রয়োজন'),
    'approved': tr('Approved', 'অনুমোদিত'),
    'rejected': tr('Rejected', 'বাতিল'),
  };
  const statusText = (status: string) =>
    statusLabel[status] ?? status.replace('-', ' ');

  // ─── Multiple results list view ───
  const renderFileList = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-bold font-heading text-foreground">
          {tr(`${results.length} file${results.length === 1 ? "" : "s"} found for you`, `আপনার ${num(results.length)}টি ফাইল পাওয়া গেছে`)}
        </h3>
        <p className="text-sm text-muted-foreground">{tr("Click a file to view it", "ফাইল দেখতে ক্লিক করুন")}</p>
      </div>
      {results.map((plan) => {
        const statusIdx = statusFlow.indexOf(plan.currentStatus);
        return (
          <button
            key={plan._id}
            onClick={() => setSelectedPlan(plan)}
            className="w-full text-left bg-card rounded-2xl border border-border p-5 hover:shadow-lg hover:border-accent/50 transition-all group"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <FileText className="w-5 h-5 text-accent shrink-0" />
                  <h4 className="font-bold text-foreground font-heading truncate">{plan.projectTitle}</h4>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {plan.location}
                  </span>
                  <span className="font-mono text-xs font-semibold text-primary">{plan.fileId}</span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2 shrink-0">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusBg(plan.currentStatus, plan.currentStatus, statusIdx)}`}>
                  {statusText(plan.currentStatus)}
                </span>
                <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );

  // ─── Single plan detail view ───
  const renderPlanDetail = (plan: PlanData) => (
    <div className="bg-card rounded-3xl shadow-2xl overflow-hidden border border-border animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Back button if multiple results */}
      {results.length > 1 && (
        <div className="border-b border-border px-6 py-3">
          <button
            onClick={() => setSelectedPlan(null)}
            className="text-sm text-accent hover:underline font-medium flex items-center gap-1"
          >
            {tr(`← View all files (${results.length})`, `← সব ফাইল দেখুন (${num(results.length)}টি)`)}
          </button>
        </div>
      )}

      {/* Header */}
      <div className="bg-primary/5 border-b border-border p-5 md:p-6">
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground font-heading">{plan.projectTitle}</h2>
            <p className="text-muted-foreground flex items-center mt-2">
              <MapPin className="w-4 h-4 mr-1" /> {plan.location}
            </p>
            <p className="text-muted-foreground flex items-center mt-1">
              <User className="w-4 h-4 mr-1" /> {plan.clientName}
            </p>
          </div>
          <div className="text-left md:text-right">
            <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">{tr("File ID", "ফাইল আইডি")}</p>
            <p className="text-2xl font-mono font-bold text-primary">{plan.fileId}</p>
          </div>
        </div>
      </div>

      {/* Status Timeline */}
      <div className="p-5 md:p-6">
        <h3 className="text-lg font-bold font-heading mb-5">{tr("File status", "ফাইলের অবস্থা")}</h3>
        <div className="relative border-l-2 border-muted ml-4 md:ml-6 space-y-6">
          {statusFlow.map((status, index) => {
            if (status === 'rejected' && plan.currentStatus !== 'rejected') return null;
            
            const historyEntry = plan.statusHistory?.slice().reverse().find((h) => h.status === status);
            const isCurrent = plan.currentStatus === status;
            const isPast = statusFlow.indexOf(plan.currentStatus) > index;
            
            return (
              <div key={status} className={`relative pl-8 md:pl-12 ${(!isCurrent && !isPast && status !== 'rejected') ? 'opacity-40' : ''}`}>
                <div className={`absolute -left-[17px] top-0 w-8 h-8 rounded-full flex items-center justify-center shadow-lg ${getStatusBg(status, plan.currentStatus, index)}`}>
                  {getStatusIcon(status, plan.currentStatus, index)}
                </div>
                
                <div className="bg-muted/30 p-5 rounded-2xl border border-border">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2">
                    <h3 className="text-lg font-bold capitalize text-foreground font-heading">
                      {statusText(status)}
                      {isCurrent && <span className="ml-2 text-xs text-accent">{tr("(current)", "(বর্তমান)")}</span>}
                    </h3>
                    {historyEntry && (
                      <span className="text-sm font-medium text-muted-foreground mt-1 sm:mt-0 badge-micro">
                        {dateFmt(historyEntry.date, "MMM dd, yyyy")}
                      </span>
                    )}
                  </div>
                  
                  {historyEntry?.note && (
                    <div className="mt-3 bg-card p-3 rounded-xl border border-border text-sm text-foreground italic">
                      <strong className="text-primary not-italic">{tr("Engineer's Remark:", "ইঞ্জিনিয়ারের মন্তব্য:")}</strong> &ldquo;{historyEntry.note}&rdquo;
                    </div>
                  )}
                  
                  {!historyEntry && isCurrent && (
                    <p className="text-sm text-muted-foreground mt-2">
                      {tr("This step is currently active.", "এই ধাপটি বর্তমানে সক্রিয়।")}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Documents */}
      {plan.documents && plan.documents.length > 0 && (
        <div className="border-t border-border p-6 md:p-10 bg-card/60">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <h3 className="text-xl font-bold font-heading text-foreground flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                  <FileText className="w-4 h-4" />
                </div>
                {tr("Approved drawings & project documents (PDF)", "অনুমোদিত নকশা ও প্রজেক্ট ডকুমেন্টস (PDF)")}
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                {tr(
                  "Preview your approved plan, drawings and required papers directly in the browser, or download them.",
                  "আপনার অনুমোদিত প্ল্যান, ড্রয়িং ও প্রয়োজনীয় কাগজপত্র সরাসরি ব্রাউজারে প্রিভিউ দেখুন অথবা ডাউনলোড করুন।"
                )}
              </p>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 shrink-0 self-start sm:self-auto">
              {tr(`${plan.documents.length} file${plan.documents.length === 1 ? "" : "s"} attached`, `${num(plan.documents.length)}টি ফাইল সংযুক্ত`)}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {plan.documents.map((doc, i) => (
              <div
                key={i}
                className="bg-card p-4 rounded-2xl border border-border shadow-xs hover:shadow-md hover:border-rose-500/30 transition-all flex flex-col justify-between gap-3 group"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-11 h-11 bg-rose-500/10 rounded-xl flex items-center justify-center shrink-0 text-rose-600 dark:text-rose-400 border border-rose-500/20 group-hover:bg-rose-500/20 transition-colors">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm text-foreground truncate font-heading group-hover:text-primary transition-colors">
                        {doc.name}
                      </h4>
                      <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-rose-500/10 text-rose-600 dark:text-rose-400 shrink-0">
                        PDF
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 text-xs text-muted-foreground mt-1">
                      {doc.sizeBytes && doc.sizeBytes > 0 && (
                        <span className="flex items-center gap-1 font-mono">
                          <HardDrive className="w-3 h-3" />
                          {formatFileSize(doc.sizeBytes)}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        {doc.uploadedAt ? dateFmt(doc.uploadedAt, "dd MMM yyyy") : tr("Available", "উপলব্ধ")}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-border flex items-center justify-between gap-2">
                  <Button
                    size="sm"
                    className="flex-1 gap-1.5 h-8 text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90 shadow-xs"
                    onClick={() => handleOpenPreview(doc, plan.fileId)}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {tr("Preview", "প্রিভিউ দেখুন")}
                  </Button>

                  <a
                    href={doc.url}
                    download={doc.name ? `${doc.name}.pdf` : "document.pdf"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex"
                  >
                    <Button
                      size="sm"
                      variant="outline"
                      className="gap-1.5 h-8 text-xs font-semibold hover:border-accent hover:text-accent"
                    >
                      <Download className="w-3.5 h-3.5" />
                      {tr("Download", "ডাউনলোড")}
                    </Button>
                  </a>

                  <a
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex"
                  >
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                      title={tr("Open in a new tab", "নতুন ট্যাবে ওপেন করুন")}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Button>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Contact CTA */}
      <div className="border-t border-border p-6 md:px-10 pb-8 bg-primary/5">
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          <p className="text-sm text-muted-foreground">{tr("Have a question? Contact us directly.", "প্রশ্ন আছে? আমাদের সাথে সরাসরি যোগাযোগ করুন।")}</p>
          <div className="flex gap-3">
            <a href="tel:+8801778506500">
              <Button size="sm" variant="outline" className="font-semibold gap-1.5">
                <Phone className="w-4 h-4" /> 01778-506500
              </Button>
            </a>
            <a href={`https://wa.me/8801778506500?text=${encodeURIComponent(tr(`My File ID: ${plan.fileId} — I would like to know about my plan.`, `আমার File ID: ${plan.fileId} — আমার প্ল্যান সম্পর্কে জানতে চাই।`))}`} target="_blank" rel="noopener noreferrer">
              <Button size="sm" className="font-semibold bg-[#25D366] hover:bg-[#20bd5a] text-white gap-1.5">
                WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full min-h-screen bg-background">
      <SEOHead
        title={tr("Track Plan Status", "প্ল্যানের অবস্থা ট্র্যাক করুন")}
        description={tr(
          "Track your plan status with your File ID or phone number.",
          "আপনার File ID অথবা ফোন নম্বর দিয়ে প্ল্যানের অবস্থা ট্র্যাক করুন।"
        )}
      />
      <section className="bg-gradient-to-br from-[#0B2A4A] via-[#0e3358] to-[#153A60] pt-10 pb-10 text-center px-4">
        <h1 className="text-3xl md:text-4xl font-bold font-heading text-primary-foreground mb-3">
          {tr("Track ", "প্ল্যানের ")}<span className="text-accent">{tr("Plan Status", "অবস্থা")}</span>
        </h1>
        <p className="text-sm sm:text-base text-primary-foreground/80 max-w-2xl mx-auto">
          {tr("Check your plan status with your File ID or phone number.", "আপনার File ID অথবা ফোন নম্বর দিয়ে প্ল্যানের অবস্থা জানুন।")}
        </p>
      </section>

      <section className="py-6 max-w-3xl mx-auto px-4 sm:px-6">
        {/* Search Bar */}
        <div className="glass-panel p-2 rounded-2xl shadow-xl flex items-center bg-card mb-6 border border-border">
          <Search className="w-6 h-6 text-muted-foreground ml-4" />
          <input 
            type="text" 
            placeholder={tr("File ID (e.g. HF-20261101-0001) or phone number", "File ID (যেমন: HF-20261101-0001) অথবা ফোন নম্বর")} 
            className="flex-grow min-w-0 h-12 bg-transparent border-none focus:ring-0 px-3 text-base outline-none text-foreground"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch(query)}
          />
          <Button onClick={() => handleSearch(query)} className="h-11 px-5 sm:px-8 bg-accent hover:bg-accent/90 text-primary font-bold rounded-xl shrink-0" disabled={loading}>
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : tr("Track", "ট্র্যাক করুন")}
          </Button>
        </div>

        {/* No results */}
        {searched && !loading && results.length === 0 && (
          <div className="text-center py-10 bg-muted/30 rounded-3xl border border-dashed border-border">
            <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-xl font-bold text-foreground mb-2">{tr("No file found", "কোনো ফাইল পাওয়া যায়নি")}</h3>
            <p className="text-muted-foreground">{tr("No file was found with the details you entered. Please try again.", "আপনার দেওয়া তথ্য দিয়ে কোনো ফাইল পাওয়া যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।")}</p>
          </div>
        )}

        {/* Results */}
        {!loading && results.length > 0 && (
          selectedPlan ? renderPlanDetail(selectedPlan) : renderFileList()
        )}
      </section>

      {/* PDF Preview Modal */}
      {previewDoc && (
        <PdfPreviewModal
          open={previewModalOpen}
          onOpenChange={setPreviewModalOpen}
          url={previewDoc.url}
          title={previewDoc.title}
          fileId={previewDoc.fileId}
          uploadedAt={previewDoc.uploadedAt}
          sizeBytes={previewDoc.sizeBytes}
        />
      )}
    </div>
  );
}

export default function TrackPlanPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-screen"><Loader2 className="w-8 h-8 animate-spin" /></div>}>
      <TrackPlanContent />
    </Suspense>
  );
}
