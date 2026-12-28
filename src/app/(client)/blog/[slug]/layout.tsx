import type { Metadata } from "next";
import { generateSEOMeta } from "@/lib/seo";
import { DEFAULT_BLOG_POSTS } from "@/lib/default-blogs";
import dbConnect from "@/lib/db";
import Blog from "@/models/blog.model";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  let title = "Engineering Blog";
  let description = "Construction guides from HF Design & Engineering Solutions.";
  let ogImage: string | undefined;
  try {
    await dbConnect();
    const blog: any = await Blog.findOne({ slug, status: "published" }).select("title excerpt coverImage").lean();
    if (blog) {
      title = blog.title || title;
      description = (blog.excerpt || description).slice(0, 160);
      ogImage = blog.coverImage?.url;
    }
  } catch { /* fall through to defaults */ }
  if (title === "Engineering Blog") {
    const def = DEFAULT_BLOG_POSTS.find((b) => b.slug === slug);
    if (def) {
      title = def.title;
      description = (def.excerpt || description).slice(0, 160);
      ogImage = (def as any).coverImage?.url;
    }
  }
  return generateSEOMeta({ title, description, path: `/blog/${slug}`, ogImage });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
