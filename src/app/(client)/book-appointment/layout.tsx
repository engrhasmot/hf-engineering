import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Server-rendered per-page metadata (the page itself is a client component).
export const metadata: Metadata = generateSEOMeta({
  title: "Book Appointment - Engineering Consultation & Site Visit",
  description: "Book a free engineering consultation and site visit in Savar and Dhaka for building design, plan approval, soil test and casting supervision.",
  path: "/book-appointment",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
