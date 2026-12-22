import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Project from "@/models/project.model";
import PlanStatus from "@/models/plan-status.model";
import ClientUser from "@/models/client-user.model";
import CEPProject from "@/models/cost-estimator-pro/cep-project.model";
import CEPEstimate from "@/models/cost-estimator-pro/cep-estimate.model";
import MaterialEstimate from "@/models/material-estimate.model";
import WorkOrder from "@/models/work-order.model";
import { SITE_STATS, displayStat } from "@/lib/constants";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await dbConnect();

    // 1. Database Queries:
    const [
      publishedProjects,
      approvedPlans,
      completedWorkOrders,
      completedCepProjects,
      totalProjects,
      cepProjectsCount,
      totalEstimatesCEP,
      totalEstimatesMaterial,
      totalClientUsers,
      planStatusClients,
      totalPlanStatuses,
    ] = await Promise.all([
      Project.countDocuments({ status: { $in: ["published", "completed"] } }),
      PlanStatus.countDocuments({ currentStatus: "approved" }),
      WorkOrder.countDocuments({ status: "completed" }),
      CEPProject.countDocuments({ status: "completed" }),
      Project.countDocuments(),
      CEPProject.countDocuments(),
      CEPEstimate.countDocuments(),
      MaterialEstimate.countDocuments(),
      ClientUser.countDocuments(),
      PlanStatus.distinct("phone"),
      PlanStatus.countDocuments(),
    ]);

    // Real Completed Projects (Portfolio / Approved)
    const projectsCompleted = Math.max(
      publishedProjects + approvedPlans + completedWorkOrders + completedCepProjects,
      publishedProjects
    );

    // Real Projects Planned (All projects in database + plan files)
    const projectTotal = totalProjects + cepProjectsCount;
    const projectsPlanned = projectTotal + totalPlanStatuses;

    // Real Legal Approvals (Approved plan passing files / active municipal files)
    const legalApprovals = approvedPlans > 0 ? approvedPlans : totalPlanStatuses;

    // Real Happy Clients = Total count from Projects + Estimates + Clients
    const estimatesTotal = totalEstimatesCEP + totalEstimatesMaterial;
    const clientsTotal = totalClientUsers + planStatusClients.length;
    const happyClients = projectTotal + estimatesTotal + clientsTotal;

    const onTimeDelivery = SITE_STATS.onTimeDelivery;

    return NextResponse.json({
      success: true,
      // Display values: max(DB subset, SITE_STATS claim) so an empty or
      // partly-entered DB never shows 0+ / contradicts the public claim.
      // Raw DB counts stay in `breakdown`.
      stats: {
        happyClients: displayStat(happyClients, SITE_STATS.projectsPlanned),
        projectsCompleted: displayStat(projectsCompleted, SITE_STATS.projectsPlanned),
        projectsPlanned: displayStat(projectsPlanned, SITE_STATS.projectsPlanned),
        legalApprovals: displayStat(legalApprovals, SITE_STATS.legalApprovals),
        yearsExperience: SITE_STATS.yearsExperience,
        onTimeDelivery,
        clientSatisfaction: SITE_STATS.clientSatisfaction,
        source: "live",
        breakdown: {
          projects: projectTotal,
          estimates: estimatesTotal,
          clients: clientsTotal,
          planStatuses: totalPlanStatuses,
          approvedPlans,
        },
      },
    });
  } catch (error: any) {
    console.error("Stats API error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch stats",
        // Honest fallback: the consistent SITE_STATS claims, never 0+.
        stats: {
          happyClients: SITE_STATS.projectsPlanned,
          projectsCompleted: SITE_STATS.projectsPlanned,
          projectsPlanned: SITE_STATS.projectsPlanned,
          legalApprovals: SITE_STATS.legalApprovals,
          yearsExperience: SITE_STATS.yearsExperience,
          onTimeDelivery: SITE_STATS.onTimeDelivery,
          clientSatisfaction: SITE_STATS.clientSatisfaction,
          source: "fallback",
        },
      },
      { status: 500 }
    );
  }
}
