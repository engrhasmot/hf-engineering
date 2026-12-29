import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Server-rendered per-page metadata (the page itself is a client component).
export const metadata: Metadata = generateSEOMeta({
  title: "Approval Guide — Documents & Process",
  description: "RAJUK and Municipality / Union Parishad building plan approval document checklist with a 5-step process. Tick what you have and see your file readiness.",
  path: "/approval-guide",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
