import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Server-rendered per-page metadata (the page itself is a client component).
export const metadata: Metadata = generateSEOMeta({
  title: "Construction Cost Estimator & BOQ Calculator",
  description: "Estimate rod, cement, sand, brick quantities and construction cost following BNBC 2020 and local building code standards.",
  path: "/cost-estimator",
  keywords: [
    "construction cost estimator Bangladesh",
    "building construction cost Bangladesh",
    "house construction cost calculator",
    "BOQ calculator Bangladesh",
    "বাড়ি নির্মাণ খরচ",
    "প্রবাসী বাড়ি নির্মাণ খরচ",
    "NRB house construction cost Bangladesh",
  ],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
