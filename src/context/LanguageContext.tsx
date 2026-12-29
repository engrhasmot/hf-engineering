"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export type Locale = "bn" | "en";

const translations: Record<Locale, Record<string, string>> = {
  bn: {
    // Nav links
    "nav.home": "হোম",
    "nav.about": "আমাদের সম্পর্কে",
    "nav.services": "সেবাসমূহ",
    "nav.portfolio": "প্রজেক্টসমূহ",
    "nav.contact": "যোগাযোগ",
    "nav.more": "অন্যান্য",
    "nav.costEstimator": "খরচ ক্যালকুলেটর",
    "nav.clientPortal": "ক্লায়েন্ট পোর্টাল",
    "nav.approvalGuide": "অনুমোদন গাইড ও চেকলিস্ট",
    "nav.payOnline": "অনলাইন পেমেন্ট",
    "nav.trackPlan": "প্ল্যান ট্র্যাকার",
    "nav.bookAppointment": "অ্যাপয়েন্টমেন্ট নিন",
    "nav.verify": "ডকুমেন্ট যাচাই",
    "nav.blog": "ব্লগ",
    "nav.faq": "সাধারণ জিজ্ঞাসা",
    "nav.team": "আমাদের ইঞ্জিনিয়ার",
    "nav.callNow": "কল করুন",

    // Common
    "common.brand": "এইচএফ ডিজাইন অ্যান্ড ইঞ্জিনিয়ারিং সলিউশনস",
    "common.brandName": "এইচএফ ডিজাইন অ্যান্ড ইঞ্জিনিয়ারিং সলিউশনস",
    "common.tagline": "পরিকল্পিত নকশা, নিরাপদ নির্মাণ",
    "common.callNow": "সরাসরি কল করুন",
    "common.getEstimate": "খরচের হিসাব দেখুন",
    "common.bookVisit": "সাইট ভিজিট বুক করুন",
    "common.explore": "আমাদের সেবাসমূহ",
  },
  en: {
    // Nav links
    "nav.home": "Home",
    "nav.about": "About",
    "nav.services": "Services",
    "nav.portfolio": "Portfolio",
    "nav.contact": "Contact",
    "nav.more": "More",
    "nav.costEstimator": "Cost Estimator",
    "nav.clientPortal": "Client Portal",
    "nav.approvalGuide": "Plan Approval Guide",
    "nav.payOnline": "Pay Online",
    "nav.trackPlan": "Track Plan",
    "nav.bookAppointment": "Book Appointment",
    "nav.verify": "Verify Document",
    "nav.blog": "Blog",
    "nav.faq": "FAQ",
    "nav.team": "Our Team",
    "nav.callNow": "Call Now",

    // Common
    "common.brand": "HF Design & Engineering Solutions",
    "common.brandName": "HF Design & Engineering Solutions",
    "common.tagline": "Building design, 3D elevation, structural drawing, BOQ and plan submission support across Bangladesh.",
    "common.callNow": "Call Now",
    "common.getEstimate": "Get Cost Estimate",
    "common.bookVisit": "Book Site Visit",
    "common.explore": "Explore Services",
  },
};

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: (key: string) => string;
  /** Pick the string for the active language: tr("English", "বাংলা"). */
  tr: (en: string, bn: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  locale: "en",
  setLocale: () => {},
  toggleLocale: () => {},
  t: (key) => key,
  tr: (en) => en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("preferred_lang") as Locale;
      if (saved === "bn" || saved === "en") {
        setLocaleState(saved);
      }
    } catch {}
  }, []);

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    try {
      localStorage.setItem("preferred_lang", l);
    } catch {}
  };

  const toggleLocale = () => {
    const next = locale === "bn" ? "en" : "bn";
    setLocale(next);
  };

  const t = (key: string): string => {
    return translations[locale]?.[key] || translations["en"]?.[key] || key;
  };

  const tr = (en: string, bn: string): string => (locale === "bn" ? bn : en);

  const pathname = usePathname();
  useEffect(() => {
    // Bangla content routes always declare lang="bn", whatever the
    // saved UI language is; other routes follow the UI locale.
    const isBanglaRoute =
      pathname === "/bn" || (pathname?.startsWith("/bn/") ?? false);
    document.documentElement.lang = isBanglaRoute ? "bn" : locale;
  }, [locale, pathname]);

  return (
    <LanguageContext.Provider value={{ locale, setLocale, toggleLocale, t, tr }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
