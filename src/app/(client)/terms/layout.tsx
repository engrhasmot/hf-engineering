import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Server-rendered per-page metadata (the page itself is a server component).
export const metadata: Metadata = generateSEOMeta({
  title: "Terms of Service",
  description:
    "Terms for HF Design & Engineering Solutions: contractual fee agreed in writing, advance payment, manual bKash/Nagad payment, and plan approval decided by the concerned authority.",
  path: "/terms",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
