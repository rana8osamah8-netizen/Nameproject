import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getSupabaseAdmin } from "@/lib/supabase";

const skinTypes = ["oily", "dry", "combination", "sensitive", "normal"];

function makeRoutine(type, concern, time) {
  const sensitive = type === "sensitive";
  const dry = type === "dry";
  const oily = type === "oily";
  const morning = [
    "🫧 " + (sensitive ? "Gentle, fragrance-free cleanser" : oily ? "Gentle gel cleanser" : "Gentle daily cleanser"),
    "💧 " + (sensitive ? "Soothing hydration serum" : dry ? "Hyaluronic hydration serum" : "Lightweight serum for your skin goal"),
    "🌸 " + (oily ? "Lightweight gel moisturizer" : "Barrier-supporting moisturizer"),
    "☀️ Broad-spectrum sunscreen SPF 30 or higher"
  ];
  const evening = [
    "🧼 Remove makeup and sunscreen gently",
    "🫧 " + (sensitive ? "Mild, fragrance-free cleanser" : "Gentle daily cleanser"),
    "💧 " + (sensitive ? "Soothing serum (skip if irritated)" : concern.toLowerCase().includes("dark") || concern.toLowerCase().includes("uneven") ? "Tone-support serum (introduce gradually)" : dry ? "Hydrating serum" : "Targeted serum (introduce gradually)"),
    "🌙 " + (oily ? "Lightweight gel moisturizer" : "Nourishing moisturizer")
  ];
  if (time === "morning" && dry) morning.splice(2, 0, "🌷 Optional: hydrating toner");
  if (time === "evening" && !sensitive) evening.splice(2, 0, "🌷 Optional: gentle toner");
  return time === "morning" ? morning : evening;
}

export async function GET() {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: "Please sign in to view your skin profile." }, { status: 401 });
  const { data, error } = await getSupabaseAdmin().from("skinsync_quiz_results")
    .select("id,skin_type,skin_concerns,sensitivity,created_at").eq("user_id", user.id)
    .order("created_at", { ascending: false }).limit(1).maybeSingle();
  if (error) return NextResponse.json({ error: "Could not load your skin profile." }, { status: 500 });
  return NextResponse.json({ result: data });
}

export async function POST(request) {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: "Please sign in to save your skin quiz." }, { status: 401 });
  try {
    const body = await request.json();
    const skin_type = String(body.skin_type || "").toLowerCase();
    if (!skinTypes.includes(skin_type)) return NextResponse.json({ error: "Choose a valid skin type." }, { status: 400 });
    const concern = String(body.skin_concerns || "daily skincare");
    const db = getSupabaseAdmin();
    const { data, error } = await db.from("skinsync_quiz_results").insert({
      user_id: user.id, skin_type, skin_concerns: concern,
      sensitivity: String(body.sensitivity || ""), age: Number.isInteger(body.age) ? body.age : null,
      habits: String(body.habits || "")
    }).select().single();
    if (error) throw error;
    const { error: updateError } = await db.from("skinsync_users").update({ skin_type }).eq("id", user.id);
    if (updateError) throw updateError;
    const routines = [];
    for (const time of ["morning", "evening"]) {
      const steps = makeRoutine(skin_type, concern, time);
      const { data: routine, error: routineError } = await db.from("skinsync_routines").insert({
        user_id: user.id, quiz_result_id: data.id,
        routine_name: time === "morning" ? "Your personalized morning routine" : "Your personalized evening routine",
        routine_type: "personalized", time_of_day: time, routine_steps: steps
      }).select().single();
      if (routineError) throw routineError;
      routines.push(routine);
    }
    return NextResponse.json({ result: data, routines }, { status: 201 });
  } catch (error) {
    console.error("Quiz save error:", error);
    return NextResponse.json({ error: "Could not save your quiz and personalized routine." }, { status: 500 });
  }
}
