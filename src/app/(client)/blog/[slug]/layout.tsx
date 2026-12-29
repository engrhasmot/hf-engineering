// Article metadata (canonical, Open Graph type "article", author,
// published/modified times, tags) is generated in page.tsx alongside
// the server-rendered article, sharing one cached database lookup.
// This layout intentionally adds no second metadata fetch.
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
