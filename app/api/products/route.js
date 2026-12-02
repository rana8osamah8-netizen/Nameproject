import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function GET() {
  try {
    const { data, error } = await getSupabaseAdmin().from("skinsync_products")
      .select("id,name,category,description,skin_type,skin_concerns,price,image_url")
      .order("name");
    if (error) throw error;
    return NextResponse.json({ products: data || [] });
  } catch (error) {
    console.error("Products error:", error);
    return NextResponse.json({ error: "Could not load products." }, { status: 500 });
  }
}
