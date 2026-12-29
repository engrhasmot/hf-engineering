import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Server-rendered per-page metadata (the page itself is a client component).
export const metadata: Metadata = generateSEOMeta({
  title: "Our Engineering Team",
  description: "Meet the team at HF Design & Engineering Solutions — building design planned with 10+ years of practical work experience, for clients across Bangladesh and expatriate (NRB) owners.",
  path: "/team",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
