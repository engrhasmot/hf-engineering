import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Server-rendered per-page metadata (the page itself is a client component).
export const metadata: Metadata = generateSEOMeta({
  title: "Portfolio",
  description: "Real project gallery: house plans, duplex and complete building design, 3D renders and structural drawings for plots across Bangladesh, including NRB owners building back home.",
  path: "/portfolio",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
