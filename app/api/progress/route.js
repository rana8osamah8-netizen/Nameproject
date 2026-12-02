import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function GET() {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: "Please sign in to view progress." }, { status: 401 });
  const { data, error } = await getSupabaseAdmin().from("skinsync_progress_logs")
    .select("id,routine_id,log_date,completed,notes,created_at")
    .eq("user_id", user.id).order("log_date", { ascending: false });
  if (error) return NextResponse.json({ error: "Could not load progress." }, { status: 500 });
  return NextResponse.json({ logs: data || [] });
}

export async function POST(request) {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: "Please sign in to save progress." }, { status: 401 });
  try {
    const body = await request.json();
    const db = getSupabaseAdmin();
    const { data: routine, error: routineError } = await db.from("skinsync_routines")
      .select("id").eq("id", body.routine_id).eq("user_id", user.id).maybeSingle();
    if (routineError) throw routineError;
    if (!routine) return NextResponse.json({ error: "Routine not found." }, { status: 404 });
    const { data, error } = await db.from("skinsync_progress_logs").insert({
      routine_id: routine.id, user_id: user.id, completed: Boolean(body.completed),
      notes: String(body.notes || "")
    }).select().single();
    if (error) throw error;
    return NextResponse.json({ log: data }, { status: 201 });
  } catch (error) {
    console.error("Progress save error:", error);
    return NextResponse.json({ error: "Could not save progress." }, { status: 500 });
  }
}
