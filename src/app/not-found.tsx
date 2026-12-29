import type { Metadata } from "next";
import StatusPage from "@/components/shared/StatusPage";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: "noindex, follow",
};

export default function NotFound() {
  return <StatusPage kind="not-found" />;
}
