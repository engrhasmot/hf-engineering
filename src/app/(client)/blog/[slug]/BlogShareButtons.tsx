"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";

/**
 * Small client island for the server-rendered article page: copy-link
 * needs the clipboard; WhatsApp/Facebook are plain share links built
 * from the canonical URL passed in from the server.
 */
export default function BlogShareButtons({
  title,
  url,
}: {
  title: string;
  url: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const shareText = `${title} — HF Design & Engineering Solutions`;

  return (
    <div className="flex items-center gap-2">
      <span className="flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-muted-foreground">
        <Share2 className="h-3.5 w-3.5" /> Share
      </span>
      <button
        type="button"
        onClick={copyLink}
        aria-label="Copy article link"
        className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-accent/60 hover:text-primary"
      >
        {copied ? (
          <Check className="h-4 w-4 text-emerald-600" />
        ) : (
          <Copy className="h-4 w-4" />
        )}
      </button>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${shareText}\n${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on WhatsApp"
        className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card text-emerald-600 transition-colors hover:border-emerald-500/60"
      >
        <WhatsAppIcon className="h-4 w-4" />
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on Facebook"
        className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card text-blue-600 transition-colors hover:border-blue-500/60"
      >
        <span className="text-base font-black leading-none">f</span>
      </a>
      <span aria-live="polite" className="sr-only">
        {copied ? "Link copied" : ""}
      </span>
      {copied && (
        <span className="text-xs font-semibold text-emerald-600">
          Link copied
        </span>
      )}
    </div>
  );
}
