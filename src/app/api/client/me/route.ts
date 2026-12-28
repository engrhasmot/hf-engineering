import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import dbConnect from "@/lib/db";
import ClientUser from "@/models/client-user.model";
import PlanStatus from "@/models/plan-status.model";
import Payment from "@/models/payment.model";
import Inspection from "@/models/inspection.model";
import Agreement from "@/models/agreement.model";
import { verifyClientToken } from "@/lib/auth";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("client_token")?.value;

    if (!token) {
      return NextResponse.json({ authenticated: false }, { status: 200 });
    }

    const payload: any = await verifyClientToken(token);
    if (!payload || !payload.clientId) {
      return NextResponse.json({ authenticated: false }, { status: 200 });
    }

    await dbConnect();

    const client = await ClientUser.findById(payload.clientId).lean();
    if (!client || !client.isActive) {
      return NextResponse.json({ authenticated: false }, { status: 200 });
    }

    const fileIds = (client.linkedFiles || []).map((f: string) => f.toUpperCase());
    // Only admin-linked files. Phone auto-matching let an unverified
    // registrant see the real client's records.
    const files = fileIds.length
      ? await PlanStatus.find({ fileId: { $in: fileIds } }).sort({ createdAt: -1 }).limit(50).lean()
      : [];

    const payments = fileIds.length
      ? await Payment.find({ planFileRef: { $in: fileIds } }).sort({ createdAt: -1 }).limit(100).lean()
      : [];

    const projectTitles = files.map((f: any) => f.projectTitle).filter(Boolean);
    const inspections = projectTitles.length
      ? await Inspection.find({ projectTitle: { $in: projectTitles } }).sort({ inspectionDate: -1 }).limit(100).lean()
      : [];

    const agreements = projectTitles.length
      ? await Agreement.find({ projectTitle: { $in: projectTitles } }).sort({ createdAt: -1 }).limit(100).lean()
      : [];

    // Aggregate financial stats
    let totalContract = 0;
    let totalPaid = 0;
    let totalDue = 0;

    payments.forEach((p: any) => {
      totalContract += Number(p.totalAmount || 0);
      totalPaid += Number(p.paidAmount || 0);
      totalDue += Number(p.dueAmount || 0);
    });

    // Merge each project with its matching payments, inspections, and agreements
    const projectsWithDetails = files.map((file) => {
      const filePayments = payments.filter(
        (p) => p.planFileRef === file.fileId || p.phone === file.phone
      );
      const fileInspections = inspections.filter(
        (i) => i.projectTitle === file.projectTitle || i.clientPhone === file.phone
      );
      const fileAgreements = agreements.filter(
        (a) => a.projectTitle === file.projectTitle || a.clientPhone === file.phone
      );

      return {
        ...file,
        payments: filePayments,
        inspections: fileInspections,
        agreements: fileAgreements,
      };
    });

    // If client has payment records without a PlanStatus file, formulate pseudo project cards
    if (files.length === 0 && payments.length > 0) {
      payments.forEach((p) => {
        projectsWithDetails.push({
          fileId: p.planFileRef || "HF-PENDING",
          projectTitle: p.projectTitle,
          clientName: p.clientName,
          location: "ঢাকা, বাংলাদেশ",
          currentStatus: "in-progress",
          progressPercentage: p.paidAmount >= p.totalAmount ? 100 : Math.round((p.paidAmount / (p.totalAmount || 1)) * 100),
          milestones: [
            { title: "Project Inception & Consultation", status: "completed" },
            { title: "Architectural & Structural Drafting", status: "in-progress" },
            { title: "Final Delivery & Client Review", status: "pending" },
          ],
          documents: [],
          payments: [p],
          inspections: inspections.filter((i) => i.projectTitle === p.projectTitle),
          agreements: agreements.filter((a) => a.projectTitle === p.projectTitle),
        } as any);
      });
    }

    return NextResponse.json({
      authenticated: true,
      user: {
        id: client._id,
        name: client.name,
        phone: client.phone,
        email: client.email,
        address: client.address,
        linkedFiles: client.linkedFiles,
        createdAt: client.createdAt,
      },
      stats: {
        activeProjects: projectsWithDetails.length,
        totalContract,
        totalPaid,
        totalDue,
        inspectionCount: inspections.length,
      },
      projects: projectsWithDetails,
      payments,
      inspections,
      agreements,
    });
  } catch (error: any) {
    console.error("Client Me Error:", error);
    return NextResponse.json({ authenticated: false, error: "Failed to load account" }, { status: 500 });
  }
}
