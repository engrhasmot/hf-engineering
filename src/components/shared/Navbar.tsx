"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Phone,
  Globe,
  User,
  ChevronDown,
  ChevronRight,
  Building2,
  Search,
  UploadCloud,
  Users,
  Home,
  Briefcase,
  BookOpen,
  CalendarCheck,
} from "lucide-react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/lib/constants";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";

const WA_TEXT = (isBn: boolean) =>
  encodeURIComponent(
    isBn
      ? "আসসালামু আলাইকুম, আমি বিল্ডিং ডিজাইন ও প্ল্যান সংক্রান্ত তথ্য জানতে চাই।"
      : "Hello HF Engineering, I would like to inquire about building design and plan consultancy."
  );

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const pathname = usePathname();
  const { locale, toggleLocale, t, tr } = useLanguage();
  const isBn = locale === "bn";
  const waHref = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${WA_TEXT(isBn)}`;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isDesktop) setIsOpen(false);
  }, [isDesktop]);

  useEffect(() => {
    setIsOpen(false);
    setAboutDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setAboutDropdownOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        setAboutDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const aboutItems = [
    {
      title: isBn ? "প্রতিষ্ঠান পরিচিতি" : "About Our Firm",
      desc: isBn ? "আমাদের লক্ষ্য, দর্শন ও অভিজ্ঞতা" : "Mission, philosophy & experience",
      href: "/about",
      icon: Building2,
    },
    {
      title: isBn ? "আমাদের টিম" : "Our Team",
      desc: isBn ? "আমাদের ইঞ্জিনিয়ার প্যানেল" : "Meet our engineering team",
      href: "/team",
      icon: Users,
    },
    {
      title: isBn ? "ব্লগ ও টিপস" : "Blog & Tips",
      desc: isBn ? "ইঞ্জিনিয়ারিং গাইড ও পরামর্শ" : "Engineering guides and advice",
      href: "/blog",
      icon: BookOpen,
    },
  ];

  const isAboutActive =
    pathname === "/about" || pathname === "/team" || pathname?.startsWith("/blog");

  const navLink = (href: string, label: string) => {
    const active = pathname === href;
    return (
      <Link
        key={href}
        href={href}
        prefetch={true}
        aria-current={active ? "page" : undefined}
        className={`px-2.5 xl:px-3 py-2 text-sm font-bold whitespace-nowrap rounded-lg transition-colors hover:bg-[#eef3fb] hover:text-[#0a1e3c] ${
          active
            ? "text-[#0a1e3c] shadow-[inset_0_-3px_0_#f2a007] rounded-b-none"
            : "text-slate-700"
        }`}
      >
        {label}
      </Link>
    );
  };

  const drawerLinks = [
    { href: "/", label: t("nav.home") },
    { href: "/services", label: t("nav.services") },
    { href: "/portfolio", label: t("nav.portfolio") },
    { href: "/cost-estimator", label: t("nav.costEstimator") },
    { href: "/about", label: isBn ? "প্রতিষ্ঠান পরিচিতি" : "About Our Firm" },
    { href: "/team", label: isBn ? "আমাদের টিম" : "Our Team" },
    { href: "/contact", label: t("nav.contact") },
  ];

  const quickTools = [
    { href: "/sketch-upload", label: isBn ? "নকশা পাঠান" : "Send Sketch", icon: UploadCloud },
    { href: "/track-plan", label: isBn ? "প্ল্যান ট্র্যাকিং" : "Track Plan", icon: Search },
    { href: "/client-portal", label: isBn ? "ক্লায়েন্ট পোর্টাল" : "Client Portal", icon: User },
    { href: "/blog", label: isBn ? "ব্লগ ও টিপস" : "Blog & Tips", icon: BookOpen },
  ];

  const bottomTabs = [
    { href: "/", label: isBn ? "হোম" : "Home", icon: Home },
    { href: "/services", label: isBn ? "সেবা" : "Services", icon: Briefcase },
  ];

  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-white/97 backdrop-blur-md shadow-[0_1px_0_#e2e8f0,0_8px_24px_-18px_rgba(10,30,60,.45)]">
        {/* ─── Desktop top strip (hides on scroll) ─── */}
        <div
          className={`hidden lg:block bg-[#0a1e3c] text-[#c9d6ea] overflow-hidden transition-all duration-300 ${
            scrolled ? "max-h-0" : "max-h-10"
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 xl:px-8 h-9 flex items-center justify-between text-xs font-semibold">
            <span className="text-amber-400">
              {isBn ? "পরিকল্পিত নকশা, নিরাপদ নির্মাণ" : "Planned Design, Safe Construction"}
            </span>
            <div className="flex items-center gap-4">
              <a href="tel:01778506500" className="flex items-center gap-1.5 hover:text-white">
                <Phone className="w-3.5 h-3.5 text-amber-400" /> 01778-506500
              </a>
              <a href="tel:01631186218" className="flex items-center gap-1.5 hover:text-white">
                <Phone className="w-3.5 h-3.5 text-amber-400" /> 01631-186218
              </a>
              <Link href="/track-plan" prefetch={true} className="flex items-center gap-1.5 hover:text-white">
                <Search className="w-3.5 h-3.5 text-amber-400" />
                {isBn ? "প্ল্যান ট্র্যাকিং" : "Track Plan"}
              </Link>
              <Link href="/client-portal" prefetch={true} className="flex items-center gap-1.5 hover:text-white">
                <User className="w-3.5 h-3.5 text-amber-400" />
                {isBn ? "ক্লায়েন্ট পোর্টাল" : "Client Portal"}
              </Link>
              <Link href="/sketch-upload" className="flex items-center gap-1.5 hover:text-white">
                <UploadCloud className="w-3.5 h-3.5 text-amber-400" />
                {isBn ? "নকশা পাঠান" : "Send Sketch"}
              </Link>
              <button
                onClick={toggleLocale}
                className="flex items-center gap-1.5 font-bold hover:text-white"
                title={isBn ? "Switch to English" : "বাংলায় পরিবর্তন করুন"}
              >
                <Globe className="w-3.5 h-3.5 text-amber-400" />
                <span className={isBn ? "text-white/50" : "text-white"}>EN</span>
                <span className="text-white/40">|</span>
                <span className={isBn ? "text-white" : "text-white/50"}>বাংলা</span>
              </button>
            </div>
          </div>
        </div>

        {/* ─── Main bar ─── */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 xl:px-8">
          <div
            className={`flex justify-between items-center gap-2 transition-all duration-300 ${
              scrolled ? "h-14 lg:h-14" : "h-14 lg:h-16"
            }`}
          >
            <Link href="/" className="shrink-0 flex items-center gap-2 min-w-0">
              <Image
                src="/images/logo.png"
                alt={tr("HF Design & Engineering Solutions logo", "HF Design & Engineering Solutions লোগো")}
                width={140}
                height={140}
                sizes="(min-width: 1024px) 44px, 40px"
                className="h-10 lg:h-11 w-auto object-contain shrink-0"
                priority
              />
              <span className="flex flex-col leading-tight min-w-0">
                <span className="text-sm sm:text-[15px] font-extrabold tracking-tight text-[#0a1e3c] whitespace-nowrap">
                  {"HF Design & Engineering"}
                </span>
                <span className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase whitespace-nowrap">
                  {"Solutions"}
                </span>
              </span>
            </Link>

            {/* Desktop menu */}
            <nav className="hidden lg:flex items-center gap-0.5" aria-label={tr("Main", "প্রধান")}>
              {navLink("/", t("nav.home"))}
              {navLink("/services", t("nav.services"))}
              {navLink("/portfolio", t("nav.portfolio"))}
              {navLink("/cost-estimator", t("nav.costEstimator"))}
              <div
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => setAboutDropdownOpen(true)}
                onMouseLeave={() => setAboutDropdownOpen(false)}
              >
                <button
                  onClick={() => setAboutDropdownOpen(!aboutDropdownOpen)}
                  aria-expanded={aboutDropdownOpen}
                  aria-haspopup="true"
                  className={`px-2.5 xl:px-3 py-2 text-sm font-bold whitespace-nowrap rounded-lg transition-colors hover:bg-[#eef3fb] hover:text-[#0a1e3c] flex items-center gap-1 ${
                    isAboutActive
                      ? "text-[#0a1e3c] shadow-[inset_0_-3px_0_#f2a007] rounded-b-none"
                      : "text-slate-700"
                  }`}
                >
                  {t("nav.about")}
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      aboutDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {aboutDropdownOpen && (
                  <div className="absolute left-0 top-full pt-1.5 w-72 z-50 animate-in fade-in-0 zoom-in-95 duration-150">
                    <div className="bg-white border border-slate-200 rounded-xl shadow-xl p-2 space-y-1">
                      {aboutItems.map((item) => {
                        const Icon = item.icon;
                        const active = pathname === item.href;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            prefetch={true}
                            onClick={() => setAboutDropdownOpen(false)}
                            className={`flex items-start gap-3 p-2.5 rounded-lg transition-colors ${
                              active ? "bg-amber-50 text-[#0a1e3c]" : "hover:bg-[#eef3fb] text-slate-800"
                            }`}
                          >
                            <span
                              className={`p-2 rounded-md shrink-0 ${
                                active ? "bg-amber-500 text-white" : "bg-[#eef3fb] text-[#0a1e3c]"
                              }`}
                            >
                              <Icon className="w-4 h-4" />
                            </span>
                            <span>
                              <span className="block text-sm font-bold leading-snug">{item.title}</span>
                              <span className="block text-xs text-slate-500 mt-0.5">{item.desc}</span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
              {navLink("/contact", t("nav.contact"))}
            </nav>

            {/* Desktop actions */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <a
                href="tel:01778506500"
                className="hidden xl:inline-flex items-center gap-2 whitespace-nowrap font-extrabold text-sm text-[#0a1e3c] border-[1.5px] border-slate-200 rounded-xl px-3.5 h-10 hover:border-amber-500 transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-500" />
                01778-506500
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={tr("WhatsApp", "WhatsApp-এ বার্তা পাঠান")}
                className="w-10 h-10 grid place-items-center rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>
              <Link
                href="/book-appointment"
                className="inline-flex items-center gap-2 whitespace-nowrap font-extrabold text-sm text-[#241a00] bg-gradient-to-b from-amber-400 to-amber-500 rounded-xl px-4 h-10 shadow-[0_10px_20px_-10px_rgba(242,160,7,.9)] hover:brightness-105 transition"
              >
                <CalendarCheck className="w-4 h-4" />
                {isBn ? "ফ্রি পরামর্শ" : "Free Consultation"}
              </Link>
            </div>

            {/* Mobile controls: WhatsApp + language + menu */}
            <div className="lg:hidden flex items-center gap-2 shrink-0">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={tr("WhatsApp", "WhatsApp-এ বার্তা পাঠান")}
                className="w-10 h-10 grid place-items-center rounded-xl bg-emerald-600 text-white active:scale-95 transition"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>
              <button
                onClick={toggleLocale}
                className="h-10 px-2 text-xs font-extrabold rounded-xl border-[1.5px] border-slate-200 text-[#0a1e3c] active:scale-95 transition"
                title={isBn ? "Switch to English" : "বাংলায় পরিবর্তন করুন"}
              >
                {isBn ? "EN" : "বাংলা"}
              </button>
              <button
                onClick={() => setIsOpen(true)}
                className="w-10 h-10 grid place-items-center rounded-xl bg-[#0a1e3c] text-white active:scale-95 transition"
                aria-label={tr("Open menu", "মেনু খুলুন")}
                aria-expanded={isOpen}
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* ─── Mobile CTA row ─── */}
        <div className="lg:hidden flex gap-2 px-3 pb-2.5">
          <Link
            href="/book-appointment"
            className="flex-1 inline-flex items-center justify-center gap-2 h-10 rounded-xl font-extrabold text-sm text-[#241a00] bg-gradient-to-b from-amber-400 to-amber-500 shadow-[0_10px_20px_-12px_rgba(242,160,7,.9)]"
          >
            <CalendarCheck className="w-4 h-4" />
            {isBn ? "ফ্রি পরামর্শ" : "Free Consultation"}
          </Link>
          <a
            href="tel:01778506500"
            className="flex-1 inline-flex items-center justify-center gap-2 h-10 rounded-xl font-extrabold text-sm text-white bg-[#0a1e3c]"
          >
            <Phone className="w-4 h-4 text-amber-400" />
            {isBn ? "কল করুন" : "Call Now"}
          </a>
        </div>
      </header>

      {/* ─── Mobile drawer ─── */}
      <div
        className={`lg:hidden fixed inset-0 z-[60] transition-opacity duration-250 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!isOpen}
      >
        <div className="absolute inset-0 bg-[#081428]/55" onClick={() => setIsOpen(false)} />
        <aside
          className={`absolute top-0 right-0 bottom-0 w-[86%] max-w-[320px] bg-white flex flex-col overflow-y-auto overscroll-contain transition-transform duration-300 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
          style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
        >
          <div className="bg-[#0a1e3c] text-white p-4 flex items-center gap-2.5">
            <Image
              src="/images/logo.png"
              alt={tr("HF Design & Engineering Solutions logo", "HF Design & Engineering Solutions লোগো")}
              width={96}
              height={96}
              className="h-9 w-auto object-contain shrink-0"
            />
            <span className="flex flex-col leading-tight min-w-0">
              <span className="text-sm font-extrabold whitespace-nowrap">{"HF Design & Engineering"}</span>
              <span className="text-[10px] font-semibold tracking-wider text-[#c9d6ea] uppercase">
                {"Solutions"}
              </span>
            </span>
            <button
              onClick={() => setIsOpen(false)}
              aria-label={tr("Close menu", "মেনু বন্ধ করুন")}
              className="ml-auto w-9 h-9 grid place-items-center rounded-lg bg-white/15 shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="p-3" aria-label={tr("Mobile", "মোবাইল")}>
            {drawerLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={true}
                  onClick={() => setIsOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between px-3 py-3 rounded-xl text-[15px] font-bold ${
                    active ? "bg-amber-50 text-[#0a1e3c]" : "text-slate-800 hover:bg-[#eef3fb]"
                  }`}
                >
                  {item.label}
                  <ChevronRight className={`w-4 h-4 ${active ? "text-amber-500" : "text-slate-300"}`} />
                </Link>
              );
            })}

            <p className="px-3 pt-4 pb-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
              {isBn ? "ক্লায়েন্ট সার্ভিস" : "Quick Tools"}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {quickTools.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="p-3 rounded-xl bg-[#f6f9fd] border border-slate-200 text-left"
                  >
                    <Icon className="w-4 h-4 text-amber-500 mb-1.5" />
                    <span className="block text-xs font-extrabold text-[#0a1e3c]">{item.label}</span>
                  </Link>
                );
              })}
            </div>

            <div className="mt-4 space-y-2">
              <Link
                href="/book-appointment"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 h-11 rounded-xl font-extrabold text-sm text-[#241a00] bg-gradient-to-b from-amber-400 to-amber-500"
              >
                <CalendarCheck className="w-4 h-4" />
                {isBn ? "ফ্রি পরামর্শ" : "Free Consultation"}
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="tel:01778506500"
                  className="flex items-center justify-center gap-2 h-11 rounded-xl bg-[#0a1e3c] text-white text-xs font-extrabold"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-400" />
                  01778-506500
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 h-11 rounded-xl bg-emerald-600 text-white text-xs font-extrabold"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
              <button
                onClick={toggleLocale}
                className="w-full flex items-center justify-center gap-2 h-10 rounded-xl border-[1.5px] border-slate-200 text-xs font-extrabold text-[#0a1e3c]"
              >
                <Globe className="w-4 h-4 text-amber-500" />
                {isBn ? "Switch to English" : "বাংলায় দেখুন"}
              </button>
            </div>
          </nav>
        </aside>
      </div>

      {/* ─── Mobile bottom navigation ─── */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-white border-t border-slate-200 grid grid-cols-5 px-1.5 pt-1.5"
        style={{ paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom, 0px))" }}
        aria-label={tr("Bottom", "নিচের নেভিগেশন")}
      >
        {bottomTabs.map((tab) => {
          const Icon = tab.icon;
          const active = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              prefetch={true}
              aria-current={active ? "page" : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 min-h-12 rounded-xl text-[10.5px] font-extrabold ${
                active ? "text-[#0a1e3c]" : "text-slate-500"
              }`}
            >
              <Icon className={`w-5 h-5 ${active ? "text-amber-500" : ""}`} />
              {tab.label}
            </Link>
          );
        })}

        <a
          href="tel:01778506500"
          aria-label={isBn ? "কল করুন" : "Call now"}
          className="flex flex-col items-center justify-center gap-0.5 min-h-12 text-[10.5px] font-extrabold text-[#0a1e3c]"
        >
          <span className="w-12 h-12 -mt-7 rounded-full grid place-items-center text-[#241a00] bg-gradient-to-b from-amber-400 to-amber-500 border-4 border-white shadow-[0_12px_22px_-8px_rgba(242,160,7,.85)]">
            <Phone className="w-5 h-5" />
          </span>
          {isBn ? "কল" : "Call"}
        </a>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 min-h-12 rounded-xl text-[10.5px] font-extrabold text-slate-500"
        >
          <WhatsAppIcon className="w-5 h-5 text-emerald-600" />
          WhatsApp
        </a>

        <button
          onClick={() => setIsOpen(true)}
          aria-label={tr("Open menu", "মেনু খুলুন")}
          aria-expanded={isOpen}
          className="flex flex-col items-center justify-center gap-0.5 min-h-12 rounded-xl text-[10.5px] font-extrabold text-slate-500"
        >
          <Menu className="w-5 h-5" />
          {isBn ? "মেনু" : "Menu"}
        </button>
      </nav>
    </>
  );
}
