import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";
import { SITE_STATS } from "@/lib/constants";

// Server-rendered metadata for /about: unique canonical, keywords and
// social card for the about page (the page keeps its own title and
// description). Audience is all of Bangladesh plus NRB / প্রবাসী clients
// building from abroad.
export const metadata: Metadata = generateSEOMeta({
  title: "About HF Design & Engineering Solutions",
  description:
    `HF Design & Engineering Solutions plans building design with ${SITE_STATS.yearsExperience}+ years of practical work experience — 2D/3D design, structural drawings, BOQ and plan submission support for clients across Bangladesh and প্রবাসী (NRB) clients building from abroad.`,
  path: "/about",
  keywords: [
    "HF Design & Engineering Solutions",
    "HF Engineering Bangladesh",
    "building design Bangladesh",
    "house plan design Bangladesh",
    "বাড়ির নকশা",
    "প্রবাসীদের বাড়ির নকশা",
    "NRB house construction Bangladesh",
    "expatriate building design Bangladesh",
  ],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
