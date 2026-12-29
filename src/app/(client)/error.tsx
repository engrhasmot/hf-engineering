"use client";

import StatusPage from "@/components/shared/StatusPage";

export default function ClientError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  // Error details stay out of the UI — visitors get a plain message only.
  return <StatusPage kind="error" onRetry={reset} variant="embedded" />;
}
