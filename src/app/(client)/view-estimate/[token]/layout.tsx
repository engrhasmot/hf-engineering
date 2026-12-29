import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Private per-client estimate link: keep it out of search indexes
// (robots.txt already disallows /view-estimate/ as well).
export const metadata: Metadata = generateSEOMeta({
  title: "Your Estimate",
  description: "Private estimate shared by HF Design & Engineering Solutions.",
  path: "/view-estimate",
  noIndex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
