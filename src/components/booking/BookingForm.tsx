"use client";

import { useState } from "react";
import { format } from "date-fns";
import { DayPicker } from "react-day-picker";
import {
  MapPin,
  Building2,
  User,
  Phone,
  Mail,
  Loader2,
  Calendar,
  CheckCircle2,
  Clock,
  ArrowRight,
  ArrowLeft,
  FileText,
  HardHat,
  Compass,
  AlertCircle,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { SITE_CONFIG, bengaliNumber } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";
import { bn as bnLocale } from "date-fns/locale";
import "react-day-picker/style.css";

type ConsultationType = "consultation" | "site-visit" | "urgent-casting";
type ProjectCategory = "Residential Apartment" | "Commercial Complex" | "Duplex Villa" | "Industrial / Factory";

interface TimeSlotGroup {
  period: string;
  periodBn: string;
  slots: string[];
}

const TIME_SLOT_GROUPS: TimeSlotGroup[] = [
  {
    period: "Morning",
    periodBn: "সকাল",
    slots: ["10:00 AM", "11:30 AM"],
  },
  {
    period: "Afternoon",
    periodBn: "দুপুর / বিকেল",
    slots: ["02:30 PM", "04:00 PM"],
  },
  {
    period: "Evening",
    periodBn: "সন্ধ্যা",
    slots: ["05:30 PM", "07:00 PM"],
  },
];

export default function BookingForm() {
  const { locale, tr } = useLanguage();
  const fmtDate = (d: Date) => format(d, "dd MMMM, yyyy", locale === "bn" ? { locale: bnLocale } : undefined);
  const displaySlot = (slot: string) => locale === "bn" ? slot.replace(/\d/g, (digit) => bengaliNumber(Number(digit))).replace("AM", "এএম").replace("PM", "পিএম") : slot;
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);

  // Form Fields
  const [consultationType, setConsultationType] = useState<ConsultationType>("consultation");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [projectCategory, setProjectCategory] = useState<ProjectCategory>("Residential Apartment");
  const [landOrFloors, setLandOrFloors] = useState("");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [timeSlot, setTimeSlot] = useState("");
  const [notes, setNotes] = useState("");
  const [appointmentId, setAppointmentId] = useState<string>("");

  // Disable past days and today (minimum booking tomorrow, except for emergency hotline)
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const disabledDays = { before: new Date(today.getTime() + 86400000) };

  // Validate Step 1
  const handleProceedToStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error(tr("Please enter your full name", "অনুগ্রহ করে আপনার পুরো নাম লিখুন"));
      return;
    }
    const cleanPhone = phone.replace(/[\s-]/g, "");
    if (!cleanPhone || cleanPhone.length < 10) {
      toast.error(tr("Please enter a correct mobile number (e.g. 017XXXXXXXX)", "অনুগ্রহ করে সঠিক মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)"));
      return;
    }
    setStep(2);
  };

  // Submit Booking to API
  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate) {
      toast.error(tr("Please select a date", "অনুগ্রহ করে সাক্ষাতের তারিখ নির্বাচন করুন"));
      return;
    }
    if (!timeSlot) {
      toast.error(tr("Please select a time slot", "অনুগ্রহ করে সময় নির্ধারণ করুন"));
      return;
    }

    setLoading(true);

    // Map internal type to API schema: 'site-visit' | 'consultation' | 'follow-up'
    const apiType = consultationType === "consultation" ? "consultation" : "site-visit";
    const combinedNotes = [
      consultationType === "urgent-casting" ? "[URGENT CASTING INSPECTION]" : "",
      `Project Category: ${projectCategory}`,
      landOrFloors ? `Scale: ${landOrFloors}` : "",
      notes ? `Client Notes: ${notes}` : "",
    ]
      .filter(Boolean)
      .join(" | ");

    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim() || undefined,
          appointmentType: apiType,
          date: format(selectedDate, "yyyy-MM-dd"),
          timeSlot,
          location: location.trim() || "Savar / Dhaka Area",
          notes: combinedNotes,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || tr("There was a problem booking the appointment", "অ্যাপয়েন্টমেন্ট বুকিং করতে সমস্যা হয়েছে"));
      }

      setAppointmentId(data.data?.appointmentId || "");
      setSuccess(true);
      toast.success(tr("Appointment booked successfully! Our team will contact you soon.", "অ্যাপয়েন্টমেন্ট বুকিং সফল হয়েছে! আমাদের টিম শীঘ্রই যোগাযোগ করবে।"));
    } catch (error: any) {
      toast.error(error.message || tr("Something went wrong. Please call directly.", "কিছু একটা সমস্যা হয়েছে। অনুগ্রহ করে সরাসরি কল করুন।"));
    } finally {
      setLoading(false);
    }
  };

  // WhatsApp confirmation deep link
  const getWhatsAppConfirmationLink = () => {
    const typeLabel =
      consultationType === "consultation"
        ? tr("Phone / WhatsApp consultation", "ফোন / WhatsApp পরামর্শ")
        : consultationType === "urgent-casting"
        ? tr("Urgent roof/foundation casting supervision (Urgent Casting)", "জরুরি ছাদ/ফাউন্ডেশন ঢালাই তদারকি")
        : tr("Site and land visit (Site Visit)", "সাইট ও জমি পরিদর্শন");

    const msg = locale === "bn"
      ? `আসসালামু আলাইকুম HF Design & Engineering Solutions,\n` +
        `আমি ওয়েবসাইট থেকে অ্যাপয়েন্টমেন্ট বুক করেছি।\n\n` +
        `• নাম: ${name}\n` +
        `• ফোন: ${phone}\n` +
        `• সেবার ধরন: ${typeLabel}\n` +
        `• প্রজেক্ট এরিয়া: ${location || "সাভার / ঢাকা"}\n` +
        `• ধরন: ${projectCategory === "Residential Apartment" ? "আবাসিক ভবন" : projectCategory === "Commercial Complex" ? "বাণিজ্যিক ভবন" : projectCategory === "Duplex Villa" ? "ডুপ্লেক্স বাড়ি" : "কারখানা / ফ্যাক্টরি"} ${landOrFloors ? `(${landOrFloors})` : ""}\n` +
        `• প্রস্তাবিত তারিখ: ${selectedDate ? fmtDate(selectedDate) : ""}\n` +
        `• সময়: ${displaySlot(timeSlot)}\n\n` +
        `অনুগ্রহ করে অ্যাপয়েন্টমেন্টটি কনফার্ম করবেন।`
      : `Assalamu Alaikum HF Design & Engineering Solutions,\n` +
        `I have booked an appointment from the website.\n\n` +
        `• Name: ${name}\n` +
        `• Phone: ${phone}\n` +
        `• Service type: ${typeLabel}\n` +
        `• Project area: ${location || "Savar / Dhaka"}\n` +
        `• Category: ${projectCategory} ${landOrFloors ? `(${landOrFloors})` : ""}\n` +
        `• Proposed date: ${selectedDate ? fmtDate(selectedDate) : ""}\n` +
        `• Time: ${timeSlot}\n\n` +
        `Please confirm the appointment.`;

    return `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  };

  const handleReset = () => {
    setSuccess(false);
    setStep(1);
    setName("");
    setPhone("");
    setEmail("");
    setLocation("");
    setSelectedDate(undefined);
    setTimeSlot("");
    setNotes("");
    setLandOrFloors("");
  };

  return (
    <div className="bg-card text-card-foreground shadow-xl rounded-2xl p-5 sm:p-7 border border-border transition-all">
      {/* ─── SUCCESS SCREEN ─── */}
      {success ? (
        <div className="py-6 text-center animate-in fade-in zoom-in-95 duration-400">
          <div className="w-20 h-20 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center mx-auto mb-5 border-2 border-emerald-500/30">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <Badge className="mb-3 bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 text-xs px-3 py-1">
            {tr("Request Received", "বুকিং সফলভাবে গৃহীত হয়েছে")}
          </Badge>

          <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-foreground mb-3">
            {tr(`Thank you, ${name}!`, `ধন্যবাদ, ${name}!`)}
          </h3>

          <p className="text-muted-foreground text-sm sm:text-base max-w-lg mx-auto mb-8 leading-relaxed">
            {tr("Your appointment request has reached our engineering team. We will call you to confirm the time.", "আপনার অ্যাপয়েন্টমেন্টের অনুরোধটি আমাদের ইঞ্জিনিয়ারিং টিমের কাছে পৌঁছেছে। আমরা আপনার ফোনে কল করে সময়টি নিশ্চিত করবেন।")}
          </p>

          {/* Appointment Summary Box */}
          <div className="bg-muted/40 rounded-2xl p-5 sm:p-6 border border-border/80 text-left max-w-md mx-auto mb-8 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-border/60 text-xs text-muted-foreground">
              <span>{tr("Appointment type", "অ্যাপয়েন্টমেন্ট ধরন")}</span>
              <span className="font-bold text-foreground">
                {consultationType === "consultation"
                  ? tr("Phone / WhatsApp consultation", "ফোন / WhatsApp পরামর্শ")
                  : consultationType === "urgent-casting"
                  ? tr("Urgent casting supervision (Casting)", "জরুরি ঢালাই তদারকি")
                  : tr("Site visit (Site Visit)", "সাইট পরিদর্শন")}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{tr("Scheduled date", "নির্ধারিত তারিখ")}</span>
              <span className="font-bold text-foreground">
                {selectedDate ? fmtDate(selectedDate) : ""}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{tr("Time", "সময়")}</span>
              <span className="font-bold text-foreground">{displaySlot(timeSlot)}</span>
            </div>

            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{tr("Location", "স্থান")}</span>
              <span className="font-bold text-foreground">{location || tr("Phone / WhatsApp", "ফোন / WhatsApp")}</span>
            </div>

            {appointmentId && (
              <div className="flex items-center justify-between pt-2 border-t border-border/60 text-xs text-muted-foreground">
                <span>{tr("Reference ID", "রেফারেন্স আইডি")}</span>
                <span className="font-mono text-accent font-bold">#{appointmentId.slice(-6).toUpperCase()}</span>
              </div>
            )}
          </div>

          {/* Immediate WhatsApp Confirmation Button */}
          <div className="max-w-md mx-auto space-y-3">
            <a href={getWhatsAppConfirmationLink()} target="_blank" rel="noopener noreferrer" className="block">
              <Button className="w-full h-13 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base gap-2.5 shadow-lg shadow-emerald-600/20">
                <WhatsAppIcon className="w-5 h-5" />
                <span>{tr("Send a message on WhatsApp", "WhatsApp-এ মেসেজ পাঠান")}</span>
              </Button>
            </a>

            <button
              onClick={handleReset}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors pt-2 block mx-auto underline underline-offset-4"
            >
              {tr("Book Another", "আরেকটি অ্যাপয়েন্টমেন্ট বুক করুন")}
            </button>
          </div>
        </div>
      ) : (
        /* ─── MULTI-STEP BOOKING FORM ─── */
        <div>
          {/* Form Header */}
          <div className="mb-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-accent flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                {locale === "bn" ? `ধাপ ${bengaliNumber(step)} এর ২` : `Step ${step} of 2`}
              </span>
              <span className="text-xs text-muted-foreground">
                {step === 1 ? tr("Contact and project information", "কন্টাক্ট ও প্রজেক্ট তথ্য") : tr("Set date and time", "তারিখ ও সময় নির্ধারণ")}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-foreground tracking-tight">
              {step === 1 ? tr("Choose consultation type and give your details", "পরামর্শের ধরন ও তথ্য দিন") : tr("Select date and time", "তারিখ ও সময় নির্বাচন করুন")}
            </h2>
            <p className="text-muted-foreground text-sm mt-1 leading-relaxed">
              {step === 1
                ? tr("Select your preferred consultation type and fill in the basic information.", "আপনার সুবিধাজনক পরামর্শের ধরন নির্বাচন করে প্রাথমিক তথ্য পূরণ করুন।")
                : tr("Choose a suitable date and time to meet the engineer or for a site visit.", "ইঞ্জিনিয়ারের সাথে সাক্ষাত বা সাইট ভিজিটের জন্য উপযুক্ত তারিখ ও সময় বেছে নিন।")}
            </p>
          </div>

          {/* Step 1: Mode & Details */}
          {step === 1 && (
            <form onSubmit={handleProceedToStep2} className="space-y-6 animate-in fade-in duration-300">
              {/* Consultation Type Selector (3 Cards) */}
              <div className="space-y-2.5">
                <Label className="text-sm font-bold text-foreground">
                  {tr("1. Select consultation type *", "১. পরামর্শের ধরন নির্বাচন করুন *")}
                </Label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {/* Option 1: Phone / WhatsApp Consultation */}
                  <div
                    onClick={() => setConsultationType("consultation")}
                    className={`cursor-pointer rounded-2xl p-4 border-2 transition-all flex flex-col justify-between ${
                      consultationType === "consultation"
                        ? "border-primary bg-primary/5 shadow-md shadow-primary/10"
                        : "border-border hover:border-border/80 bg-background"
                    }`}
                  >
                    <div>
                      <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <p className="text-sm font-bold text-foreground">{tr("Phone / WhatsApp consultation", "ফোন / WhatsApp পরামর্শ")}</p>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                        {tr("Drawing and budget discussion by phone or WhatsApp.", "ফোন বা WhatsApp-এ ড্রয়িং ও বাজেট আলোচনা।")}
                      </p>
                    </div>
                    <span className="mt-3 inline-block text-[11px] font-bold text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-md self-start">
                      {tr("100% free consultation", "১০০% ফ্রি পরামর্শ")}
                    </span>
                  </div>

                  {/* Option 2: On-site Land Visit */}
                  <div
                    onClick={() => setConsultationType("site-visit")}
                    className={`cursor-pointer rounded-2xl p-4 border-2 transition-all flex flex-col justify-between ${
                      consultationType === "site-visit"
                        ? "border-primary bg-primary/5 shadow-md shadow-primary/10"
                        : "border-border hover:border-border/80 bg-background"
                    }`}
                  >
                    <div>
                      <div className="w-9 h-9 rounded-xl bg-accent/20 text-accent flex items-center justify-center mb-3">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <p className="text-sm font-bold text-foreground">{tr("Site and land visit", "সাইট ও জমি ভিজিট")}</p>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                        {tr("Land measurements, road, soil and boundary inspected directly by an engineer.", "জমির মাপ, রাস্তা, মাটি ও সীমানা সরাসরি ইঞ্জিনিয়ার দ্বারা পরিদর্শন।")}
                      </p>
                    </div>
                    <span className="mt-3 inline-block text-[11px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md self-start">
                      {tr("Site measurement", "সাইট পরিমাপ")}
                    </span>
                  </div>

                  {/* Option 3: Urgent Casting */}
                  <div
                    onClick={() => setConsultationType("urgent-casting")}
                    className={`cursor-pointer rounded-2xl p-4 border-2 transition-all flex flex-col justify-between ${
                      consultationType === "urgent-casting"
                        ? "border-rose-500 bg-rose-500/5 shadow-md shadow-rose-500/10"
                        : "border-border hover:border-border/80 bg-background"
                    }`}
                  >
                    <div>
                      <div className="w-9 h-9 rounded-xl bg-rose-500/10 text-rose-500 flex items-center justify-center mb-3">
                        <HardHat className="w-4 h-4" />
                      </div>
                      <p className="text-sm font-bold text-foreground">{tr("Casting supervision", "ঢালাই তদারকি")}</p>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                        {tr("Rod, shuttering and concrete checking during roof or foundation casting.", "ছাদ বা ফাউন্ডেশন ঢালাইয়ের সময় রড, সাটারিং ও কংক্রিট চেকিং।")}
                      </p>
                    </div>
                    <span className="mt-3 inline-block text-[11px] font-bold text-rose-600 bg-rose-500/10 px-2 py-0.5 rounded-md self-start">
                      {tr("Urgent site visit", "জরুরি সাইট পরিদর্শন")}
                    </span>
                  </div>
                </div>
              </div>

              {/* Name & Phone Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-accent" />
                    {tr("Your full name *", "আপনার পুরো নাম *")}
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder={tr("e.g. Md. Ashraful Islam", "যেমন: মোঃ আশরাফুল ইসলাম")}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="h-12 rounded-xl bg-background border-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-accent" />
                    {tr("Mobile number (with WhatsApp) *", "মোবাইল নম্বর (হোয়াটসঅ্যাপ সহ) *")}
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder={tr("017XXXXXXXX", "যেমন: 017XXXXXXXX")}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="h-12 rounded-xl bg-background border-border"
                  />
                </div>
              </div>

              {/* Location & Optional Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="location" className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-accent" />
                    {tr("Project or land location", "প্রজেক্ট বা জমির লোকেশন")}
                  </Label>
                  <Input
                    id="location"
                    type="text"
                    placeholder={tr("e.g. Savar / Ashulia, Dhaka", "যেমন: সাভার / আশুলিয়া, ঢাকা")}
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="h-12 rounded-xl bg-background border-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-muted-foreground" />
                    {tr("Email address (optional)", "ইমেইল ঠিকানা (ঐচ্ছিক)")}
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder={tr("e.g. yourname@gmail.com", "যেমন: yourname@gmail.com")}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 rounded-xl bg-background border-border"
                  />
                </div>
              </div>

              {/* Project Category */}
              <div className="space-y-2">
                <Label className="text-xs font-bold text-foreground flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-accent" />
                  {tr("Building or project category", "ভবন বা প্রজেক্টের ক্যাটাগরি")}
                </Label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(
                    [
                      "Residential Apartment",
                      "Commercial Complex",
                      "Duplex Villa",
                      "Industrial / Factory",
                    ] as ProjectCategory[]
                  ).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setProjectCategory(cat)}
                      className={`py-2.5 px-2 text-xs font-semibold rounded-xl border transition-all text-center ${
                        projectCategory === cat
                          ? "bg-primary text-primary-foreground border-primary shadow-xs"
                          : "bg-background hover:bg-muted text-foreground border-border"
                      }`}
                    >
                      {cat === "Residential Apartment"
                        ? tr("Residential Apartment", "আবাসিক ভবন")
                        : cat === "Commercial Complex"
                        ? tr("Commercial Complex", "বাণিজ্যিক ভবন")
                        : cat === "Duplex Villa"
                        ? tr("Duplex Villa", "ডুপ্লেক্স বাড়ি")
                        : tr("Industrial / Factory", "কারখানা / ফ্যাক্টরি")}
                    </button>
                  ))}
                </div>
              </div>

              {/* Land / Floor Scale */}
              <div className="space-y-2">
                <Label htmlFor="scale" className="text-xs font-bold text-foreground flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-muted-foreground" />
                  {tr("Land amount or number of floors (briefly)", "জমির পরিমাণ বা তলার সংখ্যা (সংক্ষেপে)")}
                </Label>
                <Input
                  id="scale"
                  type="text"
                  placeholder={tr("e.g. 3.5 katha land, proposed 6-storey building", "যেমন: ৩.৫ কাঠা জমি, ৬ তলা ভবন প্রস্তাবিত")}
                  value={landOrFloors}
                  onChange={(e) => setLandOrFloors(e.target.value)}
                  className="h-11 rounded-xl bg-background border-border text-sm"
                />
              </div>

              {/* Next Step Button */}
              <Button type="submit" className="w-full h-13 rounded-2xl text-base font-bold gap-2 shadow-lg">
                <span>{tr("Select date and time", "তারিখ ও সময় নির্বাচন করুন")}</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </form>
          )}

          {/* Step 2: Date & Time Picker */}
          {step === 2 && (
            <form onSubmit={handleSubmitBooking} className="space-y-6 animate-in fade-in duration-300">
              {/* DayPicker Interactive Calendar */}
              <div className="space-y-2">
                <Label className="text-xs font-bold text-foreground flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-accent" />
                    {tr("Choose the meeting date *", "সাক্ষাতের তারিখ বেছে নিন *")}
                  </span>
                  {selectedDate && (
                    <span className="text-primary font-bold text-xs">
                      {tr("Selected", "নির্বাচিত")}: {fmtDate(selectedDate)}
                    </span>
                  )}
                </Label>

                <div className="flex justify-center bg-background p-3 sm:p-5 rounded-2xl border border-border shadow-inner">
                  <DayPicker
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={disabledDays}
                    locale={locale === "bn" ? bnLocale : undefined}
                    labels={{
                      labelNext: () => tr("Go to next month", "পরের মাসে যান"),
                      labelPrevious: () => tr("Go to previous month", "আগের মাসে যান"),
                    }}
                    formatters={{
                      formatDay: (date) =>
                        locale === "bn" ? bengaliNumber(date.getDate()) : String(date.getDate()),
                    }}
                    className="!m-0 text-foreground"
                  />
                </div>
              </div>

              {/* Time Slots Categorized */}
              <div className="space-y-3">
                <Label className="text-xs font-bold text-foreground flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-accent" />
                  {tr("Choose a suitable time slot *", "উপযুক্ত সময় স্লট বেছে নিন *")}
                </Label>

                <div className="space-y-3">
                  {TIME_SLOT_GROUPS.map((group) => (
                    <div key={group.period} className="space-y-1.5">
                      <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                        {locale === "bn" ? group.periodBn : group.period}
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {group.slots.map((slot) => {
                          const isSelected = timeSlot === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setTimeSlot(slot)}
                              className={`py-3 px-4 rounded-xl border text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                                isSelected
                                  ? "bg-accent text-primary-foreground border-accent shadow-md shadow-accent/20 scale-[1.01]"
                                  : "bg-background hover:bg-muted text-foreground border-border"
                              }`}
                            >
                              <Clock className={`w-3.5 h-3.5 ${isSelected ? "text-primary-foreground" : "text-muted-foreground"}`} />
                              <span>{displaySlot(slot)}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Optional Notes */}
              <div className="space-y-2">
                <Label htmlFor="notes" className="text-xs font-bold text-foreground flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-muted-foreground" />
                  {tr("Any extra note or special question (optional)", "অতিরিক্ত কোনো নোট বা বিশেষ জিজ্ঞাসা (ঐচ্ছিক)")}
                </Label>
                <Textarea
                  id="notes"
                  rows={3}
                  placeholder={tr("e.g. I will bring the land deed and mutation / the road width is small, what will the setback be?", "যেমন: জমির দলিল ও নামজারি সাথে নিয়ে আসব / রাস্তার প্রস্থ কম আছে, সেটব্যাক কেমন হবে?")}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="rounded-xl bg-background border-border text-sm"
                />
              </div>

              {/* Navigation Actions */}
              <div className="flex items-center gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep(1)}
                  className="w-1/3 h-13 rounded-2xl font-bold border-border gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{tr("Back", "পেছনে")}</span>
                </Button>

                <Button
                  type="submit"
                  disabled={loading || !selectedDate || !timeSlot}
                  className="w-2/3 h-13 rounded-2xl font-bold text-base bg-primary hover:bg-primary/95 text-primary-foreground gap-2 shadow-lg"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>{tr("Processing...", "প্রসেসিং হচ্ছে...")}</span>
                    </>
                  ) : (
                    <>
                      <span>{tr("Confirm", "কনফার্ম করুন")}</span>
                      <CheckCircle2 className="w-5 h-5 text-accent" />
                    </>
                  )}
                </Button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
