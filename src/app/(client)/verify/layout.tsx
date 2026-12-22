import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Server-rendered per-page metadata (the page itself is a client component).
export const metadata: Metadata = generateSEOMeta({
  title: "Document & Drawing Verification",
  description: "Verify official drawings, quotations, bills and plans issued by HF Design & Engineering Solutions.",
  path: "/verify",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
