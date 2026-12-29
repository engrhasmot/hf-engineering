"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { TriangleAlert, RefreshCw, LayoutDashboard } from "lucide-react";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Admin Portal Error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-10">
      <div className="w-full max-w-md overflow-hidden rounded-3xl bg-[linear-gradient(150deg,#081E36,#0B2A4A_58%,#123A63)] text-center text-white shadow-[0_24px_60px_-24px_rgba(8,30,54,0.55)]">
        <div className="h-1 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500" />
        <div className="px-6 py-8">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-amber-500/15 text-amber-400">
            <TriangleAlert className="h-7 w-7" />
          </span>
          <h2 className="mt-4 font-heading text-2xl font-extrabold">Dashboard Error</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[#C7D5E6]">
            This page could not load. Please try again, or return to the dashboard.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Button
              onClick={reset}
              className="min-h-11 gap-2 rounded-xl bg-gradient-to-b from-amber-400 to-amber-500 px-5 font-extrabold text-[#241a00] hover:brightness-105"
            >
              <RefreshCw className="h-4 w-4" /> Try Again
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                window.location.href = "/admin/dashboard";
              }}
              className="min-h-11 gap-2 rounded-xl border-white/25 bg-white/10 px-5 font-extrabold text-white hover:bg-white/20 hover:text-white"
            >
              <LayoutDashboard className="h-4 w-4 text-amber-400" /> Go to Dashboard
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
