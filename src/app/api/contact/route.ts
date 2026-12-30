import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const message = String(body?.message ?? "").trim();

    if (!name || !email || !email.includes("@") || !message) {
      return NextResponse.json(
        { error: "Please provide your name, valid email, and message." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: `Namaste ${name}, thank you for contacting Himalaya Trekking Team. A Kathmandu specialist will reply to ${email} soon.`,
    });
  } catch {
    return NextResponse.json({ error: "Invalid contact payload." }, { status: 400 });
  }
}
