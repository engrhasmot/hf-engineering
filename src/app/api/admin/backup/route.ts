import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { verifyToken, getTokenFromRequest } from "@/lib/auth";
import { hasPermission } from "@/lib/permissions";

const EXPORT_COLLECTIONS = [
  "users",
  "projects",
  "blogs",
  "teammembers",
  "testimonials",
  "faqs",
  "inquiries",
  "appointments",
  "planstatuses",
  "pageviews",
  "medias",
  "activitylogs",
  "payments",
  "workorders",
];

const SENSITIVE_KEYS = new Set(["password","passwordhash","token","secret","apikey","api_key","data","bytes","ip","ipaddress","storagepathordata"]);
function scrubSensitive(value: any): any {
  if (Array.isArray(value)) return value.map(scrubSensitive);
  if (value && typeof value === "object") {
    if (value instanceof Date) return value.toISOString();
    if (Buffer.isBuffer(value)) return undefined;
    const out: Record<string, any> = {};
    for (const [k, v] of Object.entries(value)) {
      if (SENSITIVE_KEYS.has(k.toLowerCase())) continue;
      out[k] = k === "_id" ? String(v) : scrubSensitive(v);
    }
    return out;
  }
  return value;
}

export async function POST(req: NextRequest) {
  const token = getTokenFromRequest(req);
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const payload = await verifyToken(token);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!hasPermission((payload as any).role, "canBackup")) {
    return NextResponse.json({ error: "Forbidden: insufficient permissions" }, { status: 403 });
  }

  try {
    await dbConnect();
    const mongoose = (await import("mongoose")).default;
    const db = mongoose.connection.db;
    if (!db) throw new Error("Database not connected");

    const collections = await db.listCollections().toArray();
    const collectionNames = collections.map((c) => c.name);

    const backupData: Record<string, unknown[]> = {};

    for (const name of EXPORT_COLLECTIONS) {
      if (collectionNames.includes(name)) {
        const docs = await db.collection(name).find({}).toArray();
        backupData[name] = docs.map((doc) => scrubSensitive(doc));
      } else {
        backupData[name] = [];
      }
    }

    backupData._exportedAt = new Date().toISOString() as any;
    backupData._exportedBy = (payload as any).email as any;

    const jsonStr = JSON.stringify(backupData, null, 2);
    const fileName = `hf_backup_${new Date().toISOString().split("T")[0]}.json`;

    return new NextResponse(jsonStr, {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Content-Disposition": `attachment; filename="${fileName}"`,
        "Cache-Control": "no-cache",
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: "Backup failed" }, { status: 500 });
  }
}
