"use client";

import { useMemo, useRef, useState } from "react";
import {
  UploadCloud,
  CheckCircle2,
  FileText,
  Ruler,
  MapPin,
  Phone,
  User,
  Building2,
  Layers,
  MessageCircle,
  ArrowRight,
  HelpCircle,
  Loader2,
  ChevronDown,
  PenLine,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import SEOHead from "@/components/shared/SEOHead";
import { SITE_CONFIG } from "@/lib/constants";
import { toast } from "sonner";

const BUILDING_TYPES = [
  { id: "Duplex Home", label: "ডুপ্লেক্স / ট্রিপ্লেক্স বাড়ি" },
  { id: "4-6 Storied Residential", label: "৪–৬ তলা আবাসিক ভবন" },
  { id: "7-10 Storied High-rise", label: "৭–১০ তলা বহুতল ভবন" },
  { id: "Commercial / Market", label: "বাণিজ্যিক ভবন / মার্কেট" },
  { id: "Industrial / Factory", label: "ইন্ডাস্ট্রিয়াল শেড / ফ্যাক্টরি" },
  { id: "Interior Architecture", label: "ইন্টেরিয়র ডিজাইন" },
];

const FLOOR_OPTIONS = ["ডুপ্লেক্স (২ তলা)", "৩ তলা", "৪ তলা", "৫ তলা", "৬ তলা", "৭–১০ তলা"];

const SKETCH_FAQS = [
  {
    q: "সাদা কাগজে হাতে আঁকা স্কেচ কি গ্রহণযোগ্য?",
    a: "হ্যাঁ। জমির দৈর্ঘ্য-প্রস্থ, চারদিকের সীমানা ও সামনের রাস্তার প্রস্থ লিখে মোবাইলে পরিষ্কার ছবি তুলে আপলোড করলেই হবে। ছবি না থাকলেও ফর্মে মাপ লিখে পাঠানো যাবে।",
  },
  {
    q: "স্কেচ পাঠানোর পর কী হবে?",
    a: "আপনার দেওয়া তথ্য দেখে ফোন বা WhatsApp-এ যোগাযোগ করে সম্ভাব্য তলা, ফ্লোর প্ল্যানের ধারণা ও পরবর্তী ধাপ আলোচনা করা হবে।",
  },
  {
    q: "প্রাথমিক স্কেচ মূল্যায়নে কি চার্জ লাগবে?",
    a: "প্রাথমিক মূল্যায়ন ও পরামর্শ ফ্রি, কোনো বাধ্যবাধকতাও নেই। পূর্ণাঙ্গ ডিজাইনের কাজে গেলে ফি চুক্তিভিত্তিক — কাজের পরিধি অনুযায়ী কাজ শুরুর আগেই লিখিত কোটেশনে জানিয়ে দেওয়া হয়।",
  },
  {
    q: "জমির দলিল বা মৌজা ম্যাপের ছবি দিলে হবে?",
    a: "হবে। দাগ/খতিয়ানের পরিমাপের অংশ বা মৌজা ম্যাপের ছবি থাকলে সেটব্যাক ও সম্ভাব্য ফ্লোর এলাকার ধারণা দিতে সুবিধা হয়। চূড়ান্ত সিদ্ধান্তের জন্য মূল কাগজপত্র যাচাই প্রয়োজন।",
  },
];

const MAX_FILE_BYTES = 15 * 1024 * 1024;

function SectionHead({ step, title, sub }: { step: string; title: string; sub: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent text-sm font-black text-accent-foreground">
        {step}
      </span>
      <div>
        <h2 className="font-heading text-base font-bold leading-tight text-foreground">{title}</h2>
        <p className="text-xs text-muted-foreground">{sub}</p>
      </div>
    </div>
  );
}

export default function SketchUploadPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [landArea, setLandArea] = useState("");
  const [roadWidth, setRoadWidth] = useState("");
  const [buildingType, setBuildingType] = useState("Duplex Home");
  const [floors, setFloors] = useState("৪ তলা");
  const [requirements, setRequirements] = useState("");
  const [sketchFile, setSketchFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [submitting, setSubmitting] = useState(false);
  const [successData, setSuccessData] = useState<{
    trackingId: string;
    name: string;
    phone: string;
    buildingType: string;
    sketchUrl?: string;
  } | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const buildingLabel = useMemo(
    () => BUILDING_TYPES.find((t) => t.id === buildingType)?.label ?? buildingType,
    [buildingType]
  );

  const acceptFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/") && file.type !== "application/pdf") {
      toast.error("শুধু ছবি (JPG/PNG) বা PDF ফাইল দেওয়া যাবে");
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      toast.error("ফাইলের সর্বোচ্চ সাইজ ১৫ মেগাবাইট");
      return;
    }
    setSketchFile(file);
    setFilePreview(file.type.startsWith("image/") ? URL.createObjectURL(file) : null);
  };

  const removeFile = () => {
    setSketchFile(null);
    setFilePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("অনুগ্রহ করে আপনার নাম লিখুন");
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, "").length < 10) {
      toast.error("সঠিক মোবাইল নম্বর লিখুন");
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("phone", phone.trim());
      formData.append("location", location.trim());
      formData.append("landArea", landArea.trim());
      formData.append("roadWidth", roadWidth.trim());
      formData.append("buildingType", buildingType);
      formData.append("floors", floors);
      formData.append("requirements", requirements.trim());
      if (sketchFile) formData.append("sketchFile", sketchFile);

      const res = await fetch("/api/sketch-upload", { method: "POST", body: formData });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "সাবমিট করতে ব্যর্থ হয়েছে");

      setSuccessData({
        trackingId: data.trackingId,
        name: name.trim(),
        phone: phone.trim(),
        buildingType,
        sketchUrl: data.sketchUrl,
      });
      toast.success("আপনার স্কেচ সফলভাবে জমা হয়েছে!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "সার্ভারে সমস্যা হয়েছে, আবার চেষ্টা করুন");
    } finally {
      setSubmitting(false);
    }
  };

  const summaryRows: Array<[string, string]> = [
    ["নাম", name.trim() || "—"],
    ["মোবাইল", phone.trim() || "—"],
    ["অবস্থান", location.trim() || "—"],
    ["জমির পরিমাণ", landArea.trim() || "—"],
    ["সামনের রাস্তা", roadWidth.trim() || "—"],
    ["ভবনের ধরন", buildingLabel],
    ["সম্ভাব্য তলা", floors],
    ["স্কেচ ফাইল", sketchFile ? sketchFile.name : "দেওয়া হয়নি (ঐচ্ছিক)"],
  ];

  return (
    <div className="min-h-screen bg-[#eef2f8]">
      <SEOHead
        title="জমির স্কেচ পাঠান — ফ্রি প্ল্যান কনসালটেশন"
        description="হাতে আঁকা জমির স্কেচ বা মাপ পাঠান। HF Design & Engineering Solutions থেকে ফোনে ফ্রি প্রাথমিক মূল্যায়ন ও পরবর্তী ধাপ জানিয়ে দেওয়া হবে।"
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.35) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/50 bg-accent/15 px-3 py-1 text-xs font-bold text-accent">
            <PenLine className="h-3.5 w-3.5" /> Free Sketch Evaluation
          </span>
          <h1 className="mt-4 max-w-2xl font-heading text-3xl font-extrabold leading-tight sm:text-4xl">
            জমির স্কেচ পাঠান, <span className="text-accent">ফ্রি প্ল্যান কনসালটেশন</span> নিন
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
            হাতে আঁকা স্কেচ, জমির মাপ বা কাগজের ছবি পাঠালেই হবে। আপনার জমির সম্ভাব্য তলা, ফ্লোর
            প্ল্যানের ধারণা ও পরবর্তী ধাপ ফোনে বুঝিয়ে দেওয়া হবে।
          </p>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-semibold">
            {["ফ্রি প্রাথমিক মূল্যায়ন", "ফোনে কলব্যাক", "কোনো বাধ্যবাধকতা নেই"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-accent" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl items-start gap-5 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_320px] lg:py-8">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
        >
          <section className="space-y-4">
            <SectionHead step="১" title="আপনার তথ্য" sub="কলব্যাকের জন্য" />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="name" className="flex items-center gap-1.5 text-xs font-bold">
                  <User className="h-3.5 w-3.5 text-accent" /> নাম *
                </Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="আপনার নাম লিখুন"
                  required
                  className="h-11"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone" className="flex items-center gap-1.5 text-xs font-bold">
                  <Phone className="h-3.5 w-3.5 text-accent" /> মোবাইল / WhatsApp নম্বর *
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="যেমন: 017XXXXXXXX"
                  required
                  className="h-11 font-mono"
                />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="location" className="flex items-center gap-1.5 text-xs font-bold">
                  <MapPin className="h-3.5 w-3.5 text-accent" /> জমির অবস্থান (এলাকা / জেলা)
                </Label>
                <Input
                  id="location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="যেমন: সাভার, ঢাকা"
                  className="h-11"
                />
              </div>
            </div>
          </section>

          <section className="space-y-4 border-t border-border pt-6">
            <SectionHead step="২" title="জমি ও ভবন" sub="Land & building details" />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="landArea" className="flex items-center gap-1.5 text-xs font-bold">
                  <Ruler className="h-3.5 w-3.5 text-accent" /> জমির পরিমাণ
                </Label>
                <Input
                  id="landArea"
                  value={landArea}
                  onChange={(e) => setLandArea(e.target.value)}
                  placeholder="যেমন: ৫ শতক / ৩ কাঠা (৪০'×৫৫')"
                  className="h-11"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="roadWidth" className="flex items-center gap-1.5 text-xs font-bold">
                  <Layers className="h-3.5 w-3.5 text-accent" /> সামনের রাস্তার প্রস্থ
                </Label>
                <Input
                  id="roadWidth"
                  value={roadWidth}
                  onChange={(e) => setRoadWidth(e.target.value)}
                  placeholder="যেমন: ২০ ফুট / ১২ ফুট"
                  className="h-11"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-1.5 text-xs font-bold">
                <Building2 className="h-3.5 w-3.5 text-accent" /> কী ধরনের ভবন করতে চান?
              </Label>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {BUILDING_TYPES.map((type) => (
                  <button
                    type="button"
                    key={type.id}
                    onClick={() => setBuildingType(type.id)}
                    aria-pressed={buildingType === type.id}
                    className={`min-h-11 rounded-xl border px-3 py-2.5 text-left text-[13px] leading-snug transition-colors ${
                      buildingType === type.id
                        ? "border-accent bg-accent/10 font-bold text-foreground ring-1 ring-accent/50"
                        : "border-border bg-muted/20 text-muted-foreground hover:bg-muted/50"
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-bold">সম্ভাব্য তলা সংখ্যা</Label>
              <div className="flex flex-wrap gap-2">
                {FLOOR_OPTIONS.map((f) => (
                  <button
                    type="button"
                    key={f}
                    onClick={() => setFloors(f)}
                    aria-pressed={floors === f}
                    className={`min-h-10 rounded-full border px-4 text-[13px] transition-colors ${
                      floors === f
                        ? "border-primary bg-primary font-bold text-primary-foreground"
                        : "border-border bg-card text-muted-foreground hover:bg-muted/50"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="space-y-4 border-t border-border pt-6">
            <SectionHead step="৩" title="স্কেচ আপলোড" sub="ছবি থাকলে দিন, না থাকলেও চলবে" />
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                acceptFile(e.dataTransfer.files?.[0]);
              }}
              className={`relative rounded-2xl border-2 border-dashed p-5 text-center transition-colors ${
                dragging ? "border-accent bg-accent/10" : "border-border bg-muted/10 hover:border-accent/60"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                id="sketchFile"
                accept="image/*,application/pdf"
                onChange={(e) => acceptFile(e.target.files?.[0])}
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                aria-label="স্কেচের ছবি বা PDF বেছে নিন"
              />
              {filePreview ? (
                <div className="space-y-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={filePreview}
                    alt="আপলোড করা স্কেচের প্রিভিউ"
                    className="mx-auto max-h-48 rounded-xl border border-border object-contain"
                  />
                  <p className="flex items-center justify-center gap-1 text-xs font-bold text-emerald-600">
                    <CheckCircle2 className="h-4 w-4" /> {sketchFile?.name}
                  </p>
                  <p className="text-[11px] text-muted-foreground">বদলাতে আবার ক্লিক করুন</p>
                </div>
              ) : sketchFile ? (
                <div className="space-y-1.5">
                  <FileText className="mx-auto h-9 w-9 text-accent" />
                  <p className="text-sm font-semibold">{sketchFile.name}</p>
                  <p className="text-xs text-muted-foreground">ফাইল যোগ হয়েছে — বদলাতে আবার ক্লিক করুন</p>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <span className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-accent/15 text-accent">
                    <UploadCloud className="h-5 w-5" />
                  </span>
                  <p className="text-sm font-bold">স্কেচের ছবি এখানে ছাড়ুন বা ক্লিক করুন</p>
                  <p className="mx-auto max-w-md text-xs text-muted-foreground">
                    হাতে আঁকা স্কেচ, জমির মাপের কাগজ বা দলিলের ছবি — JPG/PNG/PDF, সর্বোচ্চ ১৫ MB।
                    মোবাইলের ছবি হলেই চলবে।
                  </p>
                </div>
              )}
            </div>
            {sketchFile && (
              <button
                type="button"
                onClick={removeFile}
                className="inline-flex min-h-9 items-center gap-1 text-xs font-bold text-red-600 hover:underline"
              >
                <X className="h-3.5 w-3.5" /> ফাইল বাদ দিন
              </button>
            )}

            <div className="space-y-1.5">
              <Label htmlFor="requirements" className="flex items-center gap-1.5 text-xs font-bold">
                আপনার চাহিদা (ঐচ্ছিক)
              </Label>
              <Textarea
                id="requirements"
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                placeholder="যেমন: নিচতলায় পার্কিং ও একটি ইউনিট, উপরের তলায় প্রতি ফ্লোরে ২টি ইউনিট চাই..."
                className="min-h-[84px] text-sm"
              />
            </div>
          </section>

          <div>
            <Button
              type="submit"
              disabled={submitting}
              className="h-12 w-full bg-accent text-base font-black text-accent-foreground shadow-md hover:bg-accent/90"
            >
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" /> পাঠানো হচ্ছে...
                </>
              ) : (
                <>
                  ফ্রি মূল্যায়নের জন্য পাঠান <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
            <p className="mt-2.5 text-center text-xs text-muted-foreground">
              পাঠালে ফোনে কল করে বিস্তারিত আলোচনা করা হবে। প্রাথমিক মূল্যায়নে কোনো চার্জ নেই,
              কোনো বাধ্যবাধকতাও নেই।
            </p>
          </div>
        </form>

        {/* Sidebar */}
        <aside className="space-y-4 lg:sticky lg:top-24">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <h3 className="font-heading text-sm font-bold">আপনার সারসংক্ষেপ</h3>
            <dl className="mt-3 space-y-2 text-[13px]">
              {summaryRows.map(([k, v]) => (
                <div key={k} className="flex items-start justify-between gap-3">
                  <dt className="shrink-0 text-muted-foreground">{k}</dt>
                  <dd className="break-all text-right font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <h3 className="font-heading text-sm font-bold">কীভাবে কাজ করে</h3>
            <ol className="mt-3 space-y-3 text-[13px] leading-relaxed text-muted-foreground">
              {[
                "স্কেচ ও জমির তথ্য পাঠান — ফ্রি।",
                "ফোনে কল করে সম্ভাব্য তলা ও প্ল্যানের ধারণা দেওয়া হবে।",
                "পছন্দ হলে তবেই পূর্ণাঙ্গ ডিজাইনের কাজ — আগে লিখিত কোটেশন, তারপর কাজ।",
              ].map((t, i) => (
                <li key={t} className="flex gap-2.5">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-primary text-[11px] font-black text-accent">
                    {i + 1}
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 rounded-xl bg-accent/10 p-3 text-xs leading-relaxed text-foreground/80">
              <strong>ফি সম্পর্কে:</strong> প্রাথমিক মূল্যায়ন ও পরামর্শ ফ্রি। পূর্ণাঙ্গ ডিজাইনের ফি
              কাজের ধরন অনুযায়ী চুক্তিভিত্তিক — কাজ শুরুর আগেই লিখিত কোটেশনে জানিয়ে দেওয়া হয়।
            </p>
          </div>

          <div className="rounded-2xl bg-primary p-5 text-primary-foreground shadow-sm">
            <h3 className="font-heading text-sm font-bold">সরাসরি যোগাযোগ</h3>
            <p className="mt-1 text-xs leading-relaxed text-primary-foreground/80">
              ফর্মের বদলে WhatsApp-এও স্কেচের ছবি পাঠাতে পারেন।
            </p>
            <div className="mt-4 space-y-2">
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
                  "আসসালামু আলাইকুম, আমার জমির একটি স্কেচ নিয়ে পরামর্শ করতে চাই।"
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 text-sm font-bold text-white hover:bg-[#20bd5a]"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp-এ স্কেচ পাঠান
              </a>
              <a
                href={`tel:+88${SITE_CONFIG.phone.replace(/\D/g, "")}`}
                className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/30 px-4 text-sm font-bold hover:bg-white/10"
              >
                <Phone className="h-4 w-4" /> কল করুন: {SITE_CONFIG.phone}
              </a>
            </div>
          </div>
        </aside>

        {/* FAQ */}
        <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6 lg:col-span-2">
          <h3 className="flex items-center gap-2 font-heading text-base font-bold">
            <HelpCircle className="h-5 w-5 text-accent" /> সাধারণ জিজ্ঞাসা
          </h3>
          <div className="mt-4 space-y-2">
            {SKETCH_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className={`overflow-hidden rounded-xl border ${isOpen ? "border-accent/60" : "border-border"}`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex min-h-12 w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-bold hover:bg-muted/40"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${isOpen ? "rotate-180 text-accent" : ""}`}
                    />
                  </button>
                  {isOpen && (
                    <p className="border-t border-border/60 px-4 py-3 text-[13px] leading-relaxed text-muted-foreground">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Success dialog */}
      <Dialog open={!!successData} onOpenChange={(open) => !open && setSuccessData(null)}>
        <DialogContent className="space-y-4 text-center sm:max-w-md">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-500/10 text-emerald-600">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <DialogHeader className="space-y-2">
            <DialogTitle className="text-xl font-bold">ধন্যবাদ! স্কেচ পৌঁছেছে</DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              {successData?.name}, আপনার তথ্য পেয়েছি। ফোনে কল করে ফ্রি মূল্যায়ন ও পরবর্তী ধাপ
              বুঝিয়ে দেওয়া হবে।
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2 rounded-xl border border-border bg-muted/40 p-4 text-left text-xs">
            <div className="flex justify-between gap-3">
              <span className="text-muted-foreground">ট্র্যাকিং রেফারেন্স:</span>
              <strong className="font-mono text-sm font-bold text-primary">{successData?.trackingId}</strong>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-muted-foreground">প্রজেক্টের ধরন:</span>
              <span className="font-semibold">{successData?.buildingType}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-muted-foreground">ফোন নম্বর:</span>
              <span className="font-mono">{successData?.phone}</span>
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-1">
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
                `আসসালামু আলাইকুম, আমি ওয়েবসাইটে জমির স্কেচ জমা দিয়েছি (রেফারেন্স: ${successData?.trackingId})। প্রজেক্ট: ${successData?.buildingType}। বিস্তারিত আলোচনা করতে চাই।`
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              <Button className="w-full gap-2 bg-[#25D366] font-bold text-white hover:bg-[#20bd5a]">
                <MessageCircle className="h-4 w-4" /> WhatsApp-এ কথা বলুন
              </Button>
            </a>
            <Button variant="outline" onClick={() => setSuccessData(null)}>
              ঠিক আছে
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
