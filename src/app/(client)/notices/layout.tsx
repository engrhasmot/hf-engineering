import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Server-rendered per-page metadata (the page itself is a client component).
export const metadata: Metadata = generateSEOMeta({
  title: "Notices & Updates",
  description: "Official notices, regulatory updates, site guidance, holidays and offers published by HF Engineering — pinned first, then newest.",
  path: "/notices",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
