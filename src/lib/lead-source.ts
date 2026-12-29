/**
 * Lead-source tracking helpers (add-only, no backend change).
 *
 * Every WhatsApp / call CTA that uses these helpers carries a short
 * source tag so an incoming lead can be traced back to the page or
 * campaign that produced it:
 *
 *   [Source: Website - /portfolio/<slug>]
 *   [Source: facebook / post / eid-offer]   (from UTM parameters)
 *
 * UTM convention for anything shared outside the site (Facebook posts,
 * YouTube descriptions, Google Business Profile, leaflets with QR):
 *   ?utm_source=facebook&utm_medium=post&utm_campaign=<short-name>
 *   ?utm_source=google&utm_medium=gbp&utm_campaign=profile
 *   ?utm_source=youtube&utm_medium=video&utm_campaign=<video-name>
 *   ?utm_source=leaflet&utm_medium=qr&utm_campaign=<area-or-month>
 *
 * First-touch UTM values are kept in sessionStorage so the source tag
 * survives navigation to another page before the visitor taps WhatsApp.
 * No personal data is collected; only the campaign labels above.
 */

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign"] as const;
const STORAGE_KEY = "hf_lead_utm";

/** Sanitise a source label: short, printable, no brackets/newlines. */
export function cleanLeadSource(value: string): string {
  return value
    .replace(/[\[\]\r\n]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 120);
}

/** "[Source: ...]" suffix appended to a prefilled WhatsApp message. */
export function leadSourceTag(source: string): string {
  const clean = cleanLeadSource(source);
  return clean ? `\n\n[Source: ${clean}]` : "";
}

/**
 * Build a wa.me link whose prefilled text ends with the source tag.
 * `source` is a stable label such as "Website footer",
 * "Portfolio - <project-slug>" or "Home hero".
 */
export function whatsappLeadHref(
  whatsappNumber: string,
  message: string,
  source: string
): string {
  const text = `${message}${leadSourceTag(source)}`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/**
 * Client-only: resolve the best available source label for the current
 * visit — first-touch UTM parameters when present, otherwise the
 * current page path. Returns "" during SSR.
 */
export function currentLeadSource(fallbackLabel?: string): string {
  if (typeof window === "undefined") return fallbackLabel ?? "";
  try {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = UTM_KEYS.map((key) => params.get(key)?.trim() || "");
    if (fromUrl.some(Boolean)) {
      const label = fromUrl.filter(Boolean).join(" / ");
      try {
        window.sessionStorage.setItem(STORAGE_KEY, label);
      } catch {
        // Storage unavailable (private mode): URL label still applies.
      }
      return cleanLeadSource(label);
    }
    try {
      const stored = window.sessionStorage.getItem(STORAGE_KEY);
      if (stored) return cleanLeadSource(stored);
    } catch {
      // Ignore storage errors and fall through to the page path.
    }
  } catch {
    // Malformed URL: fall through to the page path.
  }
  const path = window.location.pathname || "/";
  return cleanLeadSource(fallbackLabel ? `${fallbackLabel} - ${path}` : `Website - ${path}`);
}

/** Client-only: append the current source tag to an outgoing message. */
export function withCurrentLeadSource(message: string, fallbackLabel?: string): string {
  const source = currentLeadSource(fallbackLabel);
  if (!source || message.includes("[Source:")) return message;
  return `${message}${leadSourceTag(source)}`;
}
