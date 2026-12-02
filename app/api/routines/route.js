import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function GET() {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: "Please sign in to view saved routines." }, { status: 401 });
  const { data, error } = await getSupabaseAdmin().from("skinsync_routines")
    .select("id,quiz_result_id,routine_name,routine_type,time_of_day,routine_steps,created_at")
    .eq("user_id", user.id).order("created_at", { ascending: false }).limit(2);
  if (error) return NextResponse.json({ error: "Could not load routines." }, { status: 500 });
  return NextResponse.json({ routines: data || [] });
}

export async function POST(request) {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: "Please sign in to save your routine." }, { status: 401 });
  try {
    const body = await request.json();
    if (!["morning", "evening"].includes(body.time_of_day) || !Array.isArray(body.routine_steps)) {
      return NextResponse.json({ error: "Invalid routine details." }, { status: 400 });
    }
    const { data, error } = await getSupabaseAdmin().from("skinsync_routines").insert({
      user_id: user.id, quiz_result_id: body.quiz_result_id || null,
      routine_name: String(body.routine_name || "My skincare routine"),
      routine_type: String(body.routine_type || "daily"), time_of_day: body.time_of_day,
      routine_steps: body.routine_steps
    }).select().single();
    if (error) throw error;
    return NextResponse.json({ routine: data }, { status: 201 });
  } catch (error) {
    console.error("Routine save error:", error);
    return NextResponse.json({ error: "Could not save routine." }, { status: 500 });
  }
}
