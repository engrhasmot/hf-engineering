import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Server-rendered per-page metadata (the page itself is a client component).
export const metadata: Metadata = generateSEOMeta({
  title: "Track Plan Status",
  description: "Track your building plan approval status with your File ID or phone number.",
  path: "/track-plan",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
