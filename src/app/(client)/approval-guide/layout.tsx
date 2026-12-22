import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Server-rendered per-page metadata (the page itself is a client component).
export const metadata: Metadata = generateSEOMeta({
  title: "Plan Approval Guide & Checklist",
  description: "Building plan approval checklist for Paurashava, Union Parishad and RAJUK: required documents, structural design, soil test and setback rules in Savar and Dhaka.",
  path: "/approval-guide",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
