import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Server-rendered per-page metadata (the page itself is a client component).
export const metadata: Metadata = generateSEOMeta({
  title: "Send Sketch - Free Plan Consultation",
  description: "Send your land sketch or measurements for a free initial review and phone consultation from HF Design & Engineering Solutions.",
  path: "/sketch-upload",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
