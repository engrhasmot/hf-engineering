"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, Calculator, PhoneCall, Minus, Plus, CheckCircle2, Building2, PaintBucket, Wrench, HardHat } from "lucide-react";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { SITE_CONFIG } from "@/lib/constants";
import EstimatePDFExport from "@/components/estimator/EstimatePDFExport";
import { useLanguage, type Locale } from "@/context/LanguageContext";

type QualityType = "standard" | "premium" | "luxury";

interface BreakdownItem {
  label: string;
  percentage: number;
  min: number;
  max: number;
}

interface EstimateData {
  inquiryId: string;
  totalArea: number;
  floors: number;
  areaPerFloor: number;
  quality: QualityType;
  rate: number;
  minCost: number;
  maxCost: number;
  breakdown: {
    civil: BreakdownItem;
    finishing: BreakdownItem;
    electrical: BreakdownItem;
    fees: BreakdownItem;
  };
}

const QUALITY_CONFIG: Record<QualityType, { label: string; labelBn: string; rate: number; desc: string; descBn: string; icon: string }> = {
  standard: { label: "Standard", labelBn: "স্ট্যান্ডার্ড", rate: 1800, desc: "Standard brick, ceramic tiles & regular fittings", descBn: "স্ট্যান্ডার্ড ইট, সিরামিক টাইলস ও সাধারণ ফিটিংস", icon: "🏠" },
  premium: { label: "Premium", labelBn: "প্রিমিয়াম", rate: 2200, desc: "Premium ceramic/marble, branded fittings & exterior design", descBn: "প্রিমিয়াম সিরামিক/মার্বেল, ব্র্যান্ডেড ফিটিংস ও এক্সটেরিয়র ডিজাইন", icon: "🏛️" },
  luxury: { label: "Luxury", labelBn: "লাক্সারি", rate: 2800, desc: "High-end 3D finishing, imported tiles, glass facade & automation", descBn: "উচ্চমানের 3D ফিনিশিং, আমদানি করা টাইলস, গ্লাস ফ্যাসাড ও অটোমেশন", icon: "✨" },
};

// Breakdown labels come from the API in English; the keys are known, so
// show the paired label for the active language (fallback: API label).
const BREAKDOWN_LABELS: Record<string, { en: string; bn: string }> = {
  civil: { en: "Civil Structure & Foundation", bn: "সিভিল স্ট্রাকচার ও ফাউন্ডেশন" },
  finishing: { en: "Finishing Works (Tiles, Paint, Doors/Windows)", bn: "ফিনিশিং কাজ (টাইলস, রং, দরজা/জানালা)" },
  electrical: { en: "Plumbing & Electrical", bn: "প্লাম্বিং ও ইলেকট্রিক্যাল" },
  fees: { en: "Architecture, Engineering & Supervision", bn: "আর্কিটেকচার, ইঞ্জিনিয়ারিং ও সুপারভিশন" },
};

const BREAKDOWN_ICONS: Record<string, React.ReactNode> = {
  civil: <Building2 className="w-5 h-5" />,
  finishing: <PaintBucket className="w-5 h-5" />,
  electrical: <Wrench className="w-5 h-5" />,
  fees: <HardHat className="w-5 h-5" />,
};

function formatBDT(value: number, locale: Locale = "en"): string {
  if (value >= 10000000) return `${(value / 10000000).toFixed(2)} ${locale === "bn" ? "কোটি" : "Crore"}`;
  return `${(value / 100000).toFixed(2)} ${locale === "bn" ? "লক্ষ" : "Lakh"}`;
}

function formatBdtShort(value: number): string {
  return `৳ ${value.toLocaleString("en-BD")}`;
}

