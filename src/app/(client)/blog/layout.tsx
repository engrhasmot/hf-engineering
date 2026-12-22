import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Server-rendered per-page metadata (the page itself is a client component).
export const metadata: Metadata = generateSEOMeta({
  title: "Engineering Blog & Construction Guides",
  description: "Construction guides for Savar and Dhaka: soil test, roof casting, BNBC 2020 code and municipal plan approval.",
  path: "/blog",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
