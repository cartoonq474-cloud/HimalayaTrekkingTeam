import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const fullName = String(body?.fullName ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const tripTitle = String(body?.tripTitle ?? "your Himalayan trip").trim();

    if (!fullName || !email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please enter your full name and a valid email address." },
        { status: 400 }
      );
    }

    // Integration hook: forward to CRM / WeTravel / Resend SMTP / Supabase inquiries table
    return NextResponse.json({
      ok: true,
      referenceId: `HTT-${Date.now().toString().slice(-6)}`,
      message: `Thank you, ${fullName}. Our Kathmandu travel specialists have received your inquiry for ${tripTitle} and will respond to ${email} shortly.`,
    });
  } catch {
    return NextResponse.json({ error: "Invalid inquiry submission." }, { status: 400 });
  }
}
