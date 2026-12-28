import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Project from "@/models/project.model";
import PlanStatus from "@/models/plan-status.model";
import ClientUser from "@/models/client-user.model";
import CEPProject from "@/models/cost-estimator-pro/cep-project.model";
import { SITE_STATS } from "@/lib/constants";

export const dynamic = "force-dynamic";

/**
 * Public stats are exact database counts:
 * - clients: everyone in the client list
 * - projects: portfolio project records + cost-estimator project records
 * - projectsCompleted: published/completed project records
 * - legalApprovals: plan files whose current status is approved
 *
 * No fixed marketing claim is mixed in and no count is inflated with
 * estimates, plan files or a max(DB, claim) floor.
 */
export async function GET() {
  try {
    await dbConnect();

    const [
      clients,
      portfolioProjects,
      estimatorProjects,
      publishedProjects,
      completedEstimatorProjects,
      legalApprovals,
    ] = await Promise.all([
      ClientUser.countDocuments(),
      Project.countDocuments(),
      CEPProject.countDocuments(),
      Project.countDocuments({ status: { $in: ["published", "completed"] } }),
      CEPProject.countDocuments({ status: "completed" }),
      PlanStatus.countDocuments({ currentStatus: "approved" }),
    ]);

    const projects = portfolioProjects + estimatorProjects;
    const projectsCompleted = publishedProjects + completedEstimatorProjects;

    return NextResponse.json({
      success: true,
      stats: {
        clients,
        // Compatibility alias for older callers; still the exact client count.
        happyClients: clients,
        projects,
        projectsPlanned: projects,
        projectsCompleted,
        legalApprovals,
        yearsExperience: SITE_STATS.yearsExperience,
        source: "live",
        breakdown: {
          clients,
          portfolioProjects,
          estimatorProjects,
          publishedProjects,
          completedEstimatorProjects,
          legalApprovals,
        },
      },
    });
  } catch (error) {
    console.error("Stats API error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch stats",
        // Honest empty state: callers show a placeholder, never a fake total.
        stats: null,
      },
      { status: 500 }
    );
  }
}
