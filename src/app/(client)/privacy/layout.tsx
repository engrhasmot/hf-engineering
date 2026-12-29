import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Server-rendered per-page metadata (the page itself is a server component).
export const metadata: Metadata = generateSEOMeta({
  title: "Privacy Policy",
  description:
    "How HF Design & Engineering Solutions collects, uses and protects the information you share through this website, forms, uploads and manual payments.",
  path: "/privacy",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
