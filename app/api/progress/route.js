import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function GET() {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: "Please sign in to view progress." }, { status: 401 });
  const db = getSupabaseAdmin();
  const { data, error } = await db.from("skinsync_progress_logs")
    .select("id,routine_id,log_date,completed,notes,created_at")
    .eq("user_id", user.id).order("log_date", { ascending: false });
  if (error) return NextResponse.json({ error: "Could not load progress." }, { status: 500 });
  const routineIds = [...new Set((data || []).map(log => log.routine_id))];
  let routinesById = {};
  if (routineIds.length) {
    const { data: routines, error: routinesError } = await db.from("skinsync_routines")
      .select("id,routine_name,time_of_day").eq("user_id", user.id).in("id", routineIds);
    if (routinesError) return NextResponse.json({ error: "Could not load routine details." }, { status: 500 });
    routinesById = Object.fromEntries((routines || []).map(routine => [routine.id, routine]));
  }
  return NextResponse.json({ logs: (data || []).map(log => ({ ...log, ...(routinesById[log.routine_id] || {}) })) });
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
    const logDate = new Date().toISOString().slice(0, 10);
    const values = { completed: Boolean(body.completed), notes: String(body.notes || "") };
    const { data: existing, error: findError } = await db.from("skinsync_progress_logs")
      .select("id").eq("user_id", user.id).eq("routine_id", routine.id).eq("log_date", logDate).maybeSingle();
    if (findError) throw findError;
    let data, error;
    if (existing) {
      ({ data, error } = await db.from("skinsync_progress_logs").update(values).eq("id", existing.id).select().single());
    } else {
      ({ data, error } = await db.from("skinsync_progress_logs").insert({
        ...values, routine_id: routine.id, user_id: user.id, log_date: logDate
      }).select().single());
    }
    if (error) throw error;
    return NextResponse.json({ log: data });
  } catch (error) {
    console.error("Progress save error:", error);
    return NextResponse.json({ error: "Could not save progress." }, { status: 500 });
  }
}
