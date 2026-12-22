import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Server-rendered per-page metadata (the page itself is a client component).
export const metadata: Metadata = generateSEOMeta({
  title: "Portfolio",
  description: "Project gallery of 2D architectural drawings, 3D renders, structural analysis and construction supervision across Savar and Dhaka.",
  path: "/portfolio",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
