import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

export const runtime = "nodejs";

export async function GET() {
  try {
    const { count, error } = await getSupabaseAdmin()
      .from("skinsync_products")
      .select("id", { count: "exact", head: true });
    if (error) throw error;
    return NextResponse.json({ ok: true, database: "connected", products: count ?? 0 });
  } catch (error) {
    console.error("Database health check failed:", error);
    return NextResponse.json({ ok: false, database: "unavailable" }, { status: 503 });
  }
}
