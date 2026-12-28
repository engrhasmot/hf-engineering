import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import ProjectCategory from "@/models/project-category.model";
import Project from "@/models/project.model";
import { ensureDefaultProjectCategories } from "@/lib/project-categories";


export async function GET() {
  try {
    await dbConnect();

    await ensureDefaultProjectCategories();

    const categories = await ProjectCategory.find().sort({ order: 1, createdAt: 1 }).lean();

    // Attach active project count for published projects
    const categoriesWithCount = await Promise.all(
      categories.map(async (cat) => {
        const publishedCount = await Project.countDocuments({
          category: cat.slug,
          status: "published",
        });
        return {
          ...cat,
          projectCount: publishedCount,
        };
      })
    );

    return NextResponse.json({ success: true, data: categoriesWithCount });
  } catch (error: any) {
    console.error("Public project categories GET error:", error);
    return NextResponse.json({ error: "Failed to fetch categories" }, { status: 500 });
  }
}
