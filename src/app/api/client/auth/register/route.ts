import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import dbConnect from "@/lib/db";
import ClientUser from "@/models/client-user.model";
import { signClientToken } from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(req: Request) {
  const limited = rateLimit(req, "client-register", 5, 60 * 60 * 1000);
  if (limited) return limited;
  try {
    const body = await req.json();
    const { name, phone, password, email, address } = body;

    if (!name?.trim()) {
      return NextResponse.json({ error: "আপনার পুরো নাম লিখুন" }, { status: 400 });
    }

    if (!phone?.trim()) {
      return NextResponse.json({ error: "সঠিক মোবাইল নম্বর লিখুন" }, { status: 400 });
    }

    if (!password || password.length < 6) {
      return NextResponse.json({ error: "পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে" }, { status: 400 });
    }

    // Standardize phone number (Bangladeshi 01XXXXXXXXX)
    const cleanPhone = phone.replace(/[+\s-]/g, "").replace(/^880/, "0");
    if (!/^01\d{9}$/.test(cleanPhone)) {
      return NextResponse.json({ error: "সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)" }, { status: 400 });
    }

    await dbConnect();

    // Check if account already exists
    const existing = await ClientUser.findOne({ phone: cleanPhone });
    if (existing) {
      return NextResponse.json(
        { error: "এই মোবাইল নম্বর দিয়ে ইতোমধ্যে একটি অ্যাকাউন্ট খোলা আছে। অনুগ্রহ করে লগইন করুন।" },
        { status: 409 }
      );
    }

    // No auto-linking: phone ownership is not proven without OTP.
    // Admin verifies and links files manually (linkedFiles).
    const matchedFiles = new Set<string>();

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newClient = await ClientUser.create({
      name: name.trim(),
      phone: cleanPhone,
      email: email?.trim()?.toLowerCase() || "",
      password: hashedPassword,
      address: address?.trim() || "",
      linkedFiles: Array.from(matchedFiles),
      isActive: true,
      isVerified: false,
      lastLogin: new Date(),
    });

    const token = await signClientToken({
      clientId: newClient._id.toString(),
      phone: newClient.phone,
      name: newClient.name,
    });

    const cookieStore = await cookies();
    cookieStore.set("client_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30, // 30 days
    });

    return NextResponse.json({
      success: true,
      message: "রেজিস্ট্রেশন সফল হয়েছে! আপনার প্রজেক্ট ফাইল যুক্ত করতে অফিস থেকে যাচাই করা হবে।",
      user: {
        id: newClient._id,
        name: newClient.name,
        phone: newClient.phone,
        email: newClient.email,
        address: newClient.address,
        linkedFiles: newClient.linkedFiles,
      },
    });
  } catch (error: any) {
    console.error("Client Register Error:", error);
    return NextResponse.json({ error: "রেজিস্ট্রেশনে সমস্যা হয়েছে" }, { status: 500 });
  }
}
