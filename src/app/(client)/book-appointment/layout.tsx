import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Server-rendered per-page metadata (the page itself is a client component).
export const metadata: Metadata = generateSEOMeta({
  title: "Book Consultation",
  description: "Request a consultation by phone or WhatsApp for building design, plan submission support, soil test and casting supervision.",
  path: "/book-appointment",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
