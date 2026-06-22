import { fetchAllNews } from "@/lib/fetchers";
import { NextResponse } from "next/server";

// Force dynamic: external fetches happen at request time (no build-time hangs)
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    const articles = await fetchAllNews();
    return NextResponse.json({
      articles,
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("[/api/news] Error:", error);
    return NextResponse.json(
      { articles: [], updatedAt: new Date().toISOString(), error: "Failed to load news" },
      { status: 500 }
    );
  }
}
