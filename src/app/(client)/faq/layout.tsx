import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Server-rendered per-page metadata (the page itself is a client component).
export const metadata: Metadata = generateSEOMeta({
  title: "FAQ - Frequently Asked Questions",
  description: "Answers on building plan approval, structural design, soil test, BOQ and site supervision. HF Design & Engineering Solutions, Savar.",
  path: "/faq",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