export default function CostEstimator() {
  const { locale, tr } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<EstimateData | null>(null);
  const [showBreakdown, setShowBreakdown] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState<number>(1200);
  const [floors, setFloors] = useState<number>(1);
  const [quality, setQuality] = useState<QualityType>("standard");
  const [activeTab, setActiveTab] = useState<"form" | "result">("form");

  const handleFloorsChange = useCallback((delta: number) => {
    setFloors(prev => Math.max(1, Math.min(20, prev + delta)));
  }, []);

  const resetForm = () => {
    setName("");
    setPhone("");
    setArea(1200);
    setFloors(1);
    setQuality("standard");
    setResult(null);
    setActiveTab("form");
    setShowBreakdown(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      toast.error(tr("Please enter your name and phone number", "অনুগ্রহ করে আপনার নাম ও ফোন নম্বর দিন"));
      return;
    }
    if (!/^(?:\+?880)?\d{10,11}$/.test(phone.replace(/[\s-]/g, ""))) {
      toast.error(tr("Please enter a valid Bangladeshi phone number", "অনুগ্রহ করে সঠিক বাংলাদেশি ফোন নম্বর দিন"));
      return;
    }
    if (!area || area < 100) {
      toast.error(tr("Minimum 100 sq. ft. area required", "সর্বনিম্ন ১০০ বর্গফুট এলাকা প্রয়োজন"));
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, areaSqFt: area, floors, quality }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || tr("Failed to calculate", "হিসাব করতে ব্যর্থ হয়েছে"));
      setResult(data.data);
      setActiveTab("result");
      toast.success(tr("Your cost estimate is ready!", "আপনার খরচের হিসাব প্রস্তুত!"));
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const getWhatsAppMessage = () => {
    if (!result) return "";
    const totalArea = result.totalArea;
    return locale === "bn"
      ? `আসসালামু আলাইকুম ইঞ্জিনিয়ার হাসমত,
আমি আপনার ওয়েবসাইটে আমার প্রজেক্টের খরচের হিসাব করেছি।

*প্রজেক্টের বিবরণ:*
- এলাকা: প্রতি তলায় ${result.areaPerFloor} বর্গফুট × ${result.floors} তলা = ${totalArea.toLocaleString()} বর্গফুট
- মান: ${QUALITY_CONFIG[result.quality].labelBn}
- আনুমানিক খরচের পরিসর: ${formatBDT(result.minCost, locale)} - ${formatBDT(result.maxCost, locale)} টাকা

আমি বিস্তারিত BOQ ও পরামর্শ চাই। অনুগ্রহ করে পরবর্তী ধাপ সম্পর্কে জানান।`
      : `Hello Engr. Hasmot,
I calculated a cost estimate for my project on your website.

*Project Details:*
- Area: ${result.areaPerFloor} sq.ft per floor × ${result.floors} floor(s) = ${totalArea.toLocaleString()} sq.ft
- Quality: ${QUALITY_CONFIG[result.quality].label}
- Estimated Cost Range: ${formatBDT(result.minCost)} - ${formatBDT(result.maxCost)} BDT

I would like a detailed BOQ and consultation. Please guide me on the next steps.`;
  };

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(getWhatsAppMessage())}`;

  const step = activeTab === "result" ? 3 : 1;
  return (
    <div className="w-full max-w-5xl mx-auto space-y-5">
      {/* Step indicator */}
      <ol className="flex items-center gap-2 sm:gap-3" aria-label={tr("Estimator steps", "হিসাবের ধাপসমূহ")}>
        {[tr("Project Details", "প্রজেক্টের বিবরণ"), tr("Construction Quality", "নির্মাণের মান"), tr("Your Estimate", "আপনার হিসাব")].map((label, i) => {
          const n = i + 1;
          const done = step > n || (activeTab === "form" && n === 2);
          const current = step === n || (activeTab === "form" && n === 1);
          return (
            <li key={label} className="flex flex-1 items-center gap-2">
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${current || done ? "bg-accent text-primary" : "bg-muted text-muted-foreground"}`}>{n}</span>
              <span className={`text-xs font-bold sm:text-sm ${current ? "text-primary" : "text-muted-foreground"}`}>{label}</span>
              {n < 3 && <span className="h-px flex-1 bg-border" aria-hidden />}
            </li>
          );
        })}
      </ol>
      <AnimatePresence mode="wait">
        {activeTab === "form" ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="border-border shadow-xl overflow-hidden rounded-2xl">
              <CardContent className="p-5 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Row 1: Name & Phone */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-bold">{tr("Full Name", "পূর্ণ নাম")} *</Label>
                    <Input id="name" placeholder={tr("e.g. Md. Anisur Rahman", "যেমন: মোঃ আনিসুর রহমান")} value={name} onChange={e => setName(e.target.value)} required className="h-12 text-base" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-sm font-bold">{tr("Mobile Number", "মোবাইল নম্বর")} *</Label>
                      <Input id="phone" type="tel" placeholder="017XXXXXXXX" value={phone} onChange={e => setPhone(e.target.value)} required className="h-12 text-base" />
                    </div>
                  </div>

                  {/* Row 2: Area & Floors */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="area" className="text-sm font-bold">{tr("Area per Floor (Sq. Ft.)", "প্রতি তলার এলাকা (বর্গফুট)")}</Label>
                      <Input
                        id="area" type="number" min={100} max={100000}
                        placeholder={tr("e.g. 1200", "যেমন: 1200")} value={area}
                        onChange={e => setArea(Number(e.target.value) || 0)}
                        required className="h-12 text-lg font-bold"
                      />
                      <p className="text-xs text-muted-foreground">{tr("Total Area:", "মোট এলাকা:")} <strong>{(area * floors).toLocaleString()}</strong> {tr("sq.ft", "বর্গফুট")}</p>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-bold">{tr("Number of Floors", "তলার সংখ্যা")}</Label>
                      <div className="flex items-center gap-4 h-12">
                        <button type="button" onClick={() => handleFloorsChange(-1)} disabled={floors <= 1}
                          className="w-12 h-12 rounded-lg border border-border flex items-center justify-center hover:bg-secondary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                        ><Minus className="w-5 h-5" /></button>
                        <div className="flex-1 text-center">
                          <span className="text-3xl font-extrabold text-primary">{floors}</span>
                          <span className="text-sm text-muted-foreground ml-2">{tr(floors > 1 ? "Floors" : "Floor", "তলা")}</span>
                        </div>
                        <button type="button" onClick={() => handleFloorsChange(1)} disabled={floors >= 20}
                          className="w-12 h-12 rounded-lg border border-border flex items-center justify-center hover:bg-secondary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                        ><Plus className="w-5 h-5" /></button>
                      </div>
                    </div>
                  </div>

                  {/* Row 3: Quality Selection */}
                  <div className="space-y-3">
                    <Label className="text-sm font-bold">{tr("Select Construction Quality", "নির্মাণের মান বেছে নিন")}</Label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {(Object.entries(QUALITY_CONFIG) as [QualityType, typeof QUALITY_CONFIG[QualityType]][]).map(([key, cfg]) => (
                        <button
                          key={key} type="button" onClick={() => setQuality(key)}
                          className={`relative p-5 rounded-xl border-2 text-left transition-all duration-200 ${
                            quality === key
                              ? "border-accent bg-accent/5 shadow-lg shadow-accent/10 scale-[1.02]"
                              : "border-border bg-card hover:border-muted-foreground/30 hover:shadow-md"
                          }`}
                        >
                          {quality === key && (
                            <CheckCircle2 className="absolute top-3 right-3 w-5 h-5 text-accent" />
                          )}
                          <div className="text-3xl mb-3">{cfg.icon}</div>
                          <div className="font-bold text-lg mb-1">{locale === "bn" ? cfg.labelBn : cfg.label}</div>
                          <div className="text-sm text-muted-foreground mb-2 leading-relaxed">{locale === "bn" ? cfg.descBn : cfg.desc}</div>
                          <div className="text-sm font-bold text-accent">≈ {cfg.rate.toLocaleString()} {tr("BDT/Sq.Ft", "টাকা/বর্গফুট")}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs leading-relaxed text-amber-900">
                    {tr("This is an approximate estimate,", "এটি একটি আনুমানিক হিসাব,")} <strong>{tr("not a fixed quotation", "নির্দিষ্ট কোটেশন নয়")}</strong>{tr(". Final cost depends on design, soil, materials and site conditions. A fixed quotation is agreed before work begins — no hidden charges.", "। চূড়ান্ত খরচ ডিজাইন, মাটি, মালামাল ও সাইটের অবস্থার ওপর নির্ভর করে। কাজ শুরুর আগে নির্দিষ্ট কোটেশন ঠিক করা হয় — কোনো লুকানো খরচ নেই।")}
                  </p>
                  {/* Submit */}
                  <Button type="submit" className="w-full h-14 text-lg font-bold" disabled={loading}>
                    {loading ? (
                      <><Loader2 className="w-5 h-5 mr-3 animate-spin" /> {tr("Calculating...", "হিসাব করা হচ্ছে...")}</>
                    ) : (
                      <><Calculator className="w-5 h-5 mr-3" /> {tr("Calculate Construction Cost", "নির্মাণ খরচ হিসাব করুন")}</>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        ) : result ? (
          <motion.div
            key="result"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* Result Card */}
            <Card className="border-accent/30 shadow-xl overflow-hidden rounded-2xl">
              <div className="bg-primary p-6 md:p-8 text-center border-b border-border">
                <p className="text-sm text-accent uppercase tracking-widest font-bold mb-2">{tr("Your Estimate", "আপনার হিসাব")}</p>
                <h3 className="text-3xl md:text-5xl font-extrabold text-primary-foreground font-heading">
                  {formatBDT(result.minCost, locale)} - {formatBDT(result.maxCost, locale)}
                </h3>
                <p className="text-sm text-primary-foreground/75 mt-2">{tr("Approximate range in Bangladeshi Taka (BDT) — not a fixed quotation", "বাংলাদেশি টাকায় (BDT) আনুমানিক পরিসর — নির্দিষ্ট কোটেশন নয়")}</p>

                <div className="flex flex-wrap justify-center gap-6 mt-6 text-sm">
                  <div className="bg-background/80 px-4 py-2 rounded-lg border border-border">
                    <span className="text-muted-foreground">{tr("Total Area:", "মোট এলাকা:")} </span>
                    <strong>{result.totalArea.toLocaleString()} {tr("Sq.Ft", "বর্গফুট")}</strong>
                  </div>
                  <div className="bg-background/80 px-4 py-2 rounded-lg border border-border">
                    <span className="text-muted-foreground">{tr("Quality:", "মান:")} </span>
                    <strong>{locale === "bn" ? QUALITY_CONFIG[result.quality].labelBn : QUALITY_CONFIG[result.quality].label}</strong>
                  </div>
                  <div className="bg-background/80 px-4 py-2 rounded-lg border border-border">
                    <span className="text-muted-foreground">{tr("Rate:", "হার:")} </span>
                    <strong>৳{result.rate.toLocaleString()}/{tr("Sq.Ft", "বর্গফুট")}</strong>
                  </div>
                </div>
              </div>

              <CardContent className="p-6 md:p-10 space-y-6">
                {/* Breakdown Toggle */}
                <button
                  onClick={() => setShowBreakdown(!showBreakdown)}
                  className="w-full flex items-center justify-between p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors border border-border"
                >
                  <span className="font-bold text-lg">{tr("View Detailed Cost Breakdown", "বিস্তারিত খরচের বিভাজন দেখুন")}</span>
                  <motion.span animate={{ rotate: showBreakdown ? 180 : 0 }} transition={{ duration: 0.2 }}>
                    ▼
                  </motion.span>
                </button>

                <AnimatePresence>
                  {showBreakdown && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-3 pt-2">
                        {Object.entries(result.breakdown).map(([key, item], idx) => (
                          <motion.div
                            key={key}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.08 }}
                            className="p-4 rounded-xl bg-card border border-border"
                          >
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-3">
                                <span className="text-accent">{BREAKDOWN_ICONS[key]}</span>
                                <span className="font-semibold text-sm">{BREAKDOWN_LABELS[key] ? BREAKDOWN_LABELS[key][locale] : item.label}</span>
                              </div>
                              <span className="text-sm font-bold text-accent">{item.percentage}%</span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2.5 overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${item.percentage}%` }}
                                transition={{ duration: 0.8, delay: idx * 0.1 }}
                                className="h-full bg-accent rounded-full"
                              />
                            </div>
                            <div className="flex justify-between mt-2 text-sm">
                              <span className="text-muted-foreground">{tr("Min", "সর্বনিম্ন")}</span>
                              <span className="font-bold">{formatBdtShort(item.min)}</span>
                              <span className="text-muted-foreground">{tr("to", "থেকে")}</span>
                              <span className="font-bold">{formatBdtShort(item.max)}</span>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* CTAs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <Button className="w-full h-14 text-base font-bold bg-[#25D366] hover:bg-[#20bd5a] text-white">
                      <WhatsAppIcon className="w-5 h-5 mr-3" />
                      {tr("Discuss on WhatsApp", "WhatsApp-এ আলোচনা করুন")}
                    </Button>
                  </a>
                  <Dialog>
                    <DialogTrigger render={
                      <Button variant="outline" className="w-full h-14 text-base font-bold border-accent text-accent hover:bg-accent hover:text-primary-foreground">
                        <PhoneCall className="w-5 h-5 mr-3" />
                        {tr("Book Free Consultation", "ফ্রি পরামর্শ বুক করুন")}
                      </Button>
                    } />
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle className="text-xl font-bold">{tr("Book Free Consultation", "ফ্রি পরামর্শ বুক করুন")}</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 mt-4">
                        <p className="text-sm text-muted-foreground">
                          {tr("We will contact you to discuss your project in detail.", "আপনার প্রজেক্ট নিয়ে বিস্তারিত আলোচনার জন্য আমরা যোগাযোগ করব।")}
                        </p>
                        <div className="bg-secondary/50 p-4 rounded-lg space-y-2 text-sm">
                          <p><strong>{tr("Name:", "নাম:")}</strong> {name}</p>
                          <p><strong>{tr("Phone:", "ফোন:")}</strong> {phone}</p>
                          <p><strong>{tr("Project:", "প্রজেক্ট:")}</strong> {result.areaPerFloor} {tr("sq.ft", "বর্গফুট")} × {result.floors} {tr("floor(s)", "তলা")} = {result.totalArea.toLocaleString()} {tr("sq.ft", "বর্গফুট")}</p>
                          <p><strong>{tr("Estimated Budget:", "আনুমানিক বাজেট:")}</strong> {formatBDT(result.minCost, locale)} - {formatBDT(result.maxCost, locale)}</p>
                        </div>
                        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                          <Button className="w-full h-12 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold">
                            <WhatsAppIcon className="w-5 h-5 mr-2" />
                            {tr("Contact Us on WhatsApp Now", "এখনই WhatsApp-এ যোগাযোগ করুন")}
                          </Button>
                        </a>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                <p className="text-center text-xs text-muted-foreground">{tr("Approximate estimate only — not a fixed quotation. Fixed quotation is agreed before work, with no hidden charges.", "শুধুমাত্র আনুমানিক হিসাব — নির্দিষ্ট কোটেশন নয়। কাজের আগে নির্দিষ্ট কোটেশন ঠিক করা হয়, কোনো লুকানো খরচ ছাড়াই।")}</p>
                {/* PDF Export */}
                <EstimatePDFExport result={result} clientName={name} clientPhone={phone} />

                <Button variant="ghost" onClick={resetForm} className="w-full text-muted-foreground">
                  {tr("Calculate Again", "আবার হিসাব করুন")}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
