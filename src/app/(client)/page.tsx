import type { Metadata } from "next";
import dbConnect from "@/lib/db";
import { generateSEOMeta } from "@/lib/seo";
import Project from "@/models/project.model";
import HomeClient, { type LatestProject } from "./HomeClient";

/**
 * Home page (server component).
 *
 * Latest Projects are fetched here from the real published Project
 * records and passed to the client UI as initial data, so the first
 * HTML already contains the project titles/links for crawlers and
 * first paint. The client component still refreshes from
 * /api/projects after mount, so newly published work appears without
 * waiting for revalidation. Design and layout are unchanged.
 */

// Refresh the server-rendered copy at most every 5 minutes (ISR);
// the client-side refresh keeps the section live in between.
export const revalidate = 300;

export const metadata: Metadata = {
  ...generateSEOMeta({
    title:
      "Building Design in Bangladesh — House Plan, 3D, BOQ & NRB Home Design",
    description:
      "Building design, house plan, 3D elevation, structural drawing, BOQ and plan submission support across Bangladesh, including expatriate (NRB) clients building back home. Free consultation on WhatsApp 01778-506500. Fee: Contractual.",
    path: "/",
  }),
  keywords: [
    "building design Bangladesh",
    "house plan design Bangladesh",
    "complete building design Bangladesh",
    "3D house design Bangladesh",
    "structural design Bangladesh",
    "BOQ estimation Bangladesh",
    "NRB house design Bangladesh",
    "expatriate building design Bangladesh",
    "বাড়ির নকশা",
    "ডুপ্লেক্স বাড়ির ডিজাইন",
    "প্রবাসীদের বাড়ির ডিজাইন",
    "বাড়ি বানাতে কত টাকা লাগবে",
  ],
};

async function getLatestProjects(): Promise<LatestProject[]> {
  try {
    await dbConnect();
    const raw = await Project.find({ status: "published" })
      .sort({ createdAt: -1 })
      .limit(8)
      .select("title slug category location description status images tags")
      .lean();
    return (raw as unknown as Record<string, unknown>[]).map((project) => ({
      _id: String(project._id ?? project.slug ?? project.title ?? ""),
      title: String(project.title ?? ""),
      slug:
        typeof project.slug === "string" && project.slug
          ? project.slug
          : undefined,
      category:
        typeof project.category === "string" ? project.category : undefined,
      location:
        typeof project.location === "string" ? project.location : undefined,
      description:
        typeof project.description === "string"
          ? project.description
          : undefined,
      status: "published",
      images: Array.isArray(project.images)
        ? project.images
            .filter(
              (image): image is { url: string; alt?: unknown } =>
                Boolean(image) &&
                typeof image === "object" &&
                typeof (image as { url?: unknown }).url === "string"
            )
            .map((image) => ({
              url: image.url,
              alt: typeof image.alt === "string" ? image.alt : undefined,
            }))
        : [],
      tags: Array.isArray(project.tags)
        ? project.tags.filter(
            (tag): tag is string => typeof tag === "string" && Boolean(tag)
          )
        : [],
    }));
  } catch {
    // DB unavailable (e.g. build without database access): the client
    // fetch still loads Latest Projects exactly as before.
    return [];
  }
}

export default async function HomePage() {
  const initialProjects = await getLatestProjects();
  return <HomeClient initialProjects={initialProjects} />;
}
