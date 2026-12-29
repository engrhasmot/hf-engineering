import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";

// Per-document verification pages are for the document holder, not for
// search indexes: noindex, with the document's own canonical instead of
// inheriting the /verify landing page canonical.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return generateSEOMeta({
    title: "Document Verification",
    description:
      "Verify an official drawing, quotation, bill or plan issued by HF Design & Engineering Solutions.",
    path: `/verify/${encodeURIComponent(id)}`,
    noIndex: true,
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
