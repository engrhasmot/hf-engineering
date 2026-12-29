"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  FolderKanban,
  Search,
  CheckCircle2,
  Clock,
  FileText,
  Download,
  Banknote,
  MapPin,
  Phone,
  MessageCircle,
  Loader2,
  ShieldCheck,
  AlertCircle,
  Printer,
  CreditCard,
  ClipboardCheck,
  User,
  UserPlus,
  LogIn,
  LogOut,
  Settings,
  Send,
  Building,
  KeyRound,
  FileCheck,
  HelpCircle,
  Calendar,
  Sparkles,
  ExternalLink,
  Bell,
  Pin,
  Megaphone,
  Flame,
  Share2,
  Eye,
  HardDrive,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { format } from "date-fns";
import { toast } from "sonner";
import Link from "next/link";
import PdfPreviewModal, { formatFileSize } from "@/components/shared/PdfPreviewModal";
import { useLanguage } from "@/context/LanguageContext";

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
function toBnDigits(s: string) {
  return s.replace(/[0-9]/g, (d) => BN_DIGITS[Number(d)]);
}

function formatBDT(amount: number, locale: string = "en") {
  const formatted = Number(amount || 0).toLocaleString("en-IN");
  return "৳" + (locale === "bn" ? toBnDigits(formatted) : formatted);
}

const BN_MONTHS: Record<string, string> = {
  Jan: "জানু", Feb: "ফেব্রু", Mar: "মার্চ", Apr: "এপ্রিল", May: "মে", Jun: "জুন",
  Jul: "জুলাই", Aug: "আগস্ট", Sep: "সেপ্টে", Oct: "অক্টো", Nov: "নভে", Dec: "ডিসে",
};

function safeFormatDate(d: any, fmt: string = "dd MMM yyyy", locale: string = "en") {
  const na = locale === "bn" ? "প্রযোজ্য নয়" : "N/A";
  if (!d) return na;
  try {
    const obj = new Date(d);
    if (isNaN(obj.getTime())) return na;
    const formatted = format(obj, fmt);
    if (locale !== "bn") return formatted;
    return toBnDigits(formatted.replace(/[A-Z][a-z]{2}/g, (m) => BN_MONTHS[m] || m));
  } catch {
    return na;
  }
}

