import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Server-rendered metadata for /services: unique canonical, keywords and
// social card for the services page (the page keeps its own title and
// description). Audience is all of Bangladesh plus NRB / প্রবাসী clients
// building from abroad.
export const metadata: Metadata = generateSEOMeta({
  title: "Building Design & Engineering Services in Bangladesh",
  description:
    "Digital land survey, architectural drawing, structural drawing, 3D design (interior & exterior), electrical drawing, plumbing drawing, working drawing, bar bending schedule, estimate / BOQ and approval drawing & submission and soil test support across Bangladesh, including প্রবাসী (NRB) clients building from abroad.",
  path: "/services",
  keywords: [
    "building design services Bangladesh",
    "architectural drawing Bangladesh",
    "working drawing Bangladesh",
    "bar bending schedule Bangladesh",
    "approval drawing submission Bangladesh",
    "complete building design Bangladesh",
    "3D design Bangladesh",
    "structural design Bangladesh",
    "BOQ estimation Bangladesh",
    "soil test survey Bangladesh",
    "electrical drawing service Bangladesh",
    "plumbing drawing service Bangladesh",
    "digital land survey Bangladesh",
    "ইলেকট্রিক্যাল ড্রইং",
    "প্লাম্বিং ড্রইং",
    "ডিজিটাল জমি জরিপ",
    "plan preparation submission support",
    "site supervision Bangladesh",
    "বাড়ির নকশা",
    "প্রবাসী বাড়ি নির্মাণ",
    "NRB building design Bangladesh",
    "expatriate house design Bangladesh",
  ],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
