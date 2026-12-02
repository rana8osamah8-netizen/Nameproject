import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getSupabaseAdmin } from "@/lib/supabase";

const skinTypes = ["oily", "dry", "combination", "sensitive", "normal"];

export async function POST(request) {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: "Please sign in to save your skin quiz." }, { status: 401 });
  try {
    const body = await request.json();
    const skin_type = String(body.skin_type || "").toLowerCase();
    if (!skinTypes.includes(skin_type)) return NextResponse.json({ error: "Choose a valid skin type." }, { status: 400 });
    const db = getSupabaseAdmin();
    const { data, error } = await db.from("skinsync_quiz_results").insert({
      user_id: user.id, skin_type, skin_concerns: String(body.skin_concerns || ""),
      sensitivity: String(body.sensitivity || ""), age: Number.isInteger(body.age) ? body.age : null,
      habits: String(body.habits || "")
    }).select().single();
    if (error) throw error;
    const { error: updateError } = await db.from("skinsync_users").update({ skin_type }).eq("id", user.id);
    if (updateError) throw updateError;
    return NextResponse.json({ result: data });
  } catch (error) {
    console.error("Quiz save error:", error);
    return NextResponse.json({ error: "Could not save your quiz result." }, { status: 500 });
  }
}
