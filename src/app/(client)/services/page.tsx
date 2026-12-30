import { ServicesHero, ServicesList, ServicesFAQ } from "./ServicesContent";
import type { Metadata } from "next";
import InternalLinkSection from "@/components/seo/InternalLinks";
import { SERVICES_INDEX_LINKS } from "@/lib/internal-links";

export const metadata: Metadata = {
  title: "Services",
  description:
    "House plan design, complete building design, 3D design, structural design, BOQ estimation, soil test, electrical drawing, plumbing drawing, digital land survey, plan submission support and site supervision across Bangladesh, including NRB clients. Fee: Contractual.",
  openGraph: {
    title: "Services | HF Design & Engineering Solutions",
    description:
      "Digital land survey, architectural, structural, 3D, electrical, plumbing and working drawing, bar bending schedule, estimate / BOQ and approval drawing & submission and soil test support in Bangladesh. Fee: Contractual.",
  },
};

export default function ServicesPage() {
  return (
    <div className="w-full">
      <ServicesHero />
      <ServicesList />

      <ServicesFAQ />
      <InternalLinkSection title="Service pages, calculators & guides" titleBn="সেবা পেজ, ক্যালকুলেটর ও গাইড" links={SERVICES_INDEX_LINKS} />
    </div>
  );
}
