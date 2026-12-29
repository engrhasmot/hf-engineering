import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Server-rendered per-page metadata (the page itself is a client component).
export const metadata: Metadata = generateSEOMeta({
  title: "Engr. Md. Hasmot Ali — HF Digital Card",
  description: "Digital card of Engr. Md. Hasmot Ali, Founder of HF Design & Engineering Solutions. Call, WhatsApp, save contact or share.",
  path: "/card",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
