import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getSupabaseAdmin } from "@/lib/supabase";
import { createSession, SESSION_COOKIE } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const { name, email, password } = await request.json();
    const cleanName = String(name || "").trim();
    const cleanEmail = String(email || "").trim().toLowerCase();
    if (!cleanName || !/^\S+@\S+\.\S+$/.test(cleanEmail) || String(password || "").length < 8) {
      return NextResponse.json({ error: "Enter your name, a valid email, and a password with at least 8 characters." }, { status: 400 });
    }
    const password_hash = await bcrypt.hash(password, 12);
    const db = getSupabaseAdmin();
    const { data, error } = await db.from("skinsync_users")
      .insert({ name: cleanName, email: cleanEmail, password_hash })
      .select("id,name,email").single();
    if (error) {
      if (error.code === "23505") return NextResponse.json({ error: "An account with this email already exists. Please sign in." }, { status: 409 });
      throw error;
    }
    const token = await createSession(data);
    const response = NextResponse.json({ user: data });
    response.cookies.set(SESSION_COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7 });
    return response;
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json({ error: "Could not create your account. Check the server configuration and try again." }, { status: 500 });
  }
}
