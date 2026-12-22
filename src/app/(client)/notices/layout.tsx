import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Server-rendered per-page metadata (the page itself is a client component).
export const metadata: Metadata = generateSEOMeta({
  title: "Official Notice Board",
  description: "Official notices, building code updates and site safety guidance from HF Design & Engineering Solutions.",
  path: "/notices",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
