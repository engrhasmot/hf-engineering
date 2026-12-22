import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Server-rendered per-page metadata (the page itself is a client component).
export const metadata: Metadata = generateSEOMeta({
  title: "Official Work Order & RFP Request",
  description: "Submit project requirements and request a formal engineering work order, drawing contract or construction proposal.",
  path: "/work-order",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
