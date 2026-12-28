import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import PlanStatus from '@/models/plan-status.model';
import ClientUser from '@/models/client-user.model';
import { verifyToken, verifyClientToken, getTokenFromRequest, getClientTokenFromRequest } from '@/lib/auth';
import { normalizePhone, phoneVariants } from '@/lib/rate-limit';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const query = (searchParams.get('query') || '').trim();
    if (!query || query.length > 100) {
      return NextResponse.json({ error: 'Please provide a File ID or Phone Number' }, { status: 400 });
    }
    await dbConnect();
    const adminToken = getTokenFromRequest(req);
    const admin = adminToken ? await verifyToken(adminToken) : null;
    let client: any = null;
    if (!admin) {
      const ct = getClientTokenFromRequest(req);
      const payload: any = ct ? await verifyClientToken(ct) : null;
      if (!payload?.clientId) return NextResponse.json({ error: 'Login required to track your plan' }, { status: 401 });
      client = await ClientUser.findById(payload.clientId).lean();
      if (!client || !client.isActive) return NextResponse.json({ error: 'Login required to track your plan' }, { status: 401 });
    }
    const cleanQuery = query.replace(/[\s-]/g, '');
    const isPhone = /^(?:\+?880)?\d{10,11}$/.test(cleanQuery);
    if (client) {
      const linked = (client.linkedFiles || []).map((f: string) => f.toUpperCase());
      const own = isPhone ? normalizePhone(query) === normalizePhone(client.phone) : linked.includes(query.toUpperCase());
      if (!own) return NextResponse.json({ error: 'No records found' }, { status: 404 });
    }
    const plans = isPhone
      ? await PlanStatus.find({ phone: { $in: phoneVariants(query) } }).sort({ createdAt: -1 }).limit(20).lean()
      : await PlanStatus.find({ fileId: query.toUpperCase() }).limit(1).lean();
    if (!plans.length) return NextResponse.json({ error: 'No records found' }, { status: 404 });
    return NextResponse.json({ success: true, data: plans, multiple: plans.length > 1 });
  } catch (error) {
    console.error('Plan Tracking API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch tracking information' }, { status: 500 });
  }
}
