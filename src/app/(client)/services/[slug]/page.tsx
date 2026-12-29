import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SeoLandingView from "@/components/seo/SeoLanding";
import { getSiteUrl } from "@/lib/constants";
import { generateSEOMeta } from "@/lib/seo";
import { getSeoLanding, seoLandingSlugs } from "@/lib/seo-landings";

export function generateStaticParams() {
  return seoLandingSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const landing = getSeoLanding(slug);
  if (!landing) return {};
  const siteUrl = getSiteUrl();
  const meta = generateSEOMeta({
    title: landing.en.title,
    description: landing.en.description,
    path: `/services/${landing.slug}`,
  });
  return {
    ...meta,
    keywords: landing.en.keywords,
    alternates: {
      canonical: `${siteUrl}/services/${landing.slug}`,
      languages: {
        en: `${siteUrl}/services/${landing.slug}`,
        bn: `${siteUrl}/bn/${landing.slug}`,
        "x-default": `${siteUrl}/services/${landing.slug}`,
      },
    },
    openGraph: { ...meta.openGraph, locale: "en_US" },
  };
}

export default async function ServiceLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const landing = getSeoLanding(slug);
  if (!landing) notFound();
  return <SeoLandingView landing={landing} locale="en" />;
}
