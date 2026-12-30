import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();

    if (!name || !email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please provide a valid name and email address." },
        { status: 400 }
      );
    }

    // Integration hook: connect Mailchimp / Resend / Supabase table in production
    return NextResponse.json({
      ok: true,
      message: `Thank you, ${name}! You're subscribed to Himalaya Trekking Team updates at ${email}.`,
    });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
