import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Server-rendered per-page metadata (the page itself is a client component).
export const metadata: Metadata = generateSEOMeta({
  title: "Engineering Blog & Construction Guides",
  description: "Construction guides for building anywhere in Bangladesh: house design, soil test, roof casting, BNBC 2020, BOQ cost and plan submission — for local and expatriate (NRB) owners.",
  path: "/blog",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
