import {
  AboutHero,
  AboutStory,
  AboutLeadership,
  AboutWhyChoose,
  AboutCTA,
  AboutCTAButtons,
} from "./AboutContent";
import type { Metadata } from "next";
import { SITE_STATS } from "@/lib/constants";
import InternalLinkSection from "@/components/seo/InternalLinks";
import { ABOUT_LINKS } from "@/lib/internal-links";

export const metadata: Metadata = {
  title: "About Us",
  description:
    `Learn about HF Design & Engineering Solutions. Building design planned with ${SITE_STATS.yearsExperience}+ years of practical work experience — 2D/3D design, structural drawings, BOQ and plan submission support.`,
  openGraph: {
    title: "About Us | HF Design & Engineering Solutions",
    description:
      "Building design and engineering support in Bangladesh: 2D/3D design, structural drawings, BOQ estimation and plan submission support.",
  },
};

export default function AboutPage() {
  return (
    <div className="w-full">
      <AboutHero />
      <AboutStory />
      <AboutLeadership />
      <AboutWhyChoose />
      <AboutCTA>
        <AboutCTAButtons />
      </AboutCTA>
      <InternalLinkSection title="Explore HF services & projects" titleBn="HF-এর সেবা ও প্রজেক্ট দেখুন" links={ABOUT_LINKS} />
    </div>
  );
}
