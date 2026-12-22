import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Server-rendered per-page metadata (the page itself is a client component).
export const metadata: Metadata = generateSEOMeta({
  title: "Our Engineering Team",
  description: "Meet the civil engineers, structural consultants and architectural drafters at HF Design & Engineering Solutions, Savar, Dhaka.",
  path: "/team",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