function ClientPortalPageContent() {
  const { tr, locale } = useLanguage();
  const num = (n: number | string) => (locale === "bn" ? toBnDigits(String(n)) : String(n));
  const statusLabel = (status?: string) => {
    switch ((status || "").toLowerCase()) {
      case "completed": return tr("Completed", "সম্পন্ন");
      case "in-progress": return tr("In Progress", "চলমান");
      case "pending": return tr("Pending", "অপেক্ষমাণ");
      case "cash": return tr("Cash", "ক্যাশ");
      case "bank": return tr("Bank", "ব্যাংক");
      case "active": return tr("Active", "সক্রিয়");
      case "approved": return tr("Approved", "অনুমোদিত");
      case "rejected": return tr("Rejected", "প্রত্যাখ্যাত");
      case "cancelled":
      case "canceled": return tr("Cancelled", "বাতিল");
      case "on-hold": return tr("On Hold", "স্থগিত");
      case "draft": return tr("Draft", "খসড়া");
      case "paid": return tr("Paid", "পরিশোধিত");
      case "unpaid": return tr("Unpaid", "অপরিশোধিত");
      case "partial":
      case "partially-paid": return tr("Partially Paid", "আংশিক পরিশোধিত");
      case "due": return tr("Due", "বকেয়া");
      case "overdue": return tr("Overdue", "মেয়াদোত্তীর্ণ");
      case "bkash": return "bKash";
      case "nagad": return "Nagad";
      case "rocket": return "Rocket";
      case "online": return tr("Online", "অনলাইন");
      case "card": return tr("Card", "কার্ড");
      case "cheque":
      case "check": return tr("Cheque", "চেক");
      case "transfer":
      case "bank-transfer": return tr("Bank Transfer", "ব্যাংক ট্রান্সফার");
      default: return status ? status.replace(/-/g, " ") : tr("In Progress", "চলমান");
    }
  };
  const noticeCategoryLabel = (category?: string) => {
    switch ((category || "").toLowerCase()) {
      case "holiday": return tr("Holiday", "ছুটি");
      case "engineering_tips": return tr("Engineering Tips", "ইঞ্জিনিয়ারিং টিপস");
      case "regulatory": return tr("Regulatory", "নিয়ন্ত্রক নির্দেশনা");
      case "offer": return tr("Offer", "অফার");
      case "general": return tr("General", "সাধারণ");
      default: return category ? category.replace(/_/g, " ") : "";
    }
  };
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("query") || searchParams.get("fileId") || "";

  // Auth & Profile State
  const [authChecking, setAuthChecking] = useState(true);
  const [clientUser, setClientUser] = useState<any>(null);
  const [authMode, setAuthMode] = useState<"login" | "register" | "search">(
    initialQuery ? "search" : "login"
  );
  const [portalTab, setPortalTab] = useState<
    "projects" | "payments" | "inspections" | "agreements" | "support" | "profile" | "notices"
  >("projects");
  const [clientNotices, setClientNotices] = useState<any[]>([]);

  // Login Form
  const [loginPhone, setLoginPhone] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // Register Form
  const [regName, setRegName] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regAddress, setRegAddress] = useState("");
  const [regFileId, setRegFileId] = useState("");
  const [regLoading, setRegLoading] = useState(false);

  // Authenticated Data
  const [clientProjects, setClientProjects] = useState<any[]>([]);
  const [clientPayments, setClientPayments] = useState<any[]>([]);
  const [clientInspections, setClientInspections] = useState<any[]>([]);
  const [clientAgreements, setClientAgreements] = useState<any[]>([]);
  const [clientStats, setClientStats] = useState<any>({
    activeProjects: 0,
    totalContract: 0,
    totalPaid: 0,
    totalDue: 0,
    inspectionCount: 0,
  });

  // PDF Preview State
  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<{
    url: string;
    title: string;
    fileId?: string;
    uploadedAt?: any;
    sizeBytes?: number;
  } | null>(null);

  const handleOpenPreview = (doc: any, fileId?: string) => {
    setPreviewDoc({
      url: doc.url,
      title: doc.name,
      fileId,
      uploadedAt: doc.uploadedAt,
      sizeBytes: doc.sizeBytes,
    });
    setPreviewModalOpen(true);
  };

  // Support / Site Visit Request Form
  const [supportCategory, setSupportCategory] = useState("সাইট ভিজিট রিকোয়েস্ট");
  const [supportSubject, setSupportSubject] = useState("");
  const [supportMessage, setSupportMessage] = useState("");
  const [supportFileId, setSupportFileId] = useState("");
  const [supportPreferredDate, setSupportPreferredDate] = useState("");
  const [supportLoading, setSupportLoading] = useState(false);

  // Profile Settings Form
  const [profileName, setProfileName] = useState("");
  const [profileEmail, setProfileEmail] = useState("");
  const [profileAddress, setProfileAddress] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [linkNewFileId, setLinkNewFileId] = useState("");
  const [profileUpdating, setProfileUpdating] = useState(false);

  // Guest Quick Search State
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [searchProjects, setSearchProjects] = useState<any[]>([]);

  // Receipt Modal State
  const [selectedReceipt, setSelectedReceipt] = useState<any>(null);

  // Check client authentication on mount
  const checkAuth = async () => {
    setAuthChecking(true);
    try {
      const res = await fetch("/api/client/me");
      const data = await res.json();
      if (res.ok && data.authenticated && data.user) {
        setClientUser(data.user);
        setClientProjects(data.projects || []);
        setClientPayments(data.payments || []);
        setClientInspections(data.inspections || []);
        setClientAgreements(data.agreements || []);
        setClientStats(
          data.stats || {
            activeProjects: (data.projects || []).length,
            totalContract: 0,
            totalPaid: 0,
            totalDue: 0,
            inspectionCount: (data.inspections || []).length,
          }
        );

        // Pre-fill profile state
        setProfileName(data.user.name || "");
        setProfileEmail(data.user.email || "");
        setProfileAddress(data.user.address || "");
        if (data.projects?.[0]?.fileId) {
          setSupportFileId(data.projects[0].fileId);
        }
      } else {
        setClientUser(null);
      }
    } catch {
      setClientUser(null);
    } finally {
      setAuthChecking(false);
    }
  };

  const fetchNotices = async () => {
    try {
      const res = await fetch("/api/notices");
      const data = await res.json();
      if (res.ok && data.notices) {
        setClientNotices(data.notices);
      }
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    checkAuth();
    fetchNotices();
  }, []);

  // Handle Quick Search for guest
  const handleQuickSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchQuery.trim()) {
      toast.error(tr("Please enter your phone number or file ID","অনুগ্রহ করে আপনার ফোন নম্বর বা ফাইল আইডি লিখুন"));
      return;
    }

    setSearchLoading(true);
    setSearched(true);
    try {
      const res = await fetch(`/api/client-portal?query=${encodeURIComponent(searchQuery.trim())}`);
      const data = await res.json();
      if (res.ok) {
        setSearchProjects(data.projects || []);
      } else {
        setSearchProjects([]);
        toast.error(data.error || tr("No project information found","কোনো প্রজেক্টের তথ্য পাওয়া যায়নি"));
      }
    } catch {
      setSearchProjects([]);
      toast.error(tr("Server problem, please try again","সার্ভারে সমস্যা হয়েছে, অনুগ্রহ করে আবার চেষ্টা করুন"));
    } finally {
      setSearchLoading(false);
    }
  };

  useEffect(() => {
    if (initialQuery && !clientUser) {
      handleQuickSearch();
    }
  }, [initialQuery]);

  // Handle Client Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginPhone.trim() || !loginPassword) {
      toast.error(tr("Enter your mobile number and password","মোবাইল নম্বর ও পাসওয়ার্ড লিখুন"));
      return;
    }

    setLoginLoading(true);
    try {
      const res = await fetch("/api/client/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: loginPhone.trim(), password: loginPassword }),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        toast.success(data.message || tr("Login successful!","লগইন সফল হয়েছে!"));
        await checkAuth();
      } else {
        toast.error(data.error || tr("Login failed","লগইন ব্যর্থ হয়েছে"));
      }
    } catch {
      toast.error(tr("Server error, please try again","সার্ভার এরর, পুনরায় চেষ্টা করুন"));
    } finally {
      setLoginLoading(false);
    }
  };

  // Handle Client Register
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim()) {
      toast.error(tr("Enter your full name","আপনার পুরো নাম লিখুন"));
      return;
    }
    if (!regPhone.trim()) {
      toast.error(tr("Enter a valid 11-digit mobile number","সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন"));
      return;
    }
    if (!regPassword || regPassword.length < 6) {
      toast.error(tr("Password must be at least 6 characters","পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে"));
      return;
    }

    setRegLoading(true);
    try {
      const res = await fetch("/api/client/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: regName.trim(),
          phone: regPhone.trim(),
          password: regPassword,
          email: regEmail.trim(),
          address: regAddress.trim(),
          fileId: regFileId.trim(),
        }),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        toast.success(tr("Account created! Our team will verify and link your project file.","অ্যাকাউন্ট তৈরি হয়েছে! প্রজেক্ট ফাইল যুক্ত করতে আমাদের টিম যাচাই করবে।"));
        await checkAuth();
      } else {
        toast.error(data.error || tr("Registration problem","রেজিস্ট্রেশনে সমস্যা হয়েছে"));
      }
    } catch {
      toast.error(tr("Server error, please try again","সার্ভার এরর, পুনরায় চেষ্টা করুন"));
    } finally {
      setRegLoading(false);
    }
  };

  // Handle Logout
  const handleLogout = async () => {
    try {
      await fetch("/api/client/auth/logout", { method: "POST" });
      setClientUser(null);
      setClientProjects([]);
      setClientPayments([]);
      toast.success(tr("Logged out successfully","সফলভাবে লগআউট হয়েছে"));
    } catch {
      toast.error(tr("Logout problem","লগআউটে সমস্যা হয়েছে"));
    }
  };

  // Handle Support / Site Visit Request
  const handleSupportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportMessage.trim()) {
      toast.error(tr("Please write your message or site inspection details","অনুগ্রহ করে আপনার বার্তা বা সাইট পরিদর্শনের বিবরণ লিখুন"));
      return;
    }

    setSupportLoading(true);
    try {
      const res = await fetch("/api/client/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: supportSubject || supportCategory,
          category: supportCategory,
          serviceType: "site-supervision",
          message: supportMessage,
          fileId: supportFileId,
          preferredDate: supportPreferredDate,
        }),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        toast.success(tr("Your request has been received! Our team will contact you.","আপনার অনুরোধটি গৃহীত হয়েছে! আমাদের টিম যোগাযোগ করবে।"));
        setSupportSubject("");
        setSupportMessage("");
        setSupportPreferredDate("");
      } else {
        toast.error(data.error || tr("Could not send the request","অনুরোধটি পাঠানো যায়নি"));
      }
    } catch {
      toast.error(tr("Server problem","সার্ভারে সমস্যা হয়েছে"));
    } finally {
      setSupportLoading(false);
    }
  };

  // Handle Profile Update
  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileUpdating(true);
    try {
      const res = await fetch("/api/client/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: profileName,
          email: profileEmail,
          address: profileAddress,
          currentPassword: currentPassword || undefined,
          newPassword: newPassword || undefined,
          newFileId: linkNewFileId || undefined,
        }),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        toast.success(tr("Profile updated successfully!","প্রোফাইল তথ্য সফলভাবে আপডেট হয়েছে!"));
        setCurrentPassword("");
        setNewPassword("");
        setLinkNewFileId("");
        await checkAuth();
      } else {
        toast.error(data.error || tr("Update problem","আপডেটে সমস্যা হয়েছে"));
      }
    } catch {
      toast.error(tr("Server problem","সার্ভারে সমস্যা হয়েছে"));
    } finally {
      setProfileUpdating(false);
    }
  };

  if (authChecking) {
    return (
      <div className="min-h-screen bg-muted/20 flex flex-col items-center justify-center p-4">
        <Loader2 className="w-10 h-10 animate-spin text-accent mb-3" />
        <p className="text-sm font-semibold text-muted-foreground">{tr("Loading client portal...","ক্লায়েন্ট পোর্টাল লোড হচ্ছে...")}</p>
      </div>
    );
  }

  // ==========================================
  // VIEW 1: AUTHENTICATED CLIENT DASHBOARD
  // ==========================================
  if (clientUser) {
    return (
      <div className="min-h-screen bg-muted/20 py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-4">
          {/* Top Client Header Card */}
          <Card className="border-0 bg-gradient-to-br from-[#0B2A4A] via-[#0e3358] to-[#153A60] text-white shadow-md overflow-hidden rounded-3xl">
            <CardContent className="p-5 sm:p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white border-2 border-accent/30 flex items-center justify-center p-1.5 shrink-0 shadow-xs">
                    <img src="/images/logo.png" alt={tr("HF Design & Engineering Solutions logo","HF Design & Engineering Solutions-এর লোগো")} className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h1 className="text-xl sm:text-2xl font-black text-white">
                        {tr("Welcome,","স্বাগতম,")} {clientUser.name}
                      </h1>
                      <Badge className="bg-accent text-primary border-accent text-[11px] font-bold gap-1">
                        <Sparkles className="w-3 h-3" /> {tr("Client Portal","ক্লায়েন্ট পোর্টাল")}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/75 mt-1">
                      <span className="flex items-center gap-1 font-mono">
                        <Phone className="w-3 h-3 text-accent" /> {clientUser.phone}
                      </span>
                      {clientUser.email && <span>{clientUser.email}</span>}
                      {clientUser.address && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-accent" /> {clientUser.address}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start md:self-center">
                  <a
                    href="https://wa.me/8801778506500"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex"
                  >
                    <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs gap-1.5 h-9">
                      <MessageCircle className="w-4 h-4" /> {tr("WhatsApp Us","WhatsApp করুন")}
                    </Button>
                  </a>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleLogout}
                    className="text-xs font-semibold bg-white/10 border-white/25 text-white hover:bg-white/20 gap-1.5 h-9"
                  >
                    <LogOut className="w-3.5 h-3.5" /> {tr("Logout","লগআউট")}
                  </Button>
                </div>
              </div>

              {/* Financial Quick Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 pt-5 border-t border-white/15">
                <div className="p-3 bg-white/10 rounded-xl border border-white/15">
                  <span className="text-[11px] text-white/70 font-semibold">{tr("My Projects","আমার প্রজেক্ট")}</span>
                  <p className="text-xl font-black text-white mt-0.5">{num(clientStats.activeProjects || 0)}{tr(""," টি")}</p>
                </div>
                <div className="p-3 bg-white/10 rounded-xl border border-white/15">
                  <span className="text-[11px] text-white/70 font-semibold">{tr("Total Contract Fee","মোট চুক্তি ফি")}</span>
                  <p className="text-xl font-black text-white mt-0.5">{formatBDT(clientStats.totalContract || 0, locale)}</p>
                </div>
                <div className="p-3 bg-emerald-400/15 rounded-xl border border-emerald-300/25">
                  <span className="text-[11px] text-emerald-200 font-bold">{tr("Paid","পরিশোধিত")}</span>
                  <p className="text-xl font-black text-emerald-200 mt-0.5">{formatBDT(clientStats.totalPaid || 0, locale)}</p>
                </div>
                <div className="p-3 bg-accent/15 rounded-xl border border-accent/30">
                  <span className="text-[11px] text-accent font-bold">{tr("Current Due","বর্তমান বকেয়া")}</span>
                  <p className="text-xl font-black text-accent mt-0.5">
                    {clientStats.totalDue > 0 ? formatBDT(clientStats.totalDue, locale) : tr("৳0 (Paid)","৳০ (পরিশোধিত)")}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation Tabs Bar */}
          <div className="flex overflow-x-auto gap-2 p-1.5 bg-card border rounded-2xl shadow-xs no-scrollbar">
            <button
              onClick={() => setPortalTab("projects")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
                portalTab === "projects"
                  ? "bg-primary text-white shadow-xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <FolderKanban className="w-4 h-4" /> {tr("My Projects","আমার প্রজেক্টসমূহ")} ({num(clientProjects.length)})
            </button>
            <button
              onClick={() => setPortalTab("payments")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
                portalTab === "payments"
                  ? "bg-primary text-white shadow-xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <Banknote className="w-4 h-4" /> {tr("Payments & Cash Memo","পেমেন্ট ও ক্যাশ মেমো")}
            </button>
            <button
              onClick={() => setPortalTab("inspections")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
                portalTab === "inspections"
                  ? "bg-primary text-white shadow-xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <ClipboardCheck className="w-4 h-4" /> {tr("Site Inspections","সাইট পরিদর্শন")} ({num(clientInspections.length)})
            </button>
            <button
              onClick={() => setPortalTab("agreements")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
                portalTab === "agreements"
                  ? "bg-primary text-white shadow-xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <FileCheck className="w-4 h-4" /> {tr("Agreements","চুক্তিপত্র")} ({num(clientAgreements.length)})
            </button>
            <button
              onClick={() => setPortalTab("support")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
                portalTab === "support"
                  ? "bg-primary text-white shadow-xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <HelpCircle className="w-4 h-4" /> {tr("Site Visit & Support","সাইট ভিজিট ও সাপোর্ট")}
            </button>
            <button
              onClick={() => setPortalTab("notices")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
                portalTab === "notices"
                  ? "bg-primary text-white shadow-xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <Bell className="w-4 h-4" /> {tr("Notice Board","নোটিশ বোর্ড")} ({num(clientNotices.length)})
            </button>
            <button
              onClick={() => setPortalTab("profile")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
                portalTab === "profile"
                  ? "bg-primary text-white shadow-xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <Settings className="w-4 h-4" /> {tr("Profile Settings","প্রোফাইল সেটিংস")}
            </button>
          </div>

          {/* TAB 1: PROJECTS */}
          {portalTab === "projects" && (
            <div className="space-y-6">
              {clientProjects.length === 0 ? (
                <Card className="text-center py-12 border-dashed">
                  <CardContent className="space-y-3">
                    <FolderKanban className="w-12 h-12 text-muted-foreground/60 mx-auto" />
                    <h3 className="text-lg font-bold">{tr("No project file linked yet","এখনো কোনো প্রজেক্ট ফাইল লিংক হয়নি")}</h3>
                    <p className="text-sm text-muted-foreground max-w-md mx-auto">
                      {tr("If you know your file number, add it in Profile Settings, or contact Engineer Md. Hasmot Ali directly.","আপনার ফাইল নম্বর জানা থাকলে সেটি প্রোফাইল সেটিংসে গিয়ে যোগ করুন অথবা সরাসরি ইঞ্জিনিয়ার মোঃ হাসমত আলীর সাথে যোগাযোগ করুন।")}
                    </p>
                    <div className="flex justify-center gap-3 pt-2">
                      <Button onClick={() => setPortalTab("profile")} variant="outline" className="text-xs">
                        {tr("Link File ID","ফাইল আইডি যুক্ত করুন")}
                      </Button>
                      <Link href="/sketch-upload">
                        <Button className="text-xs bg-accent text-primary font-bold">
                          {tr("📐 Send a Sketch for a New Plan","📐 নতুন প্ল্যান এর জন্য নকশা পাঠান")}
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                clientProjects.map((project, pIdx) => {
                  const mainPayment = project.payments && project.payments.length > 0 ? project.payments[0] : null;

                  return (
                    <Card key={pIdx} className="overflow-hidden border-2 shadow-sm">
                      <CardHeader className="bg-card border-b pb-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <CardTitle className="text-xl font-bold text-foreground">
                                {project.projectTitle}
                              </CardTitle>
                              <Badge variant="outline" className="text-xs capitalize font-bold text-accent bg-accent/5">
                                {statusLabel(project.currentStatus)}
                              </Badge>
                            </div>
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                              <span>{tr("File ID:","ফাইল আইডি:")} <strong className="font-mono text-foreground">{project.fileId}</strong></span>
                              {project.location && (
                                <span className="flex items-center gap-1">
                                  <MapPin className="w-3 h-3 text-accent" /> {project.location}
                                </span>
                              )}
                              <span>{tr("Start Date:","শুরুর তারিখ:")} {safeFormatDate(project.createdAt, undefined, locale)}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <Link href={`/verify/${encodeURIComponent(project.fileId || "")}`} target="_blank">
                              <Button size="sm" variant="outline" className="gap-1.5 text-xs font-bold border-emerald-500/40 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50">
                                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> {tr("Verify Digital Seal","ডিজিটাল সিল ভেরিফাই")}
                              </Button>
                            </Link>
                            <a
                              href={`https://wa.me/8801778506500?text=${encodeURIComponent(tr(`Hello Engineer Hasmot Ali, I am inquiring about my project ${project.projectTitle} (File: ${project.fileId})`, `আসসালামু আলাইকুম ইঞ্জিনিয়ার হাসমত আলী, আমি আমার প্রজেক্ট ${project.projectTitle} (ফাইল: ${project.fileId}) সম্পর্কে জানতে চাই`))}`}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <Button size="sm" className="gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs">
                                <MessageCircle className="w-3.5 h-3.5" /> {tr("Chat on WhatsApp","হোয়াটসঅ্যাপে কথা বলুন")}
                              </Button>
                            </a>
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="mt-5 pt-4 border-t space-y-1.5">
                          <div className="flex justify-between items-center text-xs font-bold">
                            <span className="text-muted-foreground">{tr("Overall Work Progress","কাজের মোট অগ্রগতি")}</span>
                            <span className="text-accent font-black text-sm">{num(project.progressPercentage || 0)}%{tr(" complete"," সম্পন্ন")}</span>
                          </div>
                          <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-accent transition-all duration-700 rounded-full"
                              style={{ width: `${Math.min(100, Math.max(0, project.progressPercentage || 0))}%` }}
                            />
                          </div>
                        </div>
                      </CardHeader>

                      <CardContent className="p-6 space-y-6">
                        {/* Milestones Stepper */}
                        {project.milestones && project.milestones.length > 0 && (
                          <div className="space-y-3">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                              <Clock className="w-4 h-4 text-accent" /> {tr("Project Milestones & Stages","প্রজেক্ট মাইলস্টোন ও ধাপসমূহ")}
                            </h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                              {project.milestones.map((m: any, mIdx: number) => {
                                const isDone = m.status === "completed";
                                const isProgress = m.status === "in-progress";

                                return (
                                  <div
                                    key={mIdx}
                                    className={`p-3 rounded-xl border flex items-start gap-2.5 text-xs transition-colors ${
                                      isDone
                                        ? "bg-emerald-500/5 border-emerald-500/20 text-emerald-800 dark:text-emerald-400"
                                        : isProgress
                                        ? "bg-blue-500/5 border-blue-500/20 text-blue-800 dark:text-blue-400"
                                        : "bg-muted/40 border-border text-muted-foreground"
                                    }`}
                                  >
                                    <div className="mt-0.5">
                                      {isDone ? (
                                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                      ) : (
                                        <Clock className="w-4 h-4 text-muted-foreground shrink-0" />
                                      )}
                                    </div>
                                    <div className="space-y-0.5">
                                      <p className="font-bold">{m.title}</p>
                                      <Badge variant="outline" className="text-[10px] uppercase font-bold py-0">
                                        {statusLabel(m.status)}
                                      </Badge>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {/* Documents & Blueprints Downloads */}
                        {project.documents && project.documents.length > 0 && (
                          <div className="space-y-3 pt-2">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                              <FileText className="w-4 h-4 text-accent" /> {tr("Approved Drawings & Documents","অনুমোদিত ড্রয়িং ও ডকুমেন্টস")} ({num(project.documents.length)}{tr("","টি")})
                            </h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {project.documents.map((doc: any, dIdx: number) => (
                                <div key={dIdx} className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-xl border bg-card hover:border-accent/40 transition-colors gap-3">
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    <div className="w-9 h-9 rounded-lg bg-rose-500/10 flex items-center justify-center text-rose-600 dark:text-rose-400 shrink-0 border border-rose-500/20">
                                      <FileText className="w-4 h-4" />
                                    </div>
                                    <div className="min-w-0">
                                      <p className="font-semibold text-xs text-foreground truncate">{doc.name}</p>
                                      <div className="flex items-center gap-2 text-[10px] text-muted-foreground mt-0.5">
                                        {doc.sizeBytes && doc.sizeBytes > 0 && (
                                          <span className="font-mono flex items-center gap-0.5">
                                            <HardDrive className="w-2.5 h-2.5" />
                                            {formatFileSize(doc.sizeBytes)}
                                          </span>
                                        )}
                                        <span>{safeFormatDate(doc.uploadedAt, undefined, locale)}</span>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                                    <Button
                                      size="sm"
                                      className="gap-1 text-xs h-7 font-bold bg-primary text-primary-foreground hover:bg-primary/90"
                                      onClick={() => handleOpenPreview(doc, project.fileId)}
                                    >
                                      <Eye className="w-3 h-3" /> {tr("Preview","প্রিভিউ")}
                                    </Button>
                                    <a href={doc.url} download={doc.name ? `${doc.name}.pdf` : "document.pdf"} target="_blank" rel="noopener noreferrer">
                                      <Button size="sm" variant="outline" className="gap-1 text-xs h-7 font-bold border-accent/30 text-accent hover:bg-accent/10">
                                        <Download className="w-3 h-3" /> {tr("Download","ডাউনলোড")}
                                      </Button>
                                    </a>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  );
                })
              )}
            </div>
          )}

          {/* TAB 2: PAYMENTS & RECEIPTS */}
          {portalTab === "payments" && (
            <div className="space-y-6">
              {clientPayments.length === 0 ? (
                <Card className="text-center py-12 border-dashed">
                  <CardContent className="space-y-3">
                    <Banknote className="w-12 h-12 text-muted-foreground/60 mx-auto" />
                    <h3 className="text-lg font-bold">{tr("No payment records","কোনো পেমেন্ট রেকর্ড নেই")}</h3>
                    <p className="text-sm text-muted-foreground">{tr("Once your file is linked, official installments and payment history will appear here.","আপনার ফাইলটি যুক্ত থাকলে অফিসিয়াল কিস্তি ও পেমেন্ট হিস্ট্রি এখানে প্রদর্শিত হবে।")}</p>
                  </CardContent>
                </Card>
              ) : (
                clientPayments.map((payment, pIdx) => (
                  <Card key={pIdx} className="border-2 shadow-sm">
                    <CardHeader className="bg-card border-b pb-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <CardTitle className="text-lg font-bold text-foreground">
                            {payment.projectTitle}
                          </CardTitle>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {tr("File Reference:","ফাইল রেফারেন্স:")} <strong className="font-mono text-foreground">{payment.planFileRef || tr("N/A","প্রযোজ্য নয়")}</strong>
                          </p>
                        </div>
                        <Link
                          href={`/pay?fileId=${payment.planFileRef || ""}&phone=${payment.phone}&name=${encodeURIComponent(payment.clientName)}&title=${encodeURIComponent(payment.projectTitle)}&amount=${payment.dueAmount > 0 ? payment.dueAmount : ""}`}
                        >
                          <Button size="sm" className="font-bold gap-1.5 bg-accent hover:bg-accent/90 text-primary text-xs">
                            <CreditCard className="w-4 h-4" /> {tr("Pay Online","অনলাইনে পরিশোধ করুন")}
                          </Button>
                        </Link>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                        <div className="p-3.5 rounded-xl border bg-muted/30 text-xs">
                          <span className="text-muted-foreground">{tr("Total Contract Bill","মোট চুক্তি বিল")}</span>
                          <p className="text-lg font-black text-foreground mt-0.5">{formatBDT(payment.totalAmount, locale)}</p>
                        </div>
                        <div className="p-3.5 rounded-xl border bg-emerald-500/5 border-emerald-500/20 text-xs">
                          <span className="text-emerald-700 dark:text-emerald-400 font-semibold">{tr("Amount Paid","পরিশোধিত টাকা")}</span>
                          <p className="text-lg font-black text-emerald-700 dark:text-emerald-400 mt-0.5">{formatBDT(payment.paidAmount, locale)}</p>
                        </div>
                        <div className="p-3.5 rounded-xl border bg-amber-500/5 border-amber-500/20 text-xs">
                          <span className="text-amber-700 dark:text-amber-400 font-semibold">{tr("Current Due","বর্তমান বকেয়া")}</span>
                          <p className="text-lg font-black text-amber-700 dark:text-amber-400 mt-0.5">
                            {payment.dueAmount > 0 ? formatBDT(payment.dueAmount, locale) : tr("৳0 (Paid)","৳০ (পরিশোধিত)")}
                          </p>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="p-6">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-accent" /> {tr("Paid Installments & Receipts","পরিশোধিত কিস্তির হিসাব ও রসিদ")}
                      </h4>
                      {payment.installments && payment.installments.length > 0 ? (
                        <div className="border rounded-xl overflow-hidden text-xs">
                          <table className="w-full text-left">
                            <thead className="bg-muted/60 text-muted-foreground font-semibold uppercase text-[10px]">
                              <tr>
                                <th className="p-2.5">{tr("Date","তারিখ")}</th>
                                <th className="p-2.5">{tr("Description / Installment","বিবরণ / কিস্তি")}</th>
                                <th className="p-2.5">{tr("Method","মাধ্যম")}</th>
                                <th className="p-2.5 text-right">{tr("Amount","টাকা")}</th>
                                <th className="p-2.5 text-right">{tr("Voucher","ভাউচার")}</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                              {payment.installments.map((inst: any, instIdx: number) => (
                                <tr key={instIdx} className="hover:bg-muted/20">
                                  <td className="p-2.5 text-muted-foreground">{safeFormatDate(inst.paidOn, undefined, locale)}</td>
                                  <td className="p-2.5 font-semibold text-foreground">{inst.label}</td>
                                  <td className="p-2.5">
                                    <Badge variant="outline" className="text-[10px] capitalize">
                                      {statusLabel(inst.type)}
                                    </Badge>
                                  </td>
                                  <td className="p-2.5 text-right font-black text-emerald-600">
                                    {formatBDT(inst.amount, locale)}
                                  </td>
                                  <td className="p-2.5 text-right">
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="h-7 text-xs gap-1 font-semibold"
                                      onClick={() => setSelectedReceipt({ payment, installment: inst })}
                                    >
                                      <Printer className="w-3 h-3" /> {tr("Cash Memo","ক্যাশ মেমো")}
                                    </Button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <p className="text-xs text-muted-foreground">{tr("No installment entries recorded yet.","এখনো কোনো কিস্তির এন্ট্রি রেকর্ড করা হয়নি।")}</p>
                      )}
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          )}

          {/* TAB 3: SITE INSPECTIONS */}
          {portalTab === "inspections" && (
            <div className="space-y-4">
              {clientInspections.length === 0 ? (
                <Card className="text-center py-12 border-dashed">
                  <CardContent className="space-y-3">
                    <ClipboardCheck className="w-12 h-12 text-muted-foreground/60 mx-auto" />
                    <h3 className="text-lg font-bold">{tr("No inspection reports found","কোনো পরিদর্শন রিপোর্ট পাওয়া যায়নি")}</h3>
                    <p className="text-sm text-muted-foreground max-w-md mx-auto">
                      {tr("When Engineer Hasmot Ali checks rod binding, shuttering or casting on site, the real-time report will appear here.","সাইটে ইঞ্জিনিয়ার হাসমত আলী রড বাইন্ডিং, শাটারিং বা কাস্টিং চেক করলেই রিয়েল-টাইম রিপোর্ট এখানে দেখতে পাবেন।")}
                    </p>
                    <Button onClick={() => setPortalTab("support")} className="text-xs bg-accent text-primary font-bold">
                      {tr("Request an Inspection","পরিদর্শনের আবেদন করুন")}
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {clientInspections.map((insp: any, iIdx: number) => (
                    <Card key={iIdx} className="border-2 shadow-xs">
                      <CardContent className="p-5 space-y-3 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
                          <div className="flex items-center gap-2">
                            <Badge className="bg-primary text-primary-foreground font-mono font-bold text-[10px]">
                              {insp.reportNumber}
                            </Badge>
                            <span className="font-bold text-sm text-foreground">{insp.stage}</span>
                          </div>
                          <Badge
                            variant="outline"
                            className={`text-[10px] font-bold ${
                              insp.status === "satisfactory"
                                ? "text-emerald-700 border-emerald-500/30 bg-emerald-50 dark:bg-emerald-950/30"
                                : "text-amber-700 border-amber-500/30 bg-amber-50 dark:bg-amber-950/30"
                            }`}
                          >
                            {insp.status === "satisfactory" ? tr("Satisfactory ✅","সন্তোষজনক ✅") : tr("Correction Needed ⚠️","সংশোধন প্রয়োজন ⚠️")}
                          </Badge>
                        </div>
                        <div className="space-y-1.5 bg-muted/40 p-3 rounded-xl border border-border/50">
                          <p><strong className="text-foreground">{tr("Project:","প্রজেক্ট:")}</strong> {insp.projectTitle}</p>
                          <p><strong className="text-foreground">{tr("Observations:","পর্যবেক্ষণ:")}</strong> {insp.observations}</p>
                          <p><strong className="text-accent font-bold">{tr("Instructions for the Mason:","মিস্ত্রির প্রতি নির্দেশ:")}</strong> {insp.instructions}</p>
                        </div>
                        <div className="flex justify-between items-center text-[10px] text-muted-foreground pt-1">
                          <span>{tr("Date:","তারিখ:")} {safeFormatDate(insp.inspectionDate, undefined, locale)}</span>
                          <span>{tr("Inspector:","ইন্সপেক্টর:")} {insp.inspectorName}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: AGREEMENTS */}
          {portalTab === "agreements" && (
            <div className="space-y-4">
              {clientAgreements.length === 0 ? (
                <Card className="text-center py-12 border-dashed">
                  <CardContent className="space-y-3">
                    <FileCheck className="w-12 h-12 text-muted-foreground/60 mx-auto" />
                    <h3 className="text-lg font-bold">{tr("No agreements found","কোনো চুক্তিপত্র পাওয়া যায়নি")}</h3>
                    <p className="text-sm text-muted-foreground max-w-md mx-auto">
                      {tr("Once the official agreement is signed, its digital copy will be available here.","অফিসিয়াল চুক্তিপত্র স্বাক্ষরিত হলে তার ডিজিটাল কপি এখানে পাওয়া যাবে।")}
                    </p>
                  </CardContent>
                </Card>
              ) : (
                clientAgreements.map((agr: any, aIdx: number) => (
                  <Card key={aIdx} className="border-2 shadow-xs">
                    <CardHeader className="bg-card border-b pb-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <CardTitle className="text-base font-bold text-foreground">
                            {agr.projectTitle} - {tr("Official Engineering Agreement","অফিসিয়াল ইঞ্জিনিয়ারিং চুক্তিপত্র")}
                          </CardTitle>
                          <p className="text-xs text-muted-foreground">
                            {tr("Date:","তারিখ:")} {safeFormatDate(agr.agreementDate || agr.createdAt, undefined, locale)}
                          </p>
                        </div>
                        <Badge className="bg-accent/10 text-accent border-accent/20 text-xs font-bold">
                          {tr("Official Signed","অফিসিয়াল স্বাক্ষরিত")}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="p-5 space-y-3 text-xs">
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-muted/30 p-3 rounded-xl">
                        <div>
                          <span className="text-muted-foreground">{tr("Contracted Client:","চুক্তিবদ্ধ ক্লায়েন্ট:")}</span>
                          <p className="font-bold text-foreground">{agr.clientName}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">{tr("Phone:","ফোন:")}</span>
                          <p className="font-bold text-foreground">{agr.clientPhone}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">{tr("Total Contract Value:","মোট চুক্তি মূল্য:")}</span>
                          <p className="font-black text-emerald-600">{formatBDT(agr.totalFee || 0, locale)}</p>
                        </div>
                      </div>
                      {agr.scopeOfWork && agr.scopeOfWork.length > 0 && (
                        <div>
                          <p className="font-bold text-muted-foreground mb-1">{tr("Scope of Work:","কাজের পরিধি:")}</p>
                          <ul className="list-disc list-inside space-y-0.5 text-muted-foreground">
                            {agr.scopeOfWork.map((scope: string, sIdx: number) => (
                              <li key={sIdx}>{scope}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          )}

          {/* TAB 5: SITE VISIT & DIRECT SUPPORT */}
          {portalTab === "support" && (
            <Card className="border-2 shadow-sm">
              <CardHeader className="bg-card border-b pb-4">
                <CardTitle className="text-xl font-black text-foreground flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-accent" /> {tr("Direct Engineer Advice & Site Visit Request","সরাসরি ইঞ্জিনিয়ার পরামর্শ ও সাইট ভিজিট রিকোয়েস্ট")}
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  {tr("If you need rod checking, shuttering inspection or drawing revision at your construction site, apply directly from here.","আপনার নির্মাণ সাইটে রড চেক, শাটারিং পর্যবেক্ষণ বা ড্রয়িং সংশোধনের প্রয়োজন হলে এখান থেকেই সরাসরি আবেদন করুন।")}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handleSupportSubmit} className="space-y-4 max-w-2xl">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-foreground">{tr("Request Type / Category","অনুরোধের ধরন / ক্যাটাগরি")}</label>
                      <select
                        className="w-full h-11 px-3 bg-background border rounded-xl text-xs sm:text-sm focus-visible:ring-accent"
                        value={supportCategory}
                        onChange={(e) => setSupportCategory(e.target.value)}
                      >
                        <option value="সাইট ভিজিট রিকোয়েস্ট">{tr("Site Inspection Request","সাইট পরিদর্শনের অনুরোধ")}</option>
                        <option value="রড বাইন্ডিং ও কাস্টিং চেক">{tr("Rod Binding & Roof Casting Check","রড বাইন্ডিং ও ছাদ ঢালাই চেকিং")}</option>
                        <option value="ড্রয়িং বা নকশা সংশোধন">{tr("Drawing / Design Revision","ড্রয়িং / নকশা সংশোধন")}</option>
                        <option value="স্ট্রাকচারাল কনসালটেন্সি">{tr("Structural Advice","স্ট্রাকচারাল পরামর্শ")}</option>
                        <option value="পেমেন্ট ও বিল সংক্রান্ত">{tr("Payment & Bill Enquiry","পেমেন্ট ও বিল সংক্রান্ত জিজ্ঞাসা")}</option>
                        <option value="অন্যান্য জিজ্ঞাসা">{tr("Other Enquiry","অন্যান্য জিজ্ঞাসা")}</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-foreground">{tr("Project / File Reference","প্রজেক্ট / ফাইল রেফারেন্স")}</label>
                      <Input
                        placeholder={tr("e.g. HF-20261101-0001","যেমন: HF-20261101-0001")}
                        value={supportFileId}
                        onChange={(e) => setSupportFileId(e.target.value)}
                        className="h-11 rounded-xl text-xs sm:text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-foreground">{tr("Subject","বিষয়")}</label>
                      <Input
                        placeholder={tr("e.g. 1st floor roof casting check request","যেমন: ১ম তলার ছাদ ঢালাই চেকিং রিকোয়েস্ট")}
                        value={supportSubject}
                        onChange={(e) => setSupportSubject(e.target.value)}
                        className="h-11 rounded-xl text-xs sm:text-sm"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-foreground">{tr("Preferred Date / Time (Optional)","পছন্দের তারিখ / সময় (ঐচ্ছিক)")}</label>
                      <Input
                        placeholder={tr("e.g. Next Friday 10 AM","যেমন: আগামী শুক্রবার সকাল ১০টা")}
                        value={supportPreferredDate}
                        onChange={(e) => setSupportPreferredDate(e.target.value)}
                        className="h-11 rounded-xl text-xs sm:text-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground">{tr("Details & Message *","বিস্তারিত বিবরণ ও বার্তা *")}</label>
                    <textarea
                      required
                      rows={4}
                      placeholder={tr("Describe your site's current condition and the engineer support or inspection you need...","আপনার সাইটের বর্তমান অবস্থা এবং ইঞ্জিনিয়ারের সহায়তা বা পরিদর্শনের বিস্তারিত লিখুন...")}
                      value={supportMessage}
                      onChange={(e) => setSupportMessage(e.target.value)}
                      className="w-full p-3 bg-background border rounded-xl text-xs sm:text-sm focus-visible:ring-accent"
                    />
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <Button
                      type="submit"
                      disabled={supportLoading}
                      className="h-11 px-6 rounded-xl font-bold bg-accent hover:bg-accent/90 text-primary gap-2 text-xs sm:text-sm"
                    >
                      {supportLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Send className="w-4 h-4" />
                      )}
                      {tr("Submit Request","অনুরোধ সাবমিট করুন")}
                    </Button>
                    <a
                      href="https://wa.me/8801778506500"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-emerald-600 font-bold hover:underline"
                    >
                      <MessageCircle className="w-4 h-4" /> {tr("For urgent matters, message on WhatsApp directly","জরুরি ক্ষেত্রে সরাসরি হোয়াটসঅ্যাপে জানান")}
                    </a>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {/* TAB 6: PROFILE SETTINGS */}
          {portalTab === "profile" && (
            <Card className="border-2 shadow-sm">
              <CardHeader className="bg-card border-b pb-4">
                <CardTitle className="text-xl font-black text-foreground flex items-center gap-2">
                  <Settings className="w-5 h-5 text-accent" /> {tr("Profile Settings & Security","প্রোফাইল সেটিংস ও নিরাপত্তা")}
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  {tr("Update your personal information and password.","আপনার ব্যক্তিগত তথ্য ও পাসওয়ার্ড পরিবর্তন করুন।")}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handleProfileUpdate} className="space-y-6 max-w-2xl">
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">{tr("Personal Details","ব্যক্তিগত বিবরণ")}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-foreground">{tr("Full Name","পূর্ণ নাম")}</label>
                        <Input
                          value={profileName}
                          onChange={(e) => setProfileName(e.target.value)}
                          className="h-11 rounded-xl text-xs sm:text-sm"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-foreground">{tr("Mobile Number (cannot be changed)","মোবাইল নম্বর (পরিবর্তনযোগ্য নয়)")}</label>
                        <Input
                          disabled
                          value={clientUser.phone}
                          className="h-11 rounded-xl text-xs sm:text-sm bg-muted text-muted-foreground font-mono"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-foreground">{tr("Email Address (Optional)","ইমেইল ঠিকানা (ঐচ্ছিক)")}</label>
                        <Input
                          type="email"
                          value={profileEmail}
                          onChange={(e) => setProfileEmail(e.target.value)}
                          className="h-11 rounded-xl text-xs sm:text-sm"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-foreground">{tr("Current Address / Area","বর্তমান ঠিকানা / এলাকা")}</label>
                        <Input
                          value={profileAddress}
                          onChange={(e) => setProfileAddress(e.target.value)}
                          className="h-11 rounded-xl text-xs sm:text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">{tr("Link a New Project File","নতুন প্রজেক্ট ফাইল লিংক করুন")}</h3>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-foreground">{tr("File Number (File ID)","ফাইল নম্বর (ফাইল আইডি)")}</label>
                      <Input
                        placeholder={tr("e.g. HF-20261101-0002","যেমন: HF-20261101-0002")}
                        value={linkNewFileId}
                        onChange={(e) => setLinkNewFileId(e.target.value)}
                        className="h-11 rounded-xl text-xs sm:text-sm uppercase font-mono"
                      />
                      <p className="text-[11px] text-muted-foreground">
                        {tr("Already linked files:","ইতোমধ্যে লিংক করা ফাইলসমূহ:")} {clientUser.linkedFiles?.length > 0 ? clientUser.linkedFiles.join(", ") : tr("Automatic phone linking active","স্বয়ংক্রিয় ফোন লিংকিং সক্রিয়")}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">{tr("Change Password (Optional)","পাসওয়ার্ড পরিবর্তন (ঐচ্ছিক)")}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-foreground">{tr("Current Password","বর্তমান পাসওয়ার্ড")}</label>
                        <Input
                          type="password"
                          placeholder={tr("Enter current password","বর্তমান পাসওয়ার্ড দিন")}
                          value={currentPassword}
                          onChange={(e) => setCurrentPassword(e.target.value)}
                          className="h-11 rounded-xl text-xs sm:text-sm"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-foreground">{tr("New Password","নতুন পাসওয়ার্ড")}</label>
                        <Input
                          type="password"
                          placeholder={tr("New password (at least 6 characters)","নতুন পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)")}
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          className="h-11 rounded-xl text-xs sm:text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={profileUpdating}
                    className="h-11 px-6 rounded-xl font-bold bg-accent hover:bg-accent/90 text-primary gap-2 text-xs sm:text-sm"
                  >
                    {profileUpdating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Settings className="w-4 h-4" />}
                    {tr("Save Profile Update","প্রোফাইল আপডেট সংরক্ষণ করুন")}
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}

          {/* TAB 7: NOTICES & ANNOUNCEMENTS */}
          {portalTab === "notices" && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-card p-4 rounded-2xl border shadow-xs">
                <div>
                  <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                    <Bell className="w-5 h-5 text-accent" /> {tr("Official Notices & Technical Guidance","অফিসিয়াল নোটিশ ও কারিগরি নির্দেশনা")}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {tr("Official notices from HF Consultancy, site work alerts and holiday schedules.","এইচএফ কনসালটেন্সির অফিসিয়াল বিজ্ঞপ্তি, সাইট কাজের সতর্কতা এবং ছুটির শিডিউল।")}
                  </p>
                </div>
                <Link href="/notices" target="_blank">
                  <Button size="sm" variant="outline" className="text-xs gap-1.5 font-bold">
                    <ExternalLink className="w-3.5 h-3.5" /> {tr("Public Notice Board","পাবলিক নোটিশ বোর্ড")}
                  </Button>
                </Link>
              </div>

              {clientNotices.length === 0 ? (
                <Card className="text-center py-12 border-dashed">
                  <CardContent className="space-y-3">
                    <Bell className="w-12 h-12 text-muted-foreground/60 mx-auto" />
                    <h3 className="text-lg font-bold">{tr("No active notices at the moment","বর্তমানে কোনো সক্রিয় নোটিশ নেই")}</h3>
                    <p className="text-xs text-muted-foreground">
                      {tr("When a new government or institutional notice is published, you will see it here.","নতুন কোনো সরকারি বা প্রাতিষ্ঠানিক নোটিশ প্রকাশিত হলে এখানে দেখতে পাবেন।")}
                    </p>
                  </CardContent>
                </Card>
              ) : (
                clientNotices.map((notice, nIdx) => (
                  <Card
                    key={nIdx}
                    className={`border-2 transition-all shadow-xs ${
                      notice.isPinned ? "border-accent/40 bg-accent/5" : ""
                    }`}
                  >
                    <CardContent className="p-5 space-y-3 text-xs">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 border-b pb-3">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            {notice.isPinned && (
                              <Badge className="bg-accent text-primary font-bold text-[10px] gap-1">
                                <Pin className="w-3 h-3" /> {tr("Pinned","পিন করা")}
                              </Badge>
                            )}
                            {notice.priority === "urgent" && (
                              <Badge className="bg-rose-600 text-white font-bold text-[10px] gap-1">
                                <Flame className="w-3 h-3" /> {tr("Urgent Notice","জরুরি নোটিশ")}
                              </Badge>
                            )}
                            {notice.priority === "important" && (
                              <Badge className="bg-amber-600 text-white font-bold text-[10px] gap-1">
                                {tr("Important","গুরুত্বপূর্ণ")}
                              </Badge>
                            )}
                            <Badge variant="outline" className="text-[10px] capitalize font-semibold">
                              {noticeCategoryLabel(notice.category)}
                            </Badge>
                          </div>
                          <h4 className="text-base font-bold text-foreground pt-1">{notice.title}</h4>
                        </div>
                        <span className="text-[11px] text-muted-foreground shrink-0">
                          {safeFormatDate(notice.publishedAt || notice.createdAt, undefined, locale)}
                        </span>
                      </div>

                      <p className="text-xs text-muted-foreground whitespace-pre-line leading-relaxed bg-muted/30 p-3 rounded-xl border border-border/50">
                        {notice.content}
                      </p>

                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground pt-1">
                        <span>{tr("Published by:","প্রকাশক:")} <strong className="text-foreground">{notice.author}</strong></span>
                        <a
                          href={`https://wa.me/?text=${encodeURIComponent(tr(`📢 *${notice.title}*\n\n${notice.content}\n\n- ${notice.author}\nHF Engineering\nhttps://hf-engineering.vercel.app/client-portal`, `📢 *${notice.title}*\n\n${notice.content}\n\n- ${notice.author}\nএইচএফ ইঞ্জিনিয়ারিং\nhttps://hf-engineering.vercel.app/client-portal`))}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-emerald-600 font-bold hover:underline"
                        >
                          <Share2 className="w-3.5 h-3.5" /> {tr("Share on WhatsApp","হোয়াটসঅ্যাপে শেয়ার")}
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          )}

          {/* Printable Official Cash Memo / Money Receipt Modal */}
          <Dialog open={!!selectedReceipt} onOpenChange={() => setSelectedReceipt(null)}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-6 bg-white text-slate-900">
              {selectedReceipt && (
                <div className="space-y-6">
                  <div className="border border-slate-300 rounded-xl p-6 bg-white shadow-sm space-y-6">
                    <div className="flex items-center justify-between border-b pb-4 border-slate-200">
                      <div className="flex items-center gap-3">
                        <img src="/images/logo.png" alt={tr("HF Design & Engineering Solutions logo","HF Design & Engineering Solutions-এর লোগো")} className="w-12 h-12 object-contain" />
                        <div>
                          <h2 className="text-xl font-black text-slate-900">HF Design &amp; Engineering Solutions</h2>
                          <p className="text-xs font-semibold text-accent uppercase">{tr("Design & Engineering Solutions","ডিজাইন অ্যান্ড ইঞ্জিনিয়ারিং সলিউশনস")}</p>
                        </div>
                      </div>
                      <div className="text-right text-xs text-slate-600">
                        <p className="font-semibold">+880 1778-506500</p>
                        <p>{tr("Dhaka, Bangladesh","ঢাকা, বাংলাদেশ")}</p>
                      </div>
                    </div>

                    <div className="text-center py-1 bg-emerald-50 text-emerald-800 font-extrabold text-xs rounded uppercase">
                      {tr("Official Money Receipt","অফিসিয়াল টাকা গ্রহণের রসিদ / ক্যাশ মেমো")}
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <p className="text-slate-500 font-semibold">{tr("Received From:","গ্রহণ করা হলো:")}</p>
                        <p className="font-bold text-sm text-slate-900">{selectedReceipt.payment.clientName}</p>
                        <p className="text-slate-600">{tr("Phone:","ফোন:")} {selectedReceipt.payment.phone}</p>
                      </div>
                      <div>
                        <p className="text-slate-500 font-semibold">{tr("Project:","প্রজেক্ট:")}</p>
                        <p className="font-bold text-sm text-slate-900">{selectedReceipt.payment.projectTitle}</p>
                        <p className="text-slate-600">{tr("Date:","তারিখ:")} {safeFormatDate(selectedReceipt.installment.paidOn, undefined, locale)}</p>
                      </div>
                    </div>

                    <div className="border border-slate-200 rounded-lg p-3 text-xs flex justify-between items-center bg-slate-50">
                      <div>
                        <p className="font-bold text-slate-800">{selectedReceipt.installment.label}</p>
                        <p className="text-slate-500">{selectedReceipt.installment.note || tr("Official Project Payment","অফিসিয়াল প্রজেক্ট পেমেন্ট")}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-slate-500 text-[10px] uppercase block">{tr("Amount Paid","পরিশোধিত টাকা")}</span>
                        <span className="text-lg font-black text-emerald-700">{formatBDT(selectedReceipt.installment.amount, locale)}</span>
                      </div>
                    </div>

                    <div className="flex justify-between text-xs pt-4 border-t border-slate-200 text-slate-600">
                      <span>{tr("Total Bill:","মোট বিল:")} <strong>{formatBDT(selectedReceipt.payment.totalAmount, locale)}</strong></span>
                      <span>{tr("Total Paid:","মোট পরিশোধিত:")} <strong className="text-emerald-700">{formatBDT(selectedReceipt.payment.paidAmount, locale)}</strong></span>
                      <span>{tr("Balance Due:","বকেয়া:")} <strong className="text-rose-700">{formatBDT(selectedReceipt.payment.dueAmount, locale)}</strong></span>
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 print:hidden">
                    <Button variant="outline" onClick={() => setSelectedReceipt(null)}>
                      {tr("Close","বন্ধ করুন")}
                    </Button>
                    <Button className="gap-2 bg-accent hover:bg-accent/90 text-primary font-bold" onClick={() => window.print()}>
                      <Printer className="w-4 h-4" /> {tr("Print Receipt","রসিদ প্রিন্ট করুন")}
                    </Button>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </div>
    );
  }

  // ==========================================
  // VIEW 2: UNAUTHENTICATED CLIENT VIEW
  // (Login / Register / Quick Search)
  // ==========================================
  return (
    <div className="min-h-screen bg-muted/20 py-5 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-5">
        {/* Header */}
        <div className="text-center space-y-4 bg-gradient-to-br from-[#0B2A4A] via-[#0e3358] to-[#153A60] text-white rounded-3xl px-4 py-7 sm:px-8 shadow-md">
          <div className="flex justify-center mb-2">
            <div className="w-16 h-16 rounded-2xl bg-white border border-border/80 shadow-md p-2 flex items-center justify-center">
              <img src="/images/logo.png" alt={tr("HF Design & Engineering Solutions logo","HF Design & Engineering Solutions-এর লোগো")} className="w-full h-full object-contain" />
            </div>
          </div>
          <Badge variant="outline" className="px-3 py-1 bg-accent text-primary border-accent text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5 mr-1" /> {tr("HF Design & Engineering Solutions — Client Portal","এইচএফ ডিজাইন অ্যান্ড ইঞ্জিনিয়ারিং সলিউশনস — ক্লায়েন্ট পোর্টাল")}
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            {tr("Client Portal — Projects, Payments & Documents","ক্লায়েন্ট পোর্টাল — প্রজেক্ট, পেমেন্ট ও ডকুমেন্ট")}
          </h1>
          <p className="text-white/80 text-sm max-w-2xl mx-auto">
            {tr("Log in to see your project status, drawing downloads, payment receipts and site inspection reports in one place.","আপনার প্রজেক্টের অবস্থা, ড্রয়িং ডাউনলোড, পেমেন্ট রসিদ ও সাইট পরিদর্শনের রিপোর্ট এক জায়গায় দেখতে লগইন করুন।")}
          </p>

          {/* Mode Switcher Buttons */}
          <div className="inline-flex p-1.5 bg-white border border-white/20 rounded-2xl shadow-xs gap-1 max-w-full mx-auto overflow-x-auto">
            <button
              onClick={() => setAuthMode("login")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all ${
                authMode === "login"
                  ? "bg-primary text-white shadow-xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <LogIn className="w-4 h-4" /> {tr("Login","লগইন")}
            </button>
            <button
              onClick={() => setAuthMode("register")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all ${
                authMode === "register"
                  ? "bg-primary text-white shadow-xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <UserPlus className="w-4 h-4" /> {tr("New Registration","নতুন রেজিস্ট্রেশন")}
            </button>
            <button
              onClick={() => setAuthMode("search")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all ${
                authMode === "search"
                  ? "bg-primary text-white shadow-xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <Search className="w-4 h-4" /> {tr("Quick Search","কুইক সার্চ")}
            </button>
          </div>
        </div>

        {/* 1. LOGIN FORM */}
        {authMode === "login" && (
          <Card className="max-w-md mx-auto border-2 shadow-sm">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-xl font-bold">{tr("Login to Client Account","ক্লায়েন্ট একাউন্টে লগইন")}</CardTitle>
              <CardDescription className="text-xs">
                {tr("Log in with your mobile number and password","আপনার মোবাইল নম্বর ও পাসওয়ার্ড দিয়ে লগইন করুন")}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground">{tr("Mobile Number or Email","মোবাইল নম্বর বা ইমেইল")}</label>
                  <Input
                    type="text"
                    required
                    placeholder={tr("e.g. 017XXXXXXXX","যেমন: 017XXXXXXXX")}
                    value={loginPhone}
                    onChange={(e) => setLoginPhone(e.target.value)}
                    className="h-11 rounded-xl text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground">{tr("Password","পাসওয়ার্ড")}</label>
                  <Input
                    type="password"
                    required
                    placeholder={tr("Enter your password","আপনার পাসওয়ার্ড দিন")}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="h-11 rounded-xl text-sm"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loginLoading}
                  className="w-full h-11 rounded-xl font-bold bg-accent hover:bg-accent/90 text-primary gap-2"
                >
                  {loginLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogIn className="w-4 h-4" />}
                  {tr("Login","লগইন করুন")}
                </Button>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setAuthMode("register")}
                    className="text-xs text-muted-foreground hover:text-accent font-semibold"
                  >
                    {tr("No account?","অ্যাকাউন্ট নেই?")} <span className="text-accent underline font-bold">{tr("Create a new account","নতুন একাউন্ট খুলুন")}</span>
                  </button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* 2. REGISTER FORM */}
        {authMode === "register" && (
          <Card className="max-w-lg mx-auto border-2 shadow-sm">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-xl font-bold">{tr("New Client Registration","নতুন ক্লায়েন্ট রেজিস্ট্রেশন")}</CardTitle>
              <CardDescription className="text-xs">
                {tr("After registration, our team will verify and link your project file","রেজিস্ট্রেশনের পর আমাদের টিম যাচাই করে আপনার প্রজেক্ট ফাইল যুক্ত করে দেবে")}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground">{tr("Your Full Name *","আপনার পূর্ণ নাম *")}</label>
                  <Input
                    required
                    placeholder={tr("e.g. Md. Kamrul Hasan","যেমন: মোঃ কামরুল হাসান")}
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="h-11 rounded-xl text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground">{tr("Mobile Number (valid 11 digits) *","মোবাইল নম্বর (সঠিক ১১ ডিজিট) *")}</label>
                  <Input
                    required
                    type="tel"
                    placeholder={tr("e.g. 01711223344","যেমন: 01711223344")}
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    className="h-11 rounded-xl text-sm font-mono"
                  />
                  <p className="text-[11px] text-muted-foreground">
                    {tr("The number on which your project updates or drawings were given","যে নম্বরে আপনার প্রজেক্টের আপডেট বা ড্রয়িং দেওয়া হয়েছে")}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground">{tr("Password (at least 6 characters) *","পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর) *")}</label>
                  <Input
                    required
                    type="password"
                    placeholder={tr("Create a password","পাসওয়ার্ড তৈরি করুন")}
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    className="h-11 rounded-xl text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground">{tr("Email Address (Optional)","ইমেইল ঠিকানা (ঐচ্ছিক)")}</label>
                    <Input
                      type="email"
                      placeholder="client@example.com"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      className="h-11 rounded-xl text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground">{tr("Project File ID (Optional)","প্রজেক্ট ফাইল আইডি (ঐচ্ছিক)")}</label>
                    <Input
                      placeholder={tr("e.g. HF-20261101-0001","যেমন: HF-20261101-0001")}
                      value={regFileId}
                      onChange={(e) => setRegFileId(e.target.value)}
                      className="h-11 rounded-xl text-sm uppercase font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground">{tr("Current Address / Area (Optional)","বর্তমান ঠিকানা / এলাকা (ঐচ্ছিক)")}</label>
                  <Input
                    placeholder={tr("e.g. Uttara, Dhaka","যেমন: উত্তরা, ঢাকা")}
                    value={regAddress}
                    onChange={(e) => setRegAddress(e.target.value)}
                    className="h-11 rounded-xl text-sm"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={regLoading}
                  className="w-full h-11 rounded-xl font-bold bg-accent hover:bg-accent/90 text-primary gap-2"
                >
                  {regLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <UserPlus className="w-4 h-4" />}
                  {tr("Complete Registration","রেজিস্ট্রেশন সম্পন্ন করুন")}
                </Button>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setAuthMode("login")}
                    className="text-xs text-muted-foreground hover:text-accent font-semibold"
                  >
                    {tr("Already have an account?","ইতোমধ্যে একাউন্ট আছে?")} <span className="text-accent underline font-bold">{tr("Login","লগইন করুন")}</span>
                  </button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* 3. GUEST QUICK SEARCH */}
        {authMode === "search" && (
          <div className="space-y-6">
            <form onSubmit={handleQuickSearch} className="max-w-xl mx-auto flex gap-2 pt-2">
              <div className="relative flex-1">
                <Search className="w-5 h-5 absolute left-3.5 top-3 text-muted-foreground" />
                <Input
                  className="pl-11 h-12 bg-background text-sm sm:text-base rounded-xl shadow-sm border-2 focus-visible:ring-accent"
                  placeholder={tr("e.g. 01711... or HF-20261101-0001","যেমন: 01711... বা HF-20261101-0001")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button type="submit" disabled={searchLoading} className="h-12 px-6 rounded-xl font-bold bg-accent hover:bg-accent/90">
                {searchLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : tr("Search","খুঁজুন")}
              </Button>
            </form>

            {searched && searchProjects.length === 0 && !searchLoading && (
              <Card className="text-center py-12 border-dashed">
                <CardContent className="space-y-3">
                  <AlertCircle className="w-12 h-12 text-muted-foreground/60 mx-auto" />
                  <h3 className="text-lg font-bold">{tr("No records found","কোনো রেকর্ড পাওয়া যায়নি")}</h3>
                  <p className="text-sm text-muted-foreground max-w-md mx-auto">
                    {tr(`No plan or payment matches "${searchQuery}". Please enter the correct phone number or file ID.`, `"${searchQuery}" এর সাথে মিলে এমন কোনো প্ল্যান বা পেমেন্ট পাওয়া যায়নি। অনুগ্রহ করে সঠিক ফোন নম্বর বা ফাইল আইডি দিন।`)}
                  </p>
                  <div className="pt-2">
                    <a href="tel:+8801778506500">
                      <Button variant="outline" size="sm" className="gap-2">
                        <Phone className="w-4 h-4" /> {tr("Hotline:","হটলাইন:")} +880 1778-506500
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>
            )}

            {searchProjects.map((project, pIdx) => {
              const mainPayment = project.payments && project.payments.length > 0 ? project.payments[0] : null;

              return (
                <Card key={pIdx} className="overflow-hidden border-2 shadow-sm">
                  <CardHeader className="bg-card border-b pb-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <CardTitle className="text-xl font-bold text-foreground">
                            {project.projectTitle}
                          </CardTitle>
                          <Badge variant="outline" className="text-xs capitalize font-bold text-accent bg-accent/5">
                            {statusLabel(project.currentStatus)}
                          </Badge>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                          <span>{tr("Client:","ক্লায়েন্ট:")} <strong className="text-foreground">{project.clientName}</strong></span>
                          <span>{tr("File ID:","ফাইল আইডি:")} <strong className="font-mono text-foreground">{project.fileId}</strong></span>
                          {project.location && (
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-accent" /> {project.location}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Link href={`/verify/${encodeURIComponent(project.fileId || "")}`} target="_blank">
                          <Button size="sm" variant="outline" className="gap-1.5 text-xs font-bold border-emerald-500/40 text-emerald-700 hover:bg-emerald-50">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> {tr("Verify Certificate","সনদ ভেরিফাই")}
                          </Button>
                        </Link>
                        <a
                          href={`https://wa.me/8801778506500?text=${encodeURIComponent(tr(`Hello HF, I am checking my project ${project.projectTitle} (File: ${project.fileId})`, `আসসালামু আলাইকুম, আমি আমার প্রজেক্ট ${project.projectTitle} (ফাইল: ${project.fileId}) সম্পর্কে জানতে চাই`))}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Button size="sm" className="gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs">
                            <MessageCircle className="w-3.5 h-3.5" /> {tr("Engineer Advice","ইঞ্জিনিয়ার পরামর্শ")}
                          </Button>
                        </a>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t space-y-1.5">
                      <div className="flex justify-between items-center text-xs font-bold">
                        <span className="text-muted-foreground">{tr("Overall Work Progress","কাজের মোট অগ্রগতি")}</span>
                        <span className="text-accent font-black text-sm">{num(project.progressPercentage || 0)}%{tr(" complete"," সম্পন্ন")}</span>
                      </div>
                      <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-accent transition-all duration-700 rounded-full"
                          style={{ width: `${Math.min(100, Math.max(0, project.progressPercentage || 0))}%` }}
                        />
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="p-6 space-y-6">
                    {/* Milestones */}
                    {project.milestones && project.milestones.length > 0 && (
                      <div className="space-y-3">
                        <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-accent" /> {tr("Project Milestones","প্রজেক্ট মাইলস্টোন")}
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                          {project.milestones.map((m: any, mIdx: number) => (
                            <div
                              key={mIdx}
                              className={`p-3 rounded-xl border flex items-start gap-2.5 text-xs ${
                                m.status === "completed"
                                  ? "bg-emerald-500/5 border-emerald-500/20 text-emerald-800"
                                  : "bg-muted/40 border-border text-muted-foreground"
                              }`}
                            >
                              {m.status === "completed" ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                              ) : (
                                <Clock className="w-4 h-4 text-muted-foreground shrink-0" />
                              )}
                              <div>
                                <p className="font-bold">{m.title}</p>
                                <span className="text-[10px] uppercase">{statusLabel(m.status)}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Documents */}
                    {project.documents && project.documents.length > 0 && (
                      <div className="space-y-3 pt-2">
                        <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                          <FileText className="w-4 h-4 text-accent" /> {tr("Approved Drawings & Documents","অনুমোদিত ড্রয়িং ও ডকুমেন্টস")}
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {project.documents.map((doc: any, dIdx: number) => (
                            <div key={dIdx} className="flex items-center justify-between p-3 rounded-xl border bg-card">
                              <div>
                                <p className="font-semibold text-xs text-foreground">{doc.name}</p>
                                <p className="text-[10px] text-muted-foreground">{safeFormatDate(doc.uploadedAt, undefined, locale)}</p>
                              </div>
                              <a href={doc.url} target="_blank" rel="noopener noreferrer">
                                <Button size="sm" variant="outline" className="gap-1 text-xs h-8">
                                  <Download className="w-3.5 h-3.5" /> {tr("Download","ডাউনলোড")}
                                </Button>
                              </a>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Payment Ledger */}
                    {mainPayment && (
                      <div className="space-y-3 pt-2">
                        <div className="flex justify-between items-center">
                          <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                            <Banknote className="w-4 h-4 text-accent" /> {tr("Payment Ledger","পেমেন্ট লেজার")}
                          </h4>
                          <Link
                            href={`/pay?fileId=${project.fileId}&phone=${project.phone}&name=${encodeURIComponent(project.clientName)}&title=${encodeURIComponent(project.projectTitle)}&amount=${mainPayment.dueAmount > 0 ? mainPayment.dueAmount : ''}`}
                          >
                            <Button size="sm" className="h-8 font-bold gap-1.5 bg-accent text-white text-xs">
                              <CreditCard className="w-3.5 h-3.5" /> {tr("Pay Online","অনলাইনে পরিশোধ")}
                            </Button>
                          </Link>
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                          <div className="p-3 rounded-xl border bg-muted/30 text-xs">
                            <span className="text-muted-foreground">{tr("Total Contract","মোট চুক্তি")}</span>
                            <p className="text-base font-black mt-0.5">{formatBDT(mainPayment.totalAmount, locale)}</p>
                          </div>
                          <div className="p-3 rounded-xl border bg-emerald-500/5 text-xs">
                            <span className="text-emerald-700 font-semibold">{tr("Paid","পরিশোধিত")}</span>
                            <p className="text-base font-black text-emerald-700 mt-0.5">{formatBDT(mainPayment.paidAmount, locale)}</p>
                          </div>
                          <div className="p-3 rounded-xl border bg-amber-500/5 text-xs">
                            <span className="text-amber-700 font-semibold">{tr("Due","বকেয়া")}</span>
                            <p className="text-base font-black text-amber-700 mt-0.5">{formatBDT(mainPayment.dueAmount, locale)}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>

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

export default function ClientPortalPage() {
  return (
    <Suspense
      fallback={<div className="flex items-center justify-center min-h-[60vh]"><Loader2 className="w-8 h-8 animate-spin" /></div>}
    >
      <ClientPortalPageContent />
    </Suspense>
  );
}
