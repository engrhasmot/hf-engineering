"use client";

import { useEffect, useState, type CSSProperties } from "react";

/**
 * Last-resort error screen. It replaces the root layout, so it cannot rely on
 * global styles or fonts — everything here is self-contained inline styling.
 * Error details are never shown to visitors.
 */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  // No LanguageProvider here (root layout is replaced): read the saved
  // preference directly, defaulting to English.
  const [locale, setLocale] = useState<"en" | "bn">("en");
  useEffect(() => {
    try {
      const saved = localStorage.getItem("preferred_lang");
      if (saved === "bn" || saved === "en") setLocale(saved);
    } catch {}
  }, []);
  const tr = (en: string, bn: string) => (locale === "bn" ? bn : en);

  const link: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: 44,
    padding: "0 14px",
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.22)",
    background: "rgba(255,255,255,0.07)",
    color: "#ffffff",
    fontSize: 13,
    fontWeight: 800,
    textDecoration: "none",
  };

  return (
    <html lang={locale}>
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#F8FAFC",
          fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
          padding: "24px 16px",
          boxSizing: "border-box",
        }}
      >
        <main
          style={{
            width: "100%",
            maxWidth: 560,
            borderRadius: 24,
            overflow: "hidden",
            background: "linear-gradient(150deg,#081E36,#0B2A4A 58%,#123A63)",
            color: "#ffffff",
            boxShadow: "0 24px 60px -24px rgba(8,30,54,0.55)",
            textAlign: "center",
          }}
        >
          <div style={{ height: 4, background: "linear-gradient(90deg,#F59E0B,#FBBF24,#F59E0B)" }} />
          <div style={{ padding: "32px 28px 36px" }}>
            <div
              aria-hidden="true"
              style={{
                margin: "0 auto",
                width: 56,
                height: 56,
                borderRadius: 16,
                background: "rgba(245,158,11,0.15)",
                color: "#FBBF24",
                display: "grid",
                placeItems: "center",
                fontSize: 28,
                fontWeight: 900,
              }}
            >
              !
            </div>
            <p style={{ margin: "20px 0 0", fontSize: 11, fontWeight: 800, letterSpacing: "0.22em", color: "#FBBF24" }}>
              {tr("SOMETHING WENT WRONG", "কিছু একটা ভুল হয়েছে")}
            </p>
            <h1 style={{ margin: "8px 0 0", fontSize: 30, lineHeight: 1.2, fontWeight: 800 }}>
              {tr("This page could not load", "দুঃখিত, পেজটি লোড করা যায়নি")}
            </h1>
            <p style={{ margin: "8px 0 0", fontSize: 15, fontWeight: 700, color: "#FFC94D" }}>
              {tr("Sorry, this page could not load", "দুঃখিত, পেজটি লোড করা যায়নি")}
            </p>
            <p style={{ margin: "12px auto 0", maxWidth: 440, fontSize: 14, lineHeight: 1.65, color: "#C7D5E6" }}>
              {tr(
                "Please try again in a moment. If it keeps happening, reach us on WhatsApp or by phone and we will help.",
                "অনুগ্রহ করে কিছুক্ষণ পরে আবার চেষ্টা করুন। সমস্যাটি থেকে গেলে WhatsApp-এ বা ফোনে আমাদের সাথে যোগাযোগ করুন, আমরা সাহায্য করব।"
              )}
            </p>

            <button
              type="button"
              onClick={reset}
              style={{
                marginTop: 24,
                minHeight: 48,
                padding: "0 26px",
                border: "none",
                borderRadius: 12,
                background: "linear-gradient(180deg,#FBBF24,#F59E0B)",
                color: "#241a00",
                fontSize: 14,
                fontWeight: 800,
                cursor: "pointer",
              }}
            >
              {tr("Try Again", "আবার চেষ্টা করুন")}
            </button>

            <nav
              aria-label={tr("Helpful links", "সহায়ক লিংক")}
              style={{
                marginTop: 22,
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(110px,1fr))",
                gap: 8,
              }}
            >
              <a href="/" style={link}>{tr("Home", "হোম")}</a>
              <a href="/services" style={link}>{tr("Services", "সেবাসমূহ")}</a>
              <a href="/portfolio" style={link}>{tr("Portfolio", "প্রজেক্টসমূহ")}</a>
              <a href="/contact" style={link}>{tr("Contact", "যোগাযোগ")}</a>
            </nav>

            <div
              style={{
                marginTop: 10,
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
                gap: 8,
              }}
            >
              <a
                href={`https://wa.me/8801778506500?text=${encodeURIComponent(
                  tr(
                    "Assalamu alaikum, I need help with my building project.",
                    "আসসালামু আলাইকুম, আমার বিল্ডিং প্রজেক্টে সাহায্য প্রয়োজন।"
                  )
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ ...link, minHeight: 48, background: "#128C4B", border: "1px solid #128C4B", fontSize: 14 }}
              >
                {tr("WhatsApp Us", "WhatsApp করুন")}
              </a>
              <a href="tel:+8801778506500" style={{ ...link, minHeight: 48, fontSize: 14 }}>
                {tr("Call", "কল করুন")} 01778-506500
              </a>
            </div>

            <p style={{ margin: "20px 0 0", fontSize: 12, color: "#9FB4CC" }}>
              {"HF Design & Engineering Solutions"} · 01778-506500 · 01631-186218
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}
