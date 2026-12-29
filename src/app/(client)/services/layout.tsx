import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Server-rendered metadata for /services: unique canonical, keywords and
// social card for the services page (the page keeps its own title and
// description). Audience is all of Bangladesh plus NRB / প্রবাসী clients
// building from abroad.
export const metadata: Metadata = generateSEOMeta({
  title: "Building Design & Engineering Services in Bangladesh",
  description:
    "House plan design, complete building design, 3D design, structural design, BOQ estimation, soil test & survey, plan preparation & submission support and site supervision across Bangladesh, including প্রবাসী (NRB) clients building from abroad.",
  path: "/services",
  keywords: [
    "building design services Bangladesh",
    "house plan design Bangladesh",
    "complete building design Bangladesh",
    "3D design Bangladesh",
    "structural design Bangladesh",
    "BOQ estimation Bangladesh",
    "soil test survey Bangladesh",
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
