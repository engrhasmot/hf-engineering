import { NextResponse } from 'next/server';
import { rateLimit } from "@/lib/rate-limit";
import dbConnect from '@/lib/db';
import WorkOrder from '@/models/work-order.model';
import { sendEmail } from '@/lib/email';
import { z } from 'zod';
import { sendWhatsApp, newWorkOrderWhatsApp, clientWorkOrderConfirmWhatsApp } from '@/lib/whatsapp';

const workOrderSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  phone: z.string().regex(/^(?:\+?880)?\d{10,11}$/, 'Invalid Bangladeshi phone number'),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  projectTitle: z.string().min(3, 'Project title is required'),
  projectLocation: z.string().min(3, 'Project location is required'),
  requirements: z.string().min(10, 'Requirements must be at least 10 characters'),
  estimatedBudget: z.string().optional(),
});

export async function POST(req: Request) {
  const limited = rateLimit(req, "public-work-order", 5, 3600000);
  if (limited) return limited;
  try {
    const body = await req.json();
    const parsed = workOrderSchema.safeParse(body);
    
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors.map(e => e.message).join(', ') },
        { status: 400 }
      );
    }

    await dbConnect();

    const workOrder = await WorkOrder.create({
      ...parsed.data,
      status: 'pending',
    });

    const esc = (v: string) =>
      v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    sendEmail({
      to: process.env.ADMIN_EMAIL || '',
      subject: `New Work Order Request from ${parsed.data.name}`,
      html: `A new work order request has been submitted.<br><br>Name: ${esc(parsed.data.name)}<br>Phone: ${esc(parsed.data.phone)}<br>Project: ${esc(parsed.data.projectTitle)}<br>Location: ${esc(parsed.data.projectLocation)}<br>Requirements:<br>${esc(parsed.data.requirements)}`,
    }).catch(err => console.error('Email notification failed:', err));

    // Send admin notification
    sendWhatsApp(
      newWorkOrderWhatsApp({
        name: parsed.data.name,
        phone: parsed.data.phone,
        projectTitle: parsed.data.projectTitle,
        projectLocation: parsed.data.projectLocation,
        requirements: parsed.data.requirements,
        estimatedBudget: parsed.data.estimatedBudget,
      })
    ).catch(err => console.error('Admin WhatsApp notification failed:', err));

    // Send confirmation to client
    sendWhatsApp(
      clientWorkOrderConfirmWhatsApp({
        name: parsed.data.name,
        projectTitle: parsed.data.projectTitle,
      }),
      parsed.data.phone
    ).catch(err => console.error('Client WhatsApp confirmation failed:', err));

    return NextResponse.json(
      { success: true, data: { workOrderId: workOrder._id } },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Work Order API Error:', error);
    return NextResponse.json({ error: 'Failed to submit work order' }, { status: 500 });
  }
}
