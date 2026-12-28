import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import PlanStatus from "@/models/plan-status.model";
import Payment from "@/models/payment.model";
import Inspection from "@/models/inspection.model";
import Agreement from "@/models/agreement.model";
import ClientUser from "@/models/client-user.model";
import { verifyToken, verifyClientToken, getTokenFromRequest, getClientTokenFromRequest } from "@/lib/auth";
import { normalizePhone, phoneVariants } from "@/lib/rate-limit";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = (searchParams.get("query") || "").trim();
    if (!query || query.length > 100) {
      return NextResponse.json({ error: "Please provide a phone number or File ID" }, { status: 400 });
    }
    await dbConnect();

    const adminToken = getTokenFromRequest(req);
    const admin = adminToken ? await verifyToken(adminToken) : null;
    let client: any = null;
    if (!admin) {
      const ct = getClientTokenFromRequest(req);
      const payload: any = ct ? await verifyClientToken(ct) : null;
      if (!payload?.clientId) return NextResponse.json({ error: "Login required" }, { status: 401 });
      client = await ClientUser.findById(payload.clientId).lean();
      if (!client || !client.isActive) return NextResponse.json({ error: "Login required" }, { status: 401 });
    }

    const isFileId = /^(HF|TH)-/i.test(query);
    const cleanPhone = normalizePhone(query);
    // Ownership: a client may only query own phone or an admin-linked file.
    if (client) {
      const linked = (client.linkedFiles || []).map((f: string) => f.toUpperCase());
      const ownPhone = cleanPhone === normalizePhone(client.phone);
      if (!ownPhone && !linked.includes(query.toUpperCase())) {
        return NextResponse.json({ error: "No record found" }, { status: 404 });
      }
    }

    const fileQuery = isFileId
      ? { fileId: query.toUpperCase() }
      : { $or: [{ phone: { $in: phoneVariants(query) } }, { fileId: query.toUpperCase() }] };
    const files = await PlanStatus.find(fileQuery).sort({ createdAt: -1 }).limit(20).lean();

    if (!files.length) {
      const payments = await Payment.find({
        $or: [{ phone: { $in: phoneVariants(query) } }, { planFileRef: query.toUpperCase() }],
      }).sort({ createdAt: -1 }).limit(20).lean();
      if (payments.length) {
        return NextResponse.json({ success: true, projects: payments.map((p: any) => ({
          fileId: p.planFileRef || "N/A", projectTitle: p.projectTitle, clientName: p.clientName,
          location: "Dhaka, Bangladesh", currentStatus: "in-progress",
          progressPercentage: p.paidAmount >= p.totalAmount ? 100 : Math.round((p.paidAmount / (p.totalAmount || 1)) * 100),
          milestones: [
            { title: "Project Inception & Consultation", status: "completed" },
            { title: "Design Drafting & Modeling", status: "in-progress" },
            { title: "Client Review & Finalization", status: "pending" },
          ],
          documents: [], payments: [p],
        })) });
      }
      return NextResponse.json({ error: "No project or plan record found matching your query." }, { status: 404 });
    }

    const projectsWithData = await Promise.all(files.map(async (file: any) => {
      const [filePayments, fileInspections, fileAgreements] = await Promise.all([
        Payment.find({ $or: [{ planFileRef: file.fileId }, { phone: { $in: phoneVariants(file.phone) } }] }).sort({ createdAt: -1 }).limit(50).lean(),
        Inspection.find({ clientPhone: { $in: phoneVariants(file.phone) } }).sort({ inspectionDate: -1 }).limit(50).lean(),
        Agreement.find({ clientPhone: { $in: phoneVariants(file.phone) } }).sort({ createdAt: -1 }).limit(50).lean(),
      ]);
      return { ...file, payments: filePayments, inspections: fileInspections, agreements: fileAgreements };
    }));
    return NextResponse.json({ success: true, projects: projectsWithData });
  } catch (error) {
    console.error("Client Portal Error:", error);
    return NextResponse.json({ error: "Failed to load client portal" }, { status: 500 });
  }
}
