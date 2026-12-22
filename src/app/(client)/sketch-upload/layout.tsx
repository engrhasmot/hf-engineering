import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Server-rendered per-page metadata (the page itself is a client component).
export const metadata: Metadata = generateSEOMeta({
  title: "Send Floor Sketch - Free Plan Consultation",
  description: "Upload your land sketch or measurements for a free draft plan review by the principal engineer of HF Design & Engineering Solutions.",
  path: "/sketch-upload",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
