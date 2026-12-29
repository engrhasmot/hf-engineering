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
    title: landing.bn.title,
    description: landing.bn.description,
    path: `/bn/${landing.slug}`,
  });
  return {
    ...meta,
    keywords: landing.bn.keywords,
    alternates: {
      canonical: `${siteUrl}/bn/${landing.slug}`,
      languages: {
        en: `${siteUrl}/services/${landing.slug}`,
        bn: `${siteUrl}/bn/${landing.slug}`,
        "x-default": `${siteUrl}/services/${landing.slug}`,
      },
    },
    openGraph: { ...meta.openGraph, locale: "bn_BD" },
  };
}

export default async function BanglaLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const landing = getSeoLanding(slug);
  if (!landing) notFound();
  return <SeoLandingView landing={landing} locale="bn" />;
}
