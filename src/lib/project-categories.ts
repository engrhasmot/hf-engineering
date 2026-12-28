import ProjectCategory from "@/models/project-category.model";

export const DEFAULT_PROJECT_CATEGORIES = [
  { name: "2D Plans", slug: "2d-plan", description: "2D আর্কিটেকচারাল ও স্ট্রাকচারাল ফ্লোর প্ল্যান", order: 1, isDefault: true },
  { name: "3D Exterior", slug: "3d-exterior", description: "বিল্ডিং ৩ডি এক্সটেরিয়র ডিজাইন ও এলিভেশন", order: 2, isDefault: true },
  { name: "3D Interior", slug: "3d-interior", description: "আধুনিক ৩ডি ইন্টেরিয়র ও রুম ডিজাইন", order: 3, isDefault: true },
  { name: "Construction Sites", slug: "construction", description: "সাইট নির্মাণ ও সুপারভিশন প্রজেক্ট", order: 4, isDefault: true },
  {
    name: "Complete Building Design",
    slug: "complete-building-design",
    description: "সম্পূর্ণ বিল্ডিং ডিজাইন — 2D প্ল্যান, 3D ডিজাইন ও স্ট্রাকচারাল ডিজাইন একসাথে",
    order: 5,
    isDefault: true,
  },
] as const;

/**
 * Insert any missing default categories without touching existing rows,
 * so categories added in code also appear in an already-seeded database.
 */
export async function ensureDefaultProjectCategories() {
  await Promise.all(
    DEFAULT_PROJECT_CATEGORIES.map((item) =>
      ProjectCategory.updateOne(
        { slug: item.slug },
        { $setOnInsert: item },
        { upsert: true }
      )
    )
  );
}
