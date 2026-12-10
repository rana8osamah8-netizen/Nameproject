import { NextResponse } from "next/server";
import { createHash } from "crypto";
import bcrypt from "bcryptjs";
import { getSupabaseAdmin } from "@/lib/supabase";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const body = await request.json();
    const token = body.token;
    const password = body.password;
    if (typeof token !== "string" || token.length !== 64 || typeof password !== "string" || password.length < 8) {
      return NextResponse.json({ error: "The reset link or password is invalid." }, { status: 400 });
    }
    const tokenHash = createHash("sha256").update(token).digest("hex");
    const db = getSupabaseAdmin();
    const { data: user, error } = await db.from("skinsync_users")
      .select("id")
      .eq("password_reset_token_hash", tokenHash)
      .gt("password_reset_expires_at", new Date().toISOString())
      .maybeSingle();
    if (error) throw error;
    if (!user) {
      return NextResponse.json({ error: "This reset link is invalid or has expired. Please request a new one." }, { status: 400 });
    }
    const password_hash = await bcrypt.hash(password, 12);
    const { error: updateError } = await db.from("skinsync_users").update({
      password_hash,
      password_reset_token_hash: null,
      password_reset_expires_at: null
    }).eq("id", user.id);
    if (updateError) throw updateError;
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Reset password error:", error);
    return NextResponse.json({ error: "Could not update the password. Please try again." }, { status: 500 });
  }
}
