import { ServicesHero, ServicesList, ServicesFAQ } from "./ServicesContent";
import type { Metadata } from "next";
import InternalLinkSection from "@/components/seo/InternalLinks";
import { SERVICES_INDEX_LINKS } from "@/lib/internal-links";

export const metadata: Metadata = {
  title: "Services",
  description:
    "House plan design, complete building design, 3D design, structural design, BOQ estimation, soil test, plan submission support and site supervision across Bangladesh, including NRB clients. Fee: Contractual.",
  openGraph: {
    title: "Services | HF Design & Engineering Solutions",
    description:
      "Building design, 3D elevation, structural drawing, BOQ and plan submission support in Bangladesh.",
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
