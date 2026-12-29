import { ServicesHero, ServicesList, ServicesFAQ } from "./ServicesContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "2D plans, 3D design, BOQ estimation, plan submission support and on-site supervision — building design and engineering services in Savar & Dhaka.",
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
    </div>
  );
}
