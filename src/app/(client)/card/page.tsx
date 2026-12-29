"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Phone, Share2, Download, Copy, Check, QrCode, RotateCw, X, Globe,
} from "lucide-react";
import QRCode from "qrcode";
import { toast } from "sonner";
import { getSiteUrl } from "@/lib/constants";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";
import SEOHead from "@/components/shared/SEOHead";

const SERVICES = [
  "2D Plan", "3D Design", "Structural Design", "BOQ",
  "Soil & Survey", "Supervision", "Plan Submission Support",
];

export default function DigitalCardPage() {
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState("");

  const cardUrl =
    typeof window !== "undefined" ? window.location.href : `${getSiteUrl()}/card`;

  useEffect(() => {
    QRCode.toDataURL(cardUrl, {
      width: 480, margin: 2, color: { dark: "#071626", light: "#FFFFFF" },
    }).then(setQrDataUrl).catch((e) => console.error("QR generation error:", e));
  }, [cardUrl]);

  const handleDownloadVCard = () => {
    const vCard = [
      "BEGIN:VCARD", "VERSION:3.0",
      "N:Ali;Md. Hasmot;Engr.;;",
      "FN:Engr. Md. Hasmot Ali",
      "ORG:HF Design & Engineering Solutions",
      "TITLE:Founder",
      "TEL;TYPE=CELL,VOICE,pref:+8801778506500",
      "TEL;TYPE=WORK,VOICE:+8801631186218",
      "URL;TYPE=WORK:https://hf-engineering.vercel.app/card",
      "NOTE:Building design & engineering — 2D Plan, 3D Design, Structural Design, BOQ, Soil & Survey, Supervision, Plan Submission Support. 10+ years practical work experience.",
      "END:VCARD",
    ].join("\r\n");
    const url = URL.createObjectURL(new Blob([vCard], { type: "text/vcard;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "Engr_Md_Hasmot_Ali_HF_Engineering.vcf";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Contact file downloaded — save it to your phone.");
  };

  const handleCopyLink = async () => {
    try { await navigator.clipboard.writeText(cardUrl); } catch { /* clipboard unavailable */ }
    setCopied(true);
    toast.success("Card link copied.");
    setTimeout(() => setCopied(false), 2500);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Engr. Md. Hasmot Ali — HF Digital Card",
          text: "Engr. Md. Hasmot Ali | Founder, HF Design & Engineering Solutions.",
          url: cardUrl,
        });
      } catch { /* user cancelled */ }
    } else handleCopyLink();
  };

  const handleDownloadQR = () => {
    if (!qrDataUrl) return;
    const a = document.createElement("a");
    a.href = qrDataUrl;
    a.download = "HF_Digital_Card_QR.png";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    toast.success("QR code image downloaded.");
  };

  const face =
    "absolute inset-0 w-full h-full rounded-2xl p-5 sm:p-6 flex flex-col justify-between overflow-hidden shadow-2xl border border-amber-500/40 bg-gradient-to-br from-[#071626] via-[#0B2A4A] to-[#040e1a]";
  const grid = {
    backgroundImage:
      "linear-gradient(rgba(242,169,0,.22) 1px,transparent 1px),linear-gradient(90deg,rgba(242,169,0,.22) 1px,transparent 1px)",
    backgroundSize: "24px 24px",
  } as const;

  return (
    <div className="flex-1 bg-[#050f1c] text-slate-100 py-5 px-3 sm:px-6 relative overflow-x-hidden">
      <SEOHead
        title="Engr. Md. Hasmot Ali | HF Digital Card"
        description="Digital card of Engr. Md. Hasmot Ali, Founder of HF Design & Engineering Solutions. Call, WhatsApp, save contact or share."
      />
      <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 bg-amber-500/15 rounded-full blur-[110px]" />
      <div className="pointer-events-none absolute top-1/3 -right-24 w-72 h-72 bg-blue-600/15 rounded-full blur-[120px]" />

      <div className="relative max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-3 px-0.5">
          <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-amber-400">HF Digital Card</p>
          <div className="flex gap-1.5">
            {[
              { label: "Show QR Code", icon: <QrCode className="w-4 h-4 text-amber-400" />, fn: () => setShowQR(true) },
              { label: "Share Card", icon: <Share2 className="w-4 h-4" />, fn: handleShare },
              { label: "Copy Card Link", icon: copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />, fn: handleCopyLink },
            ].map((b) => (
              <button key={b.label} onClick={b.fn} title={b.label} aria-label={b.label}
                className="p-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-amber-400/50 text-slate-300 transition-colors">
                {b.icon}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-[1.25fr_1fr] gap-4 items-start">
          <div>
            {/* Flip card */}
            <div
              className="relative w-full aspect-[1.75/1] min-h-[230px] cursor-pointer select-none [perspective:1200px]"
              onClick={() => setIsFlipped((f) => !f)}
              role="button" tabIndex={0}
              aria-label={isFlipped ? "Flip card to front" : "Flip card to see QR back"}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setIsFlipped((f) => !f); } }}
            >
              <div className="relative w-full h-full transition-transform duration-700"
                style={{ transformStyle: "preserve-3d", transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)" }}>
                {/* Front */}
                <div className={face} style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}>
                  <div className="absolute inset-0 opacity-10 pointer-events-none" style={grid} />
                  <div className="absolute top-0 right-0 w-40 h-40 bg-amber-400/15 rounded-full blur-2xl pointer-events-none" />
                  <div className="relative flex items-start justify-between">
                    <div>
                      <p className="text-[10px] sm:text-[11px] font-extrabold tracking-[0.18em] text-amber-400 uppercase">
                        HF Design &amp; Engineering Solutions
                      </p>
                      <p className="text-[9px] sm:text-[10px] tracking-wider text-slate-300 uppercase mt-0.5">
                        Building design &amp; engineering
                      </p>
                    </div>
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-amber-300 to-amber-600 p-[1.5px] shrink-0">
                      <div className="w-full h-full rounded-[10px] bg-[#071626] flex items-center justify-center">
                        <span className="font-extrabold text-sm bg-gradient-to-br from-amber-200 to-amber-500 bg-clip-text text-transparent font-heading">HF</span>
                      </div>
                    </div>
                  </div>
                  <div className="relative">
                    <h1 className="text-xl sm:text-3xl font-black text-white font-heading tracking-tight">Engr. Md. Hasmot Ali</h1>
                    <p className="text-xs sm:text-sm font-semibold text-amber-400 mt-0.5">Founder</p>
                    <p className="text-[10px] sm:text-xs text-slate-300 mt-1">10+ years practical work experience</p>
                  </div>
                  <div className="relative pt-2 border-t border-slate-700/60 flex items-center justify-between text-[10px] sm:text-[11px] text-slate-200">
                    <span className="flex items-center gap-2.5">
                      <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-amber-400" />01778-506500</span>
                      <span className="hidden sm:inline">01631-186218</span>
                    </span>
                    <span className="flex items-center gap-1 text-amber-400/90">Tap to flip <RotateCw className="w-2.5 h-2.5" /></span>
                  </div>
                </div>
                {/* Back */}
                <div className={face} style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
                  <div className="absolute inset-0 opacity-10 pointer-events-none" style={grid} />
                  <div className="relative flex items-center justify-between pb-2 border-b border-slate-700/60">
                    <p className="text-[10px] sm:text-xs font-bold text-amber-400 uppercase tracking-widest">Scan to open the digital card</p>
                    <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">QR</span>
                  </div>
                  <div className="relative grid grid-cols-[auto_1fr] gap-4 items-center">
                    <div className="p-1.5 bg-white rounded-xl shadow-lg shrink-0">
                      {qrDataUrl
                        ? <img src={qrDataUrl} alt="QR code linking to hf-engineering.vercel.app/card" className="w-20 h-20 sm:w-24 sm:h-24 object-contain" />
                        : <div className="w-20 h-20 sm:w-24 sm:h-24 bg-slate-200 animate-pulse rounded" />}
                    </div>
                    <div className="space-y-1.5 text-[11px] sm:text-xs text-slate-200 min-w-0">
                      <p className="font-bold text-white">Engr. Md. Hasmot Ali</p>
                      <p className="text-amber-400 font-semibold">Founder · HF Design &amp; Engineering Solutions</p>
                      <p className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />01778-506500 <span className="text-slate-400">(Call &amp; WhatsApp)</span></p>
                      <p className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />01631-186218</p>
                      <p className="flex items-center gap-1.5 truncate"><Globe className="w-3.5 h-3.5 text-amber-400 shrink-0" />hf-engineering.vercel.app/card</p>
                    </div>
                  </div>
                  <div className="relative pt-2 border-t border-slate-700/60 flex items-center justify-between text-[10px] text-slate-400">
                    <span className="text-amber-400 font-medium">hf-engineering.vercel.app/card</span>
                    <span className="flex items-center gap-1">Tap to flip front <RotateCw className="w-2.5 h-2.5" /></span>
                  </div>
                </div>
              </div>
            </div>

            <button onClick={() => setIsFlipped((f) => !f)}
              className="mt-2.5 w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-slate-200 bg-slate-900/90 border border-slate-700/60 hover:border-amber-400/50 hover:text-amber-400 transition-colors">
              <RotateCw className={`w-3.5 h-3.5 text-amber-400 transition-transform duration-500 ${isFlipped ? "rotate-180" : ""}`} />
              {isFlipped ? "Flip card — see the front" : "Flip card — see the QR back"}
            </button>

            {/* Primary actions */}
            <div className="grid grid-cols-2 gap-2 mt-2.5">
              <a href="tel:+8801778506500"
                className="py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 transition-colors">
                <Phone className="w-4 h-4" /> Call now
              </a>
              <a href="https://wa.me/8801778506500" target="_blank" rel="noopener noreferrer"
                className="py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-extrabold text-sm flex items-center justify-center gap-2 transition-colors">
                <WhatsAppIcon className="w-4 h-4" /> WhatsApp
              </a>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-2">
              <button onClick={handleDownloadVCard}
                className="py-2.5 px-1 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-amber-400/50 text-[11px] sm:text-xs font-bold text-slate-100 flex items-center justify-center gap-1.5 transition-colors">
                <Download className="w-3.5 h-3.5 text-amber-400" /> Save Contact
              </button>
              <button onClick={handleShare}
                className="py-2.5 px-1 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-amber-400/50 text-[11px] sm:text-xs font-bold text-slate-100 flex items-center justify-center gap-1.5 transition-colors">
                <Share2 className="w-3.5 h-3.5 text-amber-400" /> Share Card
              </button>
              <button onClick={() => setShowQR(true)}
                className="py-2.5 px-1 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-amber-400/50 text-[11px] sm:text-xs font-bold text-slate-100 flex items-center justify-center gap-1.5 transition-colors">
                <QrCode className="w-3.5 h-3.5 text-amber-400" /> QR Code
              </button>
            </div>
          </div>

          {/* Side panel */}
          <div className="bg-slate-900/85 border border-slate-800 rounded-2xl p-4 sm:p-5">
            <h2 className="text-base font-extrabold text-white font-heading">Engr. Md. Hasmot Ali</h2>
            <p className="text-xs text-slate-400 mt-0.5">Founder · HF Design &amp; Engineering Solutions · 10+ years practical work experience</p>

            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-400 mt-4 mb-2">Services</p>
            <div className="flex flex-wrap gap-1.5">
              {SERVICES.map((s) => (
                <span key={s} className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700/60 text-slate-200 font-medium">{s}</span>
              ))}
            </div>

            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-400 mt-4 mb-2">Phone</p>
            <div className="space-y-1.5">
              {[
                { num: "01778-506500", note: "Call & WhatsApp", href: "tel:+8801778506500" },
                { num: "01631-186218", note: "Call", href: "tel:+8801631186218" },
              ].map((p) => (
                <div key={p.num} className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-950/60 border border-slate-800">
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-white tracking-wide">{p.num}</span>
                    <span className="block text-[10px] text-slate-400">{p.note}</span>
                  </span>
                  <a href={p.href} aria-label={`Call ${p.num}`}
                    className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-300 text-[11px] font-bold hover:bg-amber-500/25 transition-colors">
                    <Phone className="w-3 h-3" /> Call
                  </a>
                </div>
              ))}
            </div>

            <div className="flex gap-2 mt-4">
              <Link href="/services" className="flex-1 text-center py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-bold text-slate-200 transition-colors">Services</Link>
              <Link href="/portfolio" className="flex-1 text-center py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-bold text-slate-200 transition-colors">Portfolio</Link>
              <Link href="/contact" className="flex-1 text-center py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-bold text-slate-200 transition-colors">Contact</Link>
            </div>
          </div>
        </div>

        <p className="text-center text-[11px] text-slate-500 mt-5 pb-2">
          HF Design &amp; Engineering Solutions · hf-engineering.vercel.app/card
        </p>
      </div>

      {showQR && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4" onClick={() => setShowQR(false)}>
          <div className="relative bg-slate-900 border border-slate-700/80 rounded-2xl p-5 max-w-xs w-full text-center shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setShowQR(false)} aria-label="Close QR code"
              className="absolute top-3 right-3 p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-bold text-base text-white font-heading">Scan to open the digital card</h3>
            <p className="text-[11px] text-slate-400 mt-1 mb-4">Point any phone camera at the code.</p>
            <div className="bg-white p-3 rounded-2xl inline-block shadow-xl border-2 border-amber-400/30">
              {qrDataUrl
                ? <img src={qrDataUrl} alt="QR code linking to hf-engineering.vercel.app/card" className="w-44 h-44 mx-auto" />
                : <div className="w-44 h-44 flex items-center justify-center text-slate-400 text-xs">Generating QR…</div>}
            </div>
            <p className="text-[11px] text-amber-400 font-bold mt-3 mb-4 tracking-wide">hf-engineering.vercel.app/card</p>
            <button onClick={handleDownloadQR} disabled={!qrDataUrl}
              className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-colors">
              <Download className="w-4 h-4" /> Download QR
            </button>
            <button onClick={() => setShowQR(false)}
              className="w-full py-2 mt-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
