import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Server-rendered per-page metadata (the page itself is a client component).
export const metadata: Metadata = generateSEOMeta({
  title: "Engr. Md. Hasmot Ali - Official Digital Business Card",
  description: "Official digital business card of Engr. Md. Hasmot Ali, Founder and Principal Structural Consultant at HF Design & Engineering Solutions, Savar, Dhaka.",
  path: "/card",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
