import { fetchKEV } from "@/lib/fetchers";
import { NextResponse } from "next/server";

// Force dynamic for live data
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    const exploits = await fetchKEV();
    return NextResponse.json({
      exploits,
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("[/api/kev] Error:", error);
    return NextResponse.json(
      { exploits: [], updatedAt: new Date().toISOString(), error: "Failed to load KEV data" },
      { status: 500 }
    );
  }
}
