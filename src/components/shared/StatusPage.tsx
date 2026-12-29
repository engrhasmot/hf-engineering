import Link from "next/link";
import { Home, Wrench, Images, Mail, Phone, RefreshCw, Compass, TriangleAlert } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";

/**
 * Compact premium navy/amber status screen shared by the 404 page and the
 * error boundaries. It never receives or shows error details — visitors only
 * see a plain message and clear next steps.
 */
export default function StatusPage({
  kind,
  onRetry,
  variant = "page",
}: {
  kind: "not-found" | "error";
  onRetry?: () => void;
  variant?: "page" | "embedded";
}) {
  const is404 = kind === "not-found";
  const waHref = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
    "Assalamu alaikum, I need help with my building project."
  )}`;

  const navLinks = [
    { label: "Home", href: "/", icon: Home },
    { label: "Services", href: "/services", icon: Wrench },
    { label: "Portfolio", href: "/portfolio", icon: Images },
    { label: "Contact", href: "/contact", icon: Mail },
  ];

  return (
    <div
      className={`flex items-center justify-center bg-[#F8FAFC] px-4 py-10 ${
        variant === "page" ? "min-h-screen" : "min-h-[68vh]"
      }`}
    >
      <div className="w-full max-w-xl overflow-hidden rounded-3xl bg-[linear-gradient(150deg,#081E36,#0B2A4A_58%,#123A63)] text-white shadow-[0_24px_60px_-24px_rgba(8,30,54,0.55)]">
        <div className="h-1 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500" />
        <div className="px-6 py-8 text-center sm:px-10 sm:py-10">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-amber-500/15 text-amber-400">
            {is404 ? <Compass className="h-7 w-7" /> : <TriangleAlert className="h-7 w-7" />}
          </span>

          <p className="mt-5 text-[11px] font-extrabold tracking-[0.22em] text-amber-400">
            {is404 ? "ERROR 404" : "SOMETHING WENT WRONG"}
          </p>
          <h1 className="mt-2 font-heading text-3xl font-extrabold leading-tight sm:text-4xl">
            {is404 ? "Page not found" : "This page could not load"}
          </h1>
          <p className="mt-2 text-[15px] font-semibold text-[#FFC94D]">
            {is404 ? "পেজটি খুঁজে পাওয়া যায়নি" : "দুঃখিত, পেজটি লোড করা যায়নি"}
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#C7D5E6]">
            {is404
              ? "The page you are looking for may have moved or no longer exists. Use the links below, or talk to us directly."
              : "Please try again in a moment. If it keeps happening, reach us on WhatsApp or by phone and we will help."}
          </p>

          {onRetry ? (
            <button
              type="button"
              onClick={onRetry}
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl bg-gradient-to-b from-amber-400 to-amber-500 px-6 text-sm font-extrabold text-[#241a00] transition hover:brightness-105"
            >
              <RefreshCw className="h-4 w-4" /> Try Again
            </button>
          ) : null}

          <nav aria-label="Helpful links" className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {navLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/[0.07] px-3 text-[13px] font-extrabold text-white transition hover:border-amber-400/60 hover:text-amber-300"
                >
                  <Icon className="h-4 w-4 text-amber-400" /> {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#128C4B] px-4 text-sm font-extrabold text-white transition hover:bg-[#0e7a40]"
            >
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp Us
            </a>
            <a
              href="tel:+8801778506500"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 text-sm font-extrabold text-white transition hover:bg-white/20"
            >
              <Phone className="h-4 w-4 text-amber-400" /> Call 01778-506500
            </a>
          </div>

          <p className="mt-5 text-xs text-[#9FB4CC]">
            HF Design &amp; Engineering Solutions ·{" "}
            <a href="tel:+8801778506500" className="font-bold text-[#C7D5E6] hover:text-amber-300">
              01778-506500
            </a>{" "}
            ·{" "}
            <a href="tel:+8801631186218" className="font-bold text-[#C7D5E6] hover:text-amber-300">
              01631-186218
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
