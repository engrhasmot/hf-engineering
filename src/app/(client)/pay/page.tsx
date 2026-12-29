"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { 
  CreditCard, 
  Copy, 
  Check, 
  ShieldCheck, 
  Phone, 
  MessageCircle, 
  Clock, 
  CheckCircle2, 
  Building2, 
  Loader2, 
  ArrowRight,
  FileCheck
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const OFFICIAL_BKASH = "01631186218";
const OFFICIAL_NAGAD = "01631186218";

function OnlinePaymentPageContent() {
  const { locale, tr } = useLanguage();
  const searchParams = useSearchParams();
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    clientName: searchParams.get("name") || "",
    phone: searchParams.get("phone") || "",
    planFileRef: searchParams.get("fileId") || "",
    projectTitle: searchParams.get("title") || "",
    amount: searchParams.get("amount") || "",
    method: "bkash",
    senderPhone: "",
    transactionId: "",
    note: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<any>(null);

  const copyToClipboard = (text: string, field: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedField(field);
      toast.success(tr(`${text} copied!`, `${text} কপি করা হয়েছে!`));
      setTimeout(() => setCopiedField(null), 2500);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.clientName.trim() || !formData.phone.trim()) {
      toast.error(tr("Please enter your name and phone number", "অনুগ্রহ করে আপনার নাম ও ফোন নম্বর লিখুন"));
      return;
    }
    if (!formData.amount || Number(formData.amount) <= 0) {
      toast.error(tr("Please enter the correct amount", "অনুগ্রহ করে সঠিক টাকার পরিমাণ দিন"));
      return;
    }
    if (!formData.senderPhone.trim()) {
      toast.error(tr("Enter the number you sent the money from", "যে নম্বর থেকে টাকা পাঠিয়েছেন তা লিখুন"));
      return;
    }
    if (!formData.transactionId.trim()) {
      toast.error(tr("Transaction ID (TrxID) is required", "ট্রানজেকশন আইডি (TrxID) অবশ্যই দিতে হবে"));
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok) {
        setSubmittedData(data.submission);
        toast.success(tr("Payment information submitted successfully!", "পেমেন্ট তথ্য সফলভাবে জমা হয়েছে!"));
      } else {
        toast.error(data.error || tr("Failed to submit payment information", "পেমেন্ট তথ্য জমা দিতে ব্যর্থ হয়েছে"));
      }
    } catch {
      toast.error(tr("Network problem, please try again", "নেটওয়ার্ক সমস্যা, অনুগ্রহ করে আবার চেষ্টা করুন"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-muted/20 py-5 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-5">
        {/* Header */}
        <div className="text-center space-y-3 bg-gradient-to-br from-[#0B2A4A] via-[#0e3358] to-[#153A60] text-white rounded-3xl px-4 py-7 sm:px-8 shadow-md">
          <div className="flex justify-center mb-2">
            <div className="w-16 h-16 rounded-2xl bg-white border border-border/80 shadow-md p-2 flex items-center justify-center">
              <img src="/images/logo.png" alt={tr("HF Design & Engineering Solutions logo", "এইচএফ ডিজাইন অ্যান্ড ইঞ্জিনিয়ারিং সলিউশনস লোগো")} className="w-full h-full object-contain" />
            </div>
          </div>
          <Badge variant="outline" className="px-3 py-1 bg-accent text-primary border-accent text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5 mr-1" /> {tr("Official Payment Page · Manual bKash / Nagad", "অফিসিয়াল পেমেন্ট পেজ · ম্যানুয়াল বিকাশ / নগদ")}
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            {tr("Pay Fees and Installments", "ফি ও কিস্তি পরিশোধ")}
          </h1>
          <p className="text-sm text-white/80 max-w-xl mx-auto">
            {tr("Send money via bKash / Nagad and submit the TrxID. This is not a payment gateway — our team verifies every payment manually.", "বিকাশ / নগদে সেন্ড মানি করে TrxID জমা দিন। এটি কোনো পেমেন্ট গেটওয়ে নয় — প্রতিটি পেমেন্ট আমাদের টিম ম্যানুয়ালি যাচাই করে।")}
          </p>
        </div>

        {/* Success Confirmation State */}
        {submittedData ? (
          <Card className="border-2 border-emerald-500/30 shadow-lg text-center p-8 bg-card space-y-6">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-foreground">{tr("Submitted for verification", "যাচাইয়ের জন্য জমা হয়েছে")}</h2>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                {locale === "bn" ? (<>ধন্যবাদ! আপনার <strong>৳{Number(submittedData.amount).toLocaleString("bn-BD")}</strong> টাকার পেমেন্ট তথ্য (TrxID: <span className="font-mono font-bold text-accent">{submittedData.transactionId}</span>) আমাদের অ্যাডমিন সিস্টেমে জমা হয়েছে।</>) : (<>Thank you! Your payment information for <strong>৳{Number(submittedData.amount).toLocaleString("en-IN")}</strong> (TrxID: <span className="font-mono font-bold text-accent">{submittedData.transactionId}</span>) has been submitted to our admin system.</>)}
              </p>
            </div>

            <div className="p-4 bg-muted/30 rounded-xl border border-border max-w-md mx-auto text-xs text-left space-y-2">
              <p className="font-semibold text-foreground flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-accent" /> {tr("Next steps and verification:", "পরবর্তী ধাপ ও ভেরিফিকেশন:")}
              </p>
              <ul className="list-disc pl-4 space-y-1 text-muted-foreground">
                <li>{tr("Our team will check the bKash/Nagad statement and confirm the payment — this is not an instant confirmation.", "আমাদের টিম বিকাশ/নগদ স্টেটমেন্ট যাচাই করে পেমেন্ট নিশ্চিত করবে — এটি তাৎক্ষণিক নিশ্চিতকরণ নয়।")}</li>
                <li>{tr("Once verification is complete, the cash memo / receipt will be available in your client portal.", "যাচাই সম্পন্ন হলে ক্যাশ মেমো / রসিদ আপনার ক্লায়েন্ট পোর্টালে পাওয়া যাবে।")}</li>
                <li>{locale === "bn" ? (<>যাচাইয়ের পর <Link href="/client-portal" className="text-primary underline font-semibold">ক্লায়েন্ট পোর্টাল</Link>-এ পরিশোধিত / বকেয়া হিসাব আপডেট হবে। TrxIDটি যাচাই শেষ না হওয়া পর্যন্ত সংরক্ষণ করুন।</>) : (<>After verification, the Paid / Due balance will be updated in the <Link href="/client-portal" className="text-primary underline font-semibold">client portal</Link>. Keep the TrxID until verification is complete.</>)}</li>
              </ul>
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link href="/client-portal">
                <Button variant="default" className="font-bold bg-accent hover:bg-accent/90 text-primary">
                  {tr("Go to client portal", "ক্লায়েন্ট পোর্টালে যান")}
                </Button>
              </Link>
              <a href="tel:+8801778506500">
                <Button variant="outline" className="gap-2">
                  <Phone className="w-4 h-4" /> {tr("Helpline: 01778-506500", "হেল্পলাইন: 01778-506500")}
                </Button>
              </a>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Official Payment Numbers & Instructions */}
            <div className="lg:col-span-5 space-y-6">
              {/* bKash Card */}
              <Card onClick={() => setFormData((p) => ({ ...p, method: "bkash" }))} className={`cursor-pointer border-2 overflow-hidden transition-all ${formData.method === "bkash" ? "border-pink-500 bg-pink-500/10 ring-2 ring-pink-500/30" : "border-pink-500/20 bg-pink-500/5"}`}>
                <CardHeader className="pb-3 flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-lg font-black text-pink-700 flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-pink-600 text-white font-black text-xs">bKash</span>
                      {tr("bKash Payment", "বিকাশ পেমেন্ট")}
                    </CardTitle>
                    <CardDescription className="text-xs">{tr("Personal / Send Money", "পার্সোনাল / সেন্ড মানি")}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 text-xs">
                  <div className="p-3 bg-white rounded-xl border border-pink-200 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-muted-foreground uppercase font-bold block">{tr("Official number", "অফিসিয়াল নম্বর")}</span>
                      <span className="font-mono text-base font-black text-slate-900">01631-186218</span>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 text-xs gap-1 border-pink-300 text-pink-700 hover:bg-pink-100"
                      onClick={() => copyToClipboard(OFFICIAL_BKASH, "bkash")}
                    >
                      {copiedField === "bkash" ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedField === "bkash" ? tr("Copied", "কপি হয়েছে") : tr("Copy", "কপি")}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Nagad Card */}
              <Card onClick={() => setFormData((p) => ({ ...p, method: "nagad" }))} className={`cursor-pointer border-2 overflow-hidden transition-all ${formData.method === "nagad" ? "border-orange-500 bg-orange-500/10 ring-2 ring-orange-500/30" : "border-orange-500/20 bg-orange-500/5"}`}>
                <CardHeader className="pb-3 flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-lg font-black text-orange-700 flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-orange-600 text-white font-black text-xs">Nagad</span>
                      {tr("Nagad Payment", "নগদ পেমেন্ট")}
                    </CardTitle>
                    <CardDescription className="text-xs">{tr("Personal / Send Money", "পার্সোনাল / সেন্ড মানি")}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 text-xs">
                  <div className="p-3 bg-white rounded-xl border border-orange-200 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-muted-foreground uppercase font-bold block">{tr("Official number", "অফিসিয়াল নম্বর")}</span>
                      <span className="font-mono text-base font-black text-slate-900">01631-186218</span>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 text-xs gap-1 border-orange-300 text-orange-700 hover:bg-orange-100"
                      onClick={() => copyToClipboard(OFFICIAL_NAGAD, "nagad")}
                    >
                      {copiedField === "nagad" ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedField === "nagad" ? tr("Copied", "কপি হয়েছে") : tr("Copy", "কপি")}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Instructions Guide */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-bold flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-accent" /> {tr("How to send money", "যেভাবে টাকা পাঠাবেন")}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2.5 text-xs text-muted-foreground">
                  <div className="flex gap-2.5 items-start">
                    <span className="w-5 h-5 rounded-full bg-accent/10 text-accent font-bold flex items-center justify-center shrink-0 text-[11px]">{tr("1", "১")}</span>
                    {locale === "bn" ? <p>আপনার <strong>বিকাশ</strong> বা <strong>নগদ</strong> অ্যাপে প্রবেশ করে <strong>"সেন্ড মানি"</strong> অপশন সিলেক্ট করুন।</p> : <p>Open your <strong>bKash</strong> or <strong>Nagad</strong> app and select the <strong>"Send Money"</strong> option.</p>}
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <span className="w-5 h-5 rounded-full bg-accent/10 text-accent font-bold flex items-center justify-center shrink-0 text-[11px]">{tr("2", "২")}</span>
                    {locale === "bn" ? <p>প্রাপক নম্বরে <strong>01631-186218</strong> লিখুন এবং নির্ধারিত টাকার পরিমাণ পাঠিয়ে কনফার্ম করুন।</p> : <p>Enter <strong>01631-186218</strong> as the recipient number, send the set amount and confirm.</p>}
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <span className="w-5 h-5 rounded-full bg-accent/10 text-accent font-bold flex items-center justify-center shrink-0 text-[11px]">{tr("3", "৩")}</span>
                    {locale === "bn" ? <p>সফল লেনদেনের পর স্ক্রিনে দেখানো <strong>TrxID (ট্রানজেকশন আইডি)</strong> কপি করে পাশের ফর্মে সাবমিট করুন।</p> : <p>After a successful transaction, copy the <strong>TrxID (Transaction ID)</strong> shown on screen and submit it in the form beside.</p>}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column: Submission Form */}
            <div className="lg:col-span-7">
              <Card className="border-2 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-xl font-bold flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-primary" /> {tr("Submit payment information", "পেমেন্টের তথ্য জমা দিন")}
                  </CardTitle>
                  <CardDescription>
                    {tr("Fill in the information below after sending the money. Keep the TrxID until verification is complete.", "টাকা পাঠানোর পর নিচের তথ্য পূরণ করুন। TrxID যাচাই শেষ না হওয়া পর্যন্ত সংরক্ষণ করুন।")}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label>{tr("Your name (Client Name) *", "আপনার নাম *")}</Label>
                        <Input
                          required
                          value={formData.clientName}
                          onChange={(e) => setFormData((p) => ({ ...p, clientName: e.target.value }))}
                          placeholder={tr("e.g. Md. Kamrul Islam", "যেমন: মোঃ কামরুল ইসলাম")}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label>{tr("Your phone number (Phone) *", "আপনার ফোন নম্বর *")}</Label>
                        <Input
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
                          placeholder={tr("01700000000", "যেমন: 01700000000")}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label>{tr("Project name / description", "প্রজেক্টের নাম / বিবরণ")}</Label>
                        <Input
                          value={formData.projectTitle}
                          onChange={(e) => setFormData((p) => ({ ...p, projectTitle: e.target.value }))}
                          placeholder={tr("e.g. Kamrul Villa (Mirpur)", "যেমন: কামরুল ভিলা (মিরপুর)")}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label>{tr("File ID (if known)", "ফাইল আইডি (জানা থাকলে)")}</Label>
                        <Input
                          value={formData.planFileRef}
                          onChange={(e) => setFormData((p) => ({ ...p, planFileRef: e.target.value }))}
                          placeholder={tr("e.g. HF-20261101-0001", "যেমন: HF-20261101-0001")}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label>{tr("Payment method (Method) *", "পেমেন্ট মাধ্যম *")}</Label>
                        <select
                          className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm font-semibold"
                          value={formData.method}
                          onChange={(e) => setFormData((p) => ({ ...p, method: e.target.value }))}
                        >
                          <option value="bkash">{tr("bKash", "বিকাশ")}</option>
                          <option value="nagad">{tr("Nagad", "নগদ")}</option>
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <Label>{tr("Amount (Amount in BDT) *", "টাকার পরিমাণ *")}</Label>
                        <Input
                          required
                          type="number"
                          min="1"
                          value={formData.amount}
                          onChange={(e) => setFormData((p) => ({ ...p, amount: e.target.value }))}
                          placeholder={tr("e.g. 15000", "যেমন: ১৫০০০")}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label>{tr("Number you sent money from (Sender No) *", "যে নম্বর থেকে টাকা পাঠিয়েছেন *")}</Label>
                        <Input
                          required
                          value={formData.senderPhone}
                          onChange={(e) => setFormData((p) => ({ ...p, senderPhone: e.target.value }))}
                          placeholder={tr("01600000000", "যেমন: 01600000000")}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label>{tr("Transaction ID (TrxID) *", "ট্রানজেকশন আইডি (TrxID) *")}</Label>
                        <Input
                          required
                          className="font-mono uppercase tracking-wider"
                          value={formData.transactionId}
                          onChange={(e) => setFormData((p) => ({ ...p, transactionId: e.target.value }))}
                          placeholder={tr("e.g. 9X7AB2CD", "যেমন: 9X7AB2CD")}
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label>{tr("Note or extra information (Optional)", "নোট বা অতিরিক্ত তথ্য (ঐচ্ছিক)")}</Label>
                      <Input
                        value={formData.note}
                        onChange={(e) => setFormData((p) => ({ ...p, note: e.target.value }))}
                        placeholder={tr("e.g. Payment for the 2nd installment", "যেমন: ২য় কিস্তি বাবদ পরিশোধ")}
                      />
                    </div>

                    <div className="pt-2">
                      <Button
                        type="submit"
                        disabled={submitting}
                        className="w-full h-12 font-bold text-base bg-accent hover:bg-accent/90 text-primary gap-2"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            {tr("Submitting...", "জমা হচ্ছে...")}
                          </>
                        ) : (
                          <>
                            {tr("Submit for manual verification", "ম্যানুয়াল যাচাইয়ের জন্য জমা দিন")} <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function OnlinePaymentPage() {
  return (
    <Suspense
      fallback={<div className="flex items-center justify-center min-h-[60vh]"><Loader2 className="w-8 h-8 animate-spin" /></div>}
    >
      <OnlinePaymentPageContent />
    </Suspense>
  );
}
