"use client";

import { useEffect, useState } from "react";

export interface SiteStats {
  clients: number;
  happyClients: number;
  projects: number;
  projectsPlanned: number;
  projectsCompleted: number;
  legalApprovals: number;
  yearsExperience: number;
}

/**
 * Public stats come only from the real client list and project records.
 * `null` means loading or unavailable; callers must show an honest
 * placeholder instead of inventing a marketing total.
 */
export function useSiteStats(): SiteStats | null {
  const [stats, setStats] = useState<SiteStats | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/stats")
      .then(async (res) => {
        const json = await res.json().catch(() => null);
        if (!res.ok || !json?.success || !json.stats) return;
        const s = json.stats;
        const numeric = [
          s.clients,
          s.happyClients,
          s.projects,
          s.projectsPlanned,
          s.projectsCompleted,
          s.legalApprovals,
          s.yearsExperience,
        ];
        if (active && numeric.every((n) => Number.isFinite(n) && n >= 0)) {
          setStats(s as SiteStats);
        }
      })
      .catch(() => {
        // Keep null: the UI shows "—" rather than a fake fallback number.
      });
    return () => {
      active = false;
    };
  }, []);

  return stats;
}

export function formatStat(value: number | null | undefined): string {
  return typeof value === "number" && Number.isFinite(value) ? String(value) : "—";
}
