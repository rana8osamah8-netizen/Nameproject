"use client";
import Link from "next/link";
import { useState } from "react";

export default function ForgotPassword() {
  const [email,setEmail]=useState("");
  const [message,setMessage]=useState("");
  const [error,setError]=useState("");
  const [busy,setBusy]=useState(false);
  async function submit(e){
    e.preventDefault(); setBusy(true); setMessage(""); setError("");
    try {
      const res=await fetch("/api/auth/forgot-password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email})});
      const data=await res.json();
      if(!res.ok) throw new Error(data.error||"Could not send the reset email.");
      setMessage(data.message||"If an account exists for this email, a reset link will be sent.");
    } catch(err){setError(err.message||"Please try again.");}
    finally{setBusy(false);}
  }
  return <main className="container auth-entry"><header className="page-title"><Link className="logo" href="/">Skin<span>Sync</span><small>AI SKINCARE STUDIO</small></Link><div className="eyebrow">Account recovery</div><h1>Forgot your password?</h1><p className="muted">Enter the email address linked to your SkinSync account.</p></header><section className="form-card auth-card"><div className="auth-mark">S</div><form onSubmit={submit}><div className="field"><label htmlFor="email">Email address</label><input id="email" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required/></div>{message&&<p className="notice" role="status">{message}</p>}{error&&<p className="notice" role="alert">{error}</p>}<button className="auth-submit" type="submit" disabled={busy}>{busy?"Sending...":"Send reset link"}</button></form><p className="auth-switch"><Link href="/login">Back to Login</Link></p></section></main>;
}
