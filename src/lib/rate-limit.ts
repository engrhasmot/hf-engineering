import { NextResponse } from "next/server";

// Best-effort in-memory limiter (per server instance). Stops casual abuse /
// spam relays; a shared store (Redis/Upstash) is the scale-up path.
const buckets = new Map<string, { count: number; resetAt: number }>();

export function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

export function rateLimit(req: Request, key: string, limit: number, windowMs: number): NextResponse | null {
  const now = Date.now();
  const id = `${key}:${clientIp(req)}`;
  const entry = buckets.get(id);
  if (!entry || now > entry.resetAt) {
    buckets.set(id, { count: 1, resetAt: now + windowMs });
    return null;
  }
  entry.count += 1;
  if (entry.count > limit) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(Math.ceil((entry.resetAt - now) / 1000)) } }
    );
  }
  return null;
}

export function normalizePhone(phone: string): string {
  return String(phone || "").replace(/[+\s-]/g, "").replace(/^880/, "0");
}

export function phoneVariants(phone: string): string[] {
  const local = normalizePhone(phone);
  const set = new Set<string>([local, phone]);
  if (/^01\d{9}$/.test(local)) {
    set.add(`880${local.slice(1)}`);
    set.add(`+880${local.slice(1)}`);
  }
  return [...set].filter(Boolean);
}
