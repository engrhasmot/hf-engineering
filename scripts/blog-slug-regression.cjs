/**
 * Regression: admin title-only edit must never regenerate a blog slug.
 * Simulates the exact admin payloads (slug omitted, blank, unchanged,
 * explicitly changed) against the server slug resolver, and asserts the
 * edit form + both API routes keep the preserve wiring.
 * Run: node scripts/blog-slug-regression.cjs
 */
const assert = require("node:assert");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const root = path.join(__dirname, "..");
// Compile inside the repo so node_modules resolution works from /tmp-free path.
const out = fs.mkdtempSync(path.join(root, ".blog-slug-test-"));
process.on("exit", () => fs.rmSync(out, { recursive: true, force: true }));
execFileSync(
  path.join(root, "node_modules", ".bin", "tsc"),
  [
    "src/lib/blog-slug.ts",
    "--outDir", out,
    "--module", "commonjs",
    "--target", "es2020",
    "--moduleResolution", "node",
    "--esModuleInterop",
    "--skipLibCheck",
  ],
  { cwd: root, stdio: "inherit" }
);
const {
  normalizeBlogSlug,
  isValidBlogSlug,
  resolveUpdateBlogSlug,
  resolveCreateBlogSlug,
} = require(path.join(out, "blog-slug.js"));

const existing = "bari-banate-koto-taka-lagbe";
const cleanTitle = "বাড়ি বানাতে কত টাকা লাগবে — হিসাবের নিয়ম";

// Admin payloads on a title-only edit:
const payloads = [
  { title: cleanTitle }, // slug omitted (old form)
  { title: cleanTitle, slug: "" }, // slug blank (new form, cleared)
  { title: cleanTitle, slug: "   " },
  { title: cleanTitle, slug: existing }, // unchanged slug field
  { title: cleanTitle, slug: existing.toUpperCase() },
];
for (const body of payloads) {
  assert.strictEqual(
    resolveUpdateBlogSlug(existing, normalizeBlogSlug(body.slug)),
    existing,
    `slug must be preserved for payload ${JSON.stringify(body)}`
  );
}

// Explicit slug change is honoured and validated.
assert.strictEqual(
  resolveUpdateBlogSlug(existing, normalizeBlogSlug("new-slug")),
  "new-slug"
);
assert.strictEqual(isValidBlogSlug("new-slug"), true);
assert.strictEqual(isValidBlogSlug("Bad Slug!"), false);
assert.strictEqual(isValidBlogSlug("-leading"), false);

// Create: explicit slug wins over Bangla title; blank falls back.
assert.strictEqual(resolveCreateBlogSlug(cleanTitle, existing), existing);
assert.ok(resolveCreateBlogSlug(cleanTitle, "").startsWith("post-"));

// Wiring: edit form shows + always sends slug; both API routes preserve.
const form = fs.readFileSync(
  path.join(root, "src/app/(admin)/admin/blog/[id]/page.tsx"), "utf8");
assert.ok(form.includes('id="slug"'), "edit form must show slug field");
assert.ok(form.includes("slug: blog.slug"), "edit form must load current slug");
assert.ok(
  form.includes("slug: form.slug.trim().toLowerCase()"),
  "edit form must always send slug"
);
for (const route of [
  "src/app/api/admin/blog/[id]/route.ts",
  "src/app/api/admin/blog/route.ts",
]) {
  const src = fs.readFileSync(path.join(root, route), "utf8");
  assert.ok(src.includes("resolveUpdateBlogSlug(existing.slug"),
    `${route} must preserve existing slug`);
  assert.ok(!src.includes("slugify("),
    `${route} must never slugify on update`);
}
const config = fs.readFileSync(path.join(root, "next.config.ts"), "utf8");
assert.ok(config.includes('source: "/admin/:path*"') && config.includes("no-store"),
  "admin pages must be no-store so a stale bundle cannot edit");

console.log("blog-slug regression: all assertions passed");
