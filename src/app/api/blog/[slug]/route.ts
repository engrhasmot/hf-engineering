import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Blog from "@/models/blog.model";
import { DEFAULT_BLOG_POSTS } from "@/lib/default-blogs";

export async function GET(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = DEFAULT_BLOG_POSTS.find((b) => b.slug === slug);

  try {
    await dbConnect();
    const blog = await Blog.findOne({ slug, status: "published" }).lean();

    if (blog) {
      return NextResponse.json({ blog });
    }

    // Built-in guides keep their existing URLs when no DB post has
    // that slug (same rule as the article page).
    if (guide) {
      return NextResponse.json({ blog: guide });
    }

    return NextResponse.json({ error: "Blog not found" }, { status: 404 });
  } catch (error: any) {
    // A database failure still serves a built-in guide when one
    // exists; otherwise report 500 rather than a false 404.
    if (guide) {
      return NextResponse.json({ blog: guide });
    }
    return NextResponse.json({ error: "Failed to fetch blog" }, { status: 500 });
  }
}
