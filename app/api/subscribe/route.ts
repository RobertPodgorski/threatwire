import { NextRequest, NextResponse } from "next/server";

// Simple in-memory store for demo (resets on server restart)
const subscribers: string[] = [];

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    if (subscribers.includes(email)) {
      return NextResponse.json({ message: "Already subscribed" }, { status: 200 });
    }

    subscribers.push(email);

    // In production, forward to Buttondown / ConvertKit / etc. here
    console.log(`[ThreatWire] New subscriber: ${email} (total: ${subscribers.length})`);

    return NextResponse.json({ message: "Subscribed successfully" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
