import type { Metadata } from "next";
import { Inter, Montserrat, Hind_Siliguri } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { getSiteUrl } from "@/lib/constants";
import "./globals.css";

// Body font
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Headings font
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

// Bengali font
const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind",
  weight: ["400", "500", "600", "700"],
  subsets: ["bengali"],
  display: "swap",
  // Bengali font loads on demand (BN mode / Bangla text) instead of
  // preloading 4 weight files on every English page load.
  preload: false,
});

// Search-engine site verification, only emitted when configured in the
// environment (values live in Vercel env settings, never in the repo).
const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const bingSiteVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  alternates: { canonical: getSiteUrl() },
  ...((googleSiteVerification || bingSiteVerification)
    ? {
        verification: {
          ...(googleSiteVerification ? { google: googleSiteVerification } : {}),
          ...(bingSiteVerification
            ? { other: { "msvalidate.01": bingSiteVerification } }
            : {}),
        },
      }
    : {}),
  title: {
    default: "HF Design & Engineering Solutions | Planned Design, Safe Construction",
    template: "%s | HF Design & Engineering Solutions",
  },
  description:
    "Building design, house plan, 3D elevation, structural drawing, BOQ and plan submission support across Bangladesh, including expatriate (NRB) clients building back home. WhatsApp 01778-506500. Fee: Contractual.",
  keywords: [
    "HF Design & Engineering Solutions",
    "HF Engineering",
    "civil engineering Bangladesh",
    "architectural design Bangladesh",
    "structural drafting Bangladesh",
    "BOQ estimation",
    "plan passing",
    "site supervision",
    "Bangladesh",
    "2D plans",
    "3D design",
    "construction",
    "3D rendering",
    "plan submission support",
    "plan approval Bangladesh",
    "structural design Bangladesh",
    "cost estimator",
    "construction cost estimator",
    "residential building design",
    "commercial building design",
    // Bangladesh-wide + NRB / প্রবাসী audience. Project locations such
    // as Dhaka or Savar are examples only, not the service boundary.
    "building design Bangladesh",
    "house plan design Bangladesh",
    "complete building design Bangladesh",
    "structural design Bangladesh",
    "soil test Bangladesh",
    "site supervision Bangladesh",
    "বাড়ির নকশা",
    "বাড়ি নির্মাণ বাংলাদেশ",
    "প্রবাসী বাড়ি নির্মাণ",
    "প্রবাসীদের বাড়ির নকশা",
    "NRB house construction Bangladesh",
    "expatriate building design Bangladesh",
    "probashi house design Bangladesh",
    "build house in Bangladesh from abroad",
  ],
  authors: [{ name: "HF Design & Engineering Solutions" }],
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "HF Design & Engineering Solutions",
    description:
      "Planned Design, Safe Construction — Building design, house plan, 3D elevation, structural drawing, BOQ and plan submission support across Bangladesh, including NRB clients building from abroad.",
    type: "website",
    url: getSiteUrl(),
    locale: "en_BD",
    siteName: "HF Design & Engineering Solutions",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "HF Design & Engineering Solutions logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "HF Design & Engineering Solutions",
    description:
      "Planned Design, Safe Construction — Building design, house plan, 3D elevation, structural drawing, BOQ and plan submission support across Bangladesh, including NRB clients building from abroad.",
    images: ["/og-image.png"],
  },
};

import { LanguageProvider } from "@/context/LanguageContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${montserrat.variable} ${hindSiliguri.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans overflow-x-hidden">
        {/* Bangla routes (/bn, /bn/*) declare lang="bn" before first
            paint; LanguageProvider keeps it in sync after hydration.
            Reading headers() here would force every page dynamic. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(location.pathname==='/bn'||location.pathname.indexOf('/bn/')===0){document.documentElement.lang='bn';}",
          }}
        />
        <LanguageProvider>
          {children}
        </LanguageProvider>
        <Toaster richColors position="top-right" />
        {/* Server-rendered structured data (plain script, present in the
            initial HTML for crawlers). Organization address stays in
            schema only; it is not shown on the visible site. */}
        <script
          id="jsonld-organization"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": `${getSiteUrl()}/#organization`,
              name: "HF Design & Engineering Solutions",
              alternateName: "HF",
              description: "Building design, house plan, 3D elevation, structural drawing, BOQ and plan submission support across Bangladesh, including expatriate (NRB) clients building back home.",
              url: getSiteUrl(),
              logo: `${getSiteUrl()}/images/logo.png`,
              telephone: "+880-1631-186218",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Ayesha Manzil, House 14/05, Ward No. 1, Nayabari",
                addressLocality: "Savar Radio Colony, Dhaka",
                addressCountry: "BD",
              },
              areaServed: {
                "@type": "Country",
                name: "Bangladesh",
              },
              sameAs: [
                `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "8801778506500"}`,
                "https://www.facebook.com/profile.php?id=61592186641331",
              ],
              knowsAbout: [
                "Civil Engineering",
                "Architectural Design",
                "Structural Drafting",
                "3D Rendering",
                "BOQ Estimation",
                "Plan Passing",
                "Construction Supervision",
              ],
            }).replace(/</g, "\\u003c"),
          }}
        />
        <script
          id="jsonld-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": `${getSiteUrl()}/#website`,
              name: "HF Design & Engineering Solutions",
              alternateName: "HF",
              url: getSiteUrl(),
              inLanguage: ["en-BD", "bn-BD"],
              publisher: { "@id": `${getSiteUrl()}/#organization` },
            }).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
