import type { Metadata } from "next";

// Server wrapper for the admin area (the admin layout itself is a client
// component and cannot export metadata). No UI change — this only keeps
// every /admin page out of search indexes.
export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function AdminGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
