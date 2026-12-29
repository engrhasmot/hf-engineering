"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import Link from "next/link";
import {
  Building2,
  Mail,
  MapPin,
  Phone,
  User,
  Loader2,
  CheckCircle2,
  FileCheck2,
  Layers,
  ArrowRight,
  MessageCircle,
  AlertCircle,
  ClipboardList,
  MessagesSquare,
  FileText,
  Handshake,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/shared/SEOHead";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/context/LanguageContext";
import { bengaliNumber } from "@/lib/constants";
import InternalLinkSection from "@/components/seo/InternalLinks";
import { CLIENT_HELP_LINKS } from "@/lib/internal-links";

// Same fields and validation rules as the /api/work-order endpoint.
const createFormSchema = (tr: (en: string, bn: string) => string) =>
  z.object({
    name: z.string().min(2, tr("Name is required", "নাম আবশ্যক")),
    phone: z.string().regex(/^(?:\+?880)?\d{10,11}$/, tr("Invalid Bangladeshi phone number (11 digits)", "সঠিক বাংলাদেশি ফোন নম্বর দিন (১১ ডিজিট)")),
    email: z.string().email(tr("Invalid email", "সঠিক ইমেইল দিন")).optional().or(z.literal("")),
    projectTitle: z.string().min(3, tr("Project title is required", "প্রজেক্টের নাম আবশ্যক")),
    projectLocation: z.string().min(3, tr("Project location is required", "প্রজেক্টের এলাকা আবশ্যক")),
    requirements: z.string().min(10, tr("Requirements must be at least 10 characters", "কাজের বিবরণ কমপক্ষে ১০ অক্ষরের হতে হবে")),
    estimatedBudget: z.string().optional(),
  });

type FormValues = z.infer<ReturnType<typeof createFormSchema>>;

const STEPS = [
  { n: "1", nBn: "১", title: "Submit details", titleBn: "তথ্য জমা দিন", sub: "Give the project information in the form", subBn: "ফরমে প্রজেক্টের তথ্য দিন" },
  { n: "2", nBn: "২", title: "Review & discussion", titleBn: "যাচাই ও আলোচনা", sub: "We will review it and contact you", subBn: "আমরা যাচাই করে যোগাযোগ করব" },
  { n: "3", nBn: "৩", title: "Proposal & agreement", titleBn: "প্রপোজাল ও চুক্তি", sub: "Work starts after agreement", subBn: "সম্মতির পর কাজ শুরু" },
];

const NEXT_STEPS = [
  { icon: ClipboardList, title: "Review", titleBn: "যাচাই", sub: "The project information and requirements will be reviewed.", subBn: "প্রজেক্টের তথ্য ও প্রয়োজন যাচাই করা হবে।" },
  { icon: MessagesSquare, title: "Discussion", titleBn: "আলোচনা", sub: "We will discuss by call / WhatsApp on the number you gave.", subBn: "আপনার দেওয়া নম্বরে কল / WhatsApp-এ আলোচনা হবে।" },
  { icon: FileText, title: "Proposal", titleBn: "প্রপোজাল", sub: "The scope of work, time and cost will be given in the proposal.", subBn: "কাজের পরিধি, সময় ও খরচ প্রপোজালে জানানো হবে।" },
  { icon: Handshake, title: "Agreement", titleBn: "চুক্তি", sub: "Work will start only after both sides agree.", subBn: "দুই পক্ষের সম্মতির পরই কাজ শুরু হবে।" },
];

const HELPFUL = [
  { text: "Land amount and road width", textBn: "জমির পরিমাণ ও রাস্তার প্রস্থ" },
  { text: "How many floors you want", textBn: "কত তলা করতে চান" },
  { text: "Mention of any previous drawing / documents, if any", textBn: "আগের কোনো নকশা / কাগজ থাকলে তার উল্লেখ" },
  { text: "Which services you need", textBn: "কোন কোন সেবা প্রয়োজন" },
];

const labelCls =
  "text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5";
const iconCls = "h-3.5 w-3.5 text-[#B97E00] dark:text-[#F2A900]";
const inputCls = "h-11 bg-background";

export default function WorkOrderPage() {
  const { locale, tr } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState<{
    data: FormValues;
    workOrderId?: string;
  } | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(createFormSchema(tr)),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      projectTitle: "",
      projectLocation: "",
      requirements: "",
      estimatedBudget: "",
    },
  });
  const requirements = useWatch({ control: form.control, name: "requirements" }) || "";

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    setSubmitError("");
    try {
      const res = await fetch("/api/work-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json().catch(() => null);
      if (!res.ok || !result?.success) {
        throw new Error(result?.error || tr("Failed to submit work order", "ওয়ার্ক অর্ডার জমা দেওয়া যায়নি"));
      }
      setSubmitted({ data, workOrderId: result.data?.workOrderId });
      form.reset();
      toast.success(tr("Work order request submitted successfully!", "ওয়ার্ক অর্ডার রিকোয়েস্ট সফলভাবে জমা হয়েছে!"));
    } catch (error) {
      const message =
        error instanceof Error ? error.message : tr("Something went wrong, please try again.", "কিছু একটা সমস্যা হয়েছে, অনুগ্রহ করে আবার চেষ্টা করুন।");
      // Keep the filled form intact so the client can retry without retyping.
      setSubmitError(tr(`Could not submit — ${message} Check your connection and try again, or call / WhatsApp directly.`, `জমা দেওয়া যায়নি — ${message} সংযোগ পরীক্ষা করে আবার চেষ্টা করুন, অথবা সরাসরি কল / WhatsApp করুন।`));
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    const d = submitted.data;
    return (
      <div className="bg-slate-50 dark:bg-background px-4 py-10 pb-16">
        <SEOHead
          title={tr("Work Order Request Received", "ওয়ার্ক অর্ডার রিকোয়েস্ট পৌঁছেছে")}
          description={tr("Your work order request has been received by HF Design & Engineering Solutions.", "আপনার ওয়ার্ক অর্ডার রিকোয়েস্ট এইচএফ ডিজাইন অ্যান্ড ইঞ্জিনিয়ারিং সলিউশনসের কাছে পৌঁছেছে।")}
        />
        <div className="mx-auto max-w-xl overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
          <div className="bg-[#0B2A4A] px-6 py-5 text-center text-white">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F2A900] text-[#0B2A4A]">
              <CheckCircle2 className="h-6 w-6" />
            </span>
            <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-[#F2A900]">
              {tr("Request Received", "রিকোয়েস্ট পৌঁছেছে")}
            </p>
            <h1 className="mt-1 font-heading text-xl font-black sm:text-2xl">
              {tr("Your work order request has been received", "আপনার ওয়ার্ক অর্ডার রিকোয়েস্ট পৌঁছেছে")}
            </h1>
          </div>
          <div className="space-y-4 px-6 py-5">
            <p className="text-center text-[13px] leading-relaxed text-muted-foreground">
              {locale === "bn" ? (<>ধন্যবাদ <strong className="text-foreground">{d.name}</strong>।{" "}<strong className="text-foreground">“{d.projectTitle}”</strong> প্রজেক্টের তথ্য আমরা পেয়েছি।</>) : (<>Thank you, <strong className="text-foreground">{d.name}</strong>. We have received the information for the <strong className="text-foreground">“{d.projectTitle}”</strong> project.</>)}
            </p>
            <dl className="divide-y divide-border/70 rounded-xl border border-border bg-muted/30 px-4 py-1 text-[13px]">
              {submitted.workOrderId && (
                <div className="flex justify-between gap-4 py-2">
                  <dt className="text-muted-foreground">{tr("Reference", "রেফারেন্স")}</dt>
                  <dd className="break-all text-right font-mono font-semibold text-foreground">
                    {submitted.workOrderId}
                  </dd>
                </div>
              )}
              <div className="flex justify-between gap-4 py-2">
                <dt className="text-muted-foreground">{tr("Phone / WhatsApp", "ফোন / হোয়াটসঅ্যাপ")}</dt>
                <dd className="font-mono font-semibold text-foreground">{d.phone}</dd>
              </div>
              <div className="flex justify-between gap-4 py-2">
                <dt className="text-muted-foreground">{tr("Project Location", "প্রজেক্টের এলাকা")}</dt>
                <dd className="text-right font-semibold text-foreground">{d.projectLocation}</dd>
              </div>
              {d.estimatedBudget && (
                <div className="flex justify-between gap-4 py-2">
                  <dt className="text-muted-foreground">{tr("Estimated Budget", "সম্ভাব্য বাজেট")}</dt>
                  <dd className="text-right font-semibold text-foreground">{d.estimatedBudget}</dd>
                </div>
              )}
              <div className="flex justify-between gap-4 py-2">
                <dt className="text-muted-foreground">{tr("Status", "অবস্থা")}</dt>
                <dd>
                  <span className="rounded-full bg-[#F2A900]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#8a6100] dark:text-[#F2A900]">
                    {tr("Pending review", "যাচাই বাকি")}
                  </span>
                </dd>
              </div>
            </dl>
            <p className="text-center text-xs leading-relaxed text-muted-foreground">
              {tr("We will review the information and contact you on the number you gave. A proposal will then be prepared based on discussion and agreement — submitting this alone does not guarantee that work will start.", "আমরা তথ্য পর্যালোচনা করে আপনার দেওয়া নম্বরে যোগাযোগ করব। এরপর আলোচনা ও সম্মতির ভিত্তিতে প্রপোজাল তৈরি হবে — এই জমা দেওয়াই কাজ শুরুর নিশ্চয়তা নয়।")}
            </p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <a
                href={`https://wa.me/8801778506500?text=${encodeURIComponent(
                  tr(`Assalamu Alaikum, I have submitted a work order request on the website. Project: ${d.projectTitle}, location: ${d.projectLocation}.`, `আসসালামুয়ালাইকুম, আমি ওয়েবসাইটে একটি ওয়ার্ক অর্ডার রিকোয়েস্ট জমা দিয়েছি। প্রজেক্ট: ${d.projectTitle}, স্থান: ${d.projectLocation}।`)
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1"
              >
                <Button className="w-full gap-2 bg-[#12805c] font-bold text-white hover:bg-[#0e6b4d]">
                  <MessageCircle className="h-4 w-4" /> {tr("Talk on WhatsApp", "WhatsApp-এ কথা বলুন")}
                </Button>
              </a>
              <Button
                variant="outline"
                onClick={() => setSubmitted(null)}
                className="font-bold"
              >
                {tr("Send a new request", "নতুন রিকোয়েস্ট পাঠান")}
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 dark:bg-background pb-16">
      <SEOHead
        title={tr("Work Order Request", "ওয়ার্ক অর্ডার রিকোয়েস্ট")}
        description={tr("Submit project requirements and request a formal engineering work order, drawing contract or construction proposal.", "প্রজেক্টের প্রয়োজন জমা দিয়ে আনুষ্ঠানিক ইঞ্জিনিয়ারিং ওয়ার্ক অর্ডার, ড্রয়িং চুক্তি বা নির্মাণ প্রপোজালের রিকোয়েস্ট করুন।")}
      />

      {/* Compact navy hero */}
      <section className="bg-[#0B2A4A] text-white">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:py-9">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2A900]/40 bg-white/5 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#F2A900]">
            <FileCheck2 className="h-3.5 w-3.5" /> {tr("Work Order Request", "ওয়ার্ক অর্ডার রিকোয়েস্ট")}
          </span>
          <h1 className="mt-3 font-heading text-2xl font-black tracking-tight sm:text-[32px] sm:leading-tight">
            {locale === "bn" ? (<>একটি <span className="text-[#F2A900]">স্পষ্ট ওয়ার্ক অর্ডার</span> দিয়ে আপনার প্রজেক্ট শুরু করুন</>) : (<>Start your project with a{" "}<span className="text-[#F2A900]">clear work order</span></>)}
          </h1>
          <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-slate-300">
            {tr("Send your project details for building design, plan, structural work or construction support. We will review them and decide the next steps through discussion.", "বিল্ডিং ডিজাইন, প্ল্যান, স্ট্রাকচারাল কাজ বা কনস্ট্রাকশন সাপোর্টের জন্য প্রজেক্টের বিবরণ পাঠান। আমরা পর্যালোচনা করে আলোচনার মাধ্যমে পরবর্তী ধাপ ঠিক করব।")}
          </p>
          <ol className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {STEPS.map((s) => (
              <li
                key={s.n}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F2A900] font-heading text-[13px] font-black text-[#0B2A4A]">
                  {locale === "bn" ? s.nBn : s.n}
                </span>
                <span>
                  <span className="block text-[13px] font-bold leading-tight">{locale === "bn" ? s.titleBn : s.title}</span>
                  <span className="block text-[11px] text-slate-300">{locale === "bn" ? s.subBn : s.sub}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-4 px-4 pt-5 lg:grid-cols-[1fr_300px]">
        {/* Form card */}
        <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-md">
          <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-5 py-4">
            <div>
              <h2 className="flex items-center gap-2 font-heading text-[15px] font-black text-foreground">
                <Building2 className="h-4 w-4 text-[#B97E00] dark:text-[#F2A900]" />
                {tr("Project & Work Order Form", "প্রজেক্ট ও ওয়ার্ক অর্ডার ফরম")}
              </h2>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                {locale === "bn" ? (<>প্রয়োজনীয় তথ্য দিন — <span className="font-bold text-rose-500">*</span>{" "}চিহ্নিত ঘরগুলো আবশ্যক</>) : (<>Give the required information — fields marked <span className="font-bold text-rose-500">*</span> are required</>)}
              </p>
            </div>
            <span className="rounded-full bg-[#F2A900]/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#8a6100] dark:text-[#F2A900]">
              {tr("Request only", "শুধু রিকোয়েস্ট")}
            </span>
          </header>

          <div className="px-5 py-5">
            {submitError && (
              <div
                role="alert"
                className="mb-4 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/5 px-4 py-3 text-[13px] font-medium text-rose-700 dark:text-rose-300"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className={labelCls}>
                          <User className={iconCls} /> {tr("Full Name", "আপনার নাম")}{" "}
                          <span className="text-rose-500">*</span>
                        </FormLabel>
                        <FormControl>
                          <Input placeholder={tr("Your full name", "আপনার পুরো নাম")} className={inputCls} autoComplete="name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className={labelCls}>
                          <Phone className={iconCls} /> {tr("Phone / WhatsApp", "ফোন / হোয়াটসঅ্যাপ")}{" "}
                          <span className="text-rose-500">*</span>
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder={tr("017XXXXXXXX", "যেমন: 017XXXXXXXX")}
                            className={`${inputCls} font-mono`}
                            inputMode="tel"
                            autoComplete="tel"
                            {...field}
                          />
                        </FormControl>
                        <p className="text-[11px] text-muted-foreground">
                          {tr("We will contact you on this number", "এই নম্বরেই আমরা যোগাযোগ করব")}
                        </p>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className={labelCls}>
                          <Mail className={iconCls} /> {tr("Email", "ইমেইল")}{" "}
                          <span className="normal-case text-muted-foreground">{tr("(Optional)", "(ঐচ্ছিক)")}</span>
                        </FormLabel>
                        <FormControl>
                          <Input placeholder={tr("e.g. client@example.com", "যেমন: client@example.com")} className={inputCls} autoComplete="email" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="projectTitle"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className={labelCls}>
                          <Building2 className={iconCls} /> {tr("Project Title", "প্রজেক্টের নাম")}{" "}
                          <span className="text-rose-500">*</span>
                        </FormLabel>
                        <FormControl>
                          <Input placeholder={tr("e.g. 5-storey residential building design", "যেমন: ৫-তলা আবাসিক ভবন ডিজাইন")} className={inputCls} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="projectLocation"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className={labelCls}>
                          <MapPin className={iconCls} /> {tr("Project Location", "প্রজেক্টের এলাকা")}{" "}
                          <span className="text-rose-500">*</span>
                        </FormLabel>
                        <FormControl>
                          <Input placeholder={tr("e.g. Savar, Dhaka", "যেমন: সাভার, ঢাকা")} className={inputCls} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="estimatedBudget"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className={labelCls}>
                          <Layers className={iconCls} /> {tr("Estimated Budget", "সম্ভাব্য বাজেট")}{" "}
                          <span className="normal-case text-muted-foreground">{tr("(Optional)", "(ঐচ্ছিক)")}</span>
                        </FormLabel>
                        <FormControl>
                          <Input placeholder={tr("e.g. ৳ 5,000,000 or subject to discussion", "যেমন: ৳ ৫০,০০,০০০ বা আলোচনা সাপেক্ষ")} className={inputCls} {...field} />
                        </FormControl>
                        <p className="text-[11px] text-muted-foreground">
                          {tr("Budget is subject to discussion; it is not fixed in advance", "বাজেট আলোচনা সাপেক্ষ; আগে থেকে নির্দিষ্ট ধরা হয় না")}
                        </p>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="requirements"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelCls}>
                        <ClipboardList className={iconCls} /> {tr("Project Scope & Requirements", "কাজের বিবরণ")} <span className="text-rose-500">*</span>
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder={tr("Write the project scope and required services in detail — e.g. architectural drawing, structural design, soil test, plan approval, plumbing and electrical design…", "প্রজেক্টের পরিধি ও প্রয়োজনীয় সেবা বিস্তারিত লিখুন — যেমন আর্কিটেকচারাল নকশা, স্ট্রাকচারাল ডিজাইন, মাটি পরীক্ষা, প্ল্যান অনুমোদন, প্লাম্বিং ও ইলেকট্রিক্যাল ডিজাইন…")}
                          className="min-h-[120px] resize-y bg-background text-sm leading-relaxed"
                          {...field}
                        />
                      </FormControl>
                      <p
                        className={`text-[11px] ${
                          requirements.trim().length >= 10
                            ? "text-muted-foreground"
                            : "font-semibold text-[#8a6100] dark:text-[#F2A900]"
                        }`}
                      >
                        {locale === "bn" ? bengaliNumber(requirements.length) : requirements.length} / {tr("minimum 10 characters", "কমপক্ষে ১০ অক্ষর")}
                      </p>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-12 w-full gap-2 bg-[#F2A900] text-base font-black text-[#0B2A4A] shadow-md hover:bg-[#d89600]"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" /> {tr("Submitting…", "জমা হচ্ছে…")}
                    </>
                  ) : (
                    <>
                      {tr("Submit Work Order Request", "ওয়ার্ক অর্ডার রিকোয়েস্ট জমা দিন")} <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>
                <p className="text-center text-[11px] leading-relaxed text-muted-foreground">
                  {locale === "bn" ? (<>ফরম জমা দিলে এটি একটি <strong>রিকোয়েস্ট</strong> হিসেবে গ্রহণ করা হবে। কাজের পরিধি, সময় ও খরচ পর্যালোচনা ও আলোচনার পর চূড়ান্ত হবে — জমা দিলেই কাজ নিশ্চিত হয় না।</>) : (<>Submitting the form will be accepted as a <strong>request</strong>. The scope of work, time and cost will be finalized after review and discussion — submitting alone does not confirm the work.</>)}
                </p>
              </form>
            </Form>
          </div>
        </section>

        {/* Side rail */}
        <aside className="space-y-4">
          <section className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <h2 className="font-heading text-sm font-black text-foreground">
              {tr("What happens next?", "এরপর কী হবে?")}
            </h2>
            <ol className="mt-3 space-y-3">
              {NEXT_STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0B2A4A] text-[#F2A900]">
                    <s.icon className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[13px] font-bold leading-tight text-foreground">
                      {locale === "bn" ? bengaliNumber(i + 1) : i + 1}. {locale === "bn" ? s.titleBn : s.title}
                    </span>
                    <span className="mt-0.5 block text-[11px] leading-relaxed text-muted-foreground">
                      {locale === "bn" ? s.subBn : s.sub}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <section className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <h2 className="font-heading text-sm font-black text-foreground">
              {tr("What is helpful to include in the details", "বিবরণে যা থাকলে ভালো হয়")}
            </h2>
            <ul className="mt-2.5 space-y-1.5">
              {HELPFUL.map((h) => (
                <li key={h.text} className="flex gap-2 text-xs leading-relaxed text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B97E00] dark:text-[#F2A900]" />
                  {locale === "bn" ? h.textBn : h.text}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl bg-[#0B2A4A] p-5 text-white shadow-sm">
            <h2 className="font-heading text-sm font-black">{tr("Want to talk directly?", "সরাসরি কথা বলতে চান?")}</h2>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
              {tr("You can also discuss your project by call or WhatsApp without the form.", "ফরম ছাড়াও কল বা WhatsApp-এ প্রজেক্ট নিয়ে আলোচনা করতে পারেন।")}
            </p>
            <div className="mt-3.5 space-y-2">
              <a
                href="tel:+8801778506500"
                className="flex items-center justify-between rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-bold transition-colors hover:border-[#F2A900]/50"
              >
                <span className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-[#F2A900]" /> {tr("Call / WhatsApp", "কল / হোয়াটসঅ্যাপ")}
                </span>
                <span className="font-mono">01778-506500</span>
              </a>
              <a
                href="tel:+8801631186218"
                className="flex items-center justify-between rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-bold transition-colors hover:border-[#F2A900]/50"
              >
                <span className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-[#F2A900]" /> {tr("Call", "কল")}
                </span>
                <span className="font-mono">01631-186218</span>
              </a>
              <a
                href={`https://wa.me/8801778506500?text=${encodeURIComponent(tr("Hello HF Engineering, I want to discuss a new Work Order.", "আসসালামুয়ালাইকুম, আমি একটি নতুন ওয়ার্ক অর্ডার নিয়ে আলোচনা করতে চাই।"))}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-[#12805c] px-3.5 py-2.5 text-xs font-black text-white transition-colors hover:bg-[#0e6b4d]"
              >
                <MessageCircle className="h-4 w-4" /> {tr("WhatsApp us", "WhatsApp করুন")}
              </a>
            </div>
            <p className="mt-3 text-[11px] text-slate-300">
              {locale === "bn" ? (<>ডকুমেন্ট যাচাই করতে চান?{" "}<Link href="/verify" className="font-bold text-[#F2A900] hover:underline">যাচাই পেজ →</Link></>) : (<>Want to verify a document?{" "}<Link href="/verify" className="font-bold text-[#F2A900] hover:underline">Verify page →</Link></>)}
            </p>
          </section>
        </aside>
      </div>
      <InternalLinkSection title="Helpful pages" titleBn="দরকারি পেজ" links={CLIENT_HELP_LINKS} />
    </div>
  );
}
