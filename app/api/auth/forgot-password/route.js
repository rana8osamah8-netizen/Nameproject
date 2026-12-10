import { NextResponse } from "next/server";
import { randomBytes, createHash } from "crypto";
import { getSupabaseAdmin } from "@/lib/supabase";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const body = await request.json();
    const email = String(body.email || "").trim().toLowerCase();
    if (!/^\\S+@\\S+\\.\\S+$/.test(email)) {
      return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
    }
    const db = getSupabaseAdmin();
    const { data: user, error } = await db.from("skinsync_users").select("id,email").eq("email", email).maybeSingle();
    if (error) throw error;
    if (!user) {
      return NextResponse.json({ message: "If an account exists for this email, a reset link will be sent." });
    }
    const token = randomBytes(32).toString("hex");
    const tokenHash = createHash("sha256").update(token).digest("hex");
    const expiresAt = new Date(Date.now() + 30 * 60 * 1000).toISOString();
    const { error: saveError } = await db.from("skinsync_users").update({
      password_reset_token_hash: tokenHash,
      password_reset_expires_at: expiresAt
    }).eq("id", user.id);
    if (saveError) throw saveError;

    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_URL ? "https://" + process.env.VERCEL_URL : "");
    if (!baseUrl || !process.env.RESEND_API_KEY || !process.env.EMAIL_FROM) {
      console.error("Configure NEXT_PUBLIC_SITE_URL, RESEND_API_KEY and EMAIL_FROM to enable password reset emails.");
      return NextResponse.json({ error: "Password reset email is not configured yet. Please contact the site administrator." }, { status: 503 });
    }
    const resetLink = baseUrl + "/reset-password?token=" + token;
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + process.env.RESEND_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM,
        to: [email],
        subject: "Reset your SkinSync password",
        html: '<div style="font-family:Arial,sans-serif;color:#49343d;max-width:560px;margin:auto;padding:28px"><h1 style="color:#a64f75">SkinSync</h1><h2>Reset your password</h2><p>This link expires in 30 minutes.</p><p><a href="' + resetLink + '" style="display:inline-block;background:#a64f75;color:white;padding:13px 22px;border-radius:9px;text-decoration:none">Reset my password</a></p><p>If you did not request this, ignore this email.</p></div>'
      })
    });
    if (!emailResponse.ok) {
      console.error("Password reset email provider returned an error.");
      return NextResponse.json({ error: "We could not send the reset email. Please try again later." }, { status: 502 });
    }
    return NextResponse.json({ message: "If an account exists for this email, a reset link will be sent." });
  } catch (error) {
    console.error("Forgot password error:", error);
    return NextResponse.json({ error: "Could not process the request. Please try again." }, { status: 500 });
  }
}
