"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router=useRouter(); const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
  async function submit(event){event.preventDefault();setError("");setBusy(true);try{const response=await fetch("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,password})});const result=await response.json();if(!response.ok)throw new Error(result.error||"Could not sign in.");router.replace("/");router.refresh();}catch(err){setError(err.message||"Please try again.");}finally{setBusy(false);}}
  return <main className="container auth-entry"><header className="page-title"><Link className="logo" href="/">Skin<span>Sync</span><small>AI SKINCARE STUDIO</small></Link><div className="eyebrow">Welcome back</div><h1>Login to SkinSync</h1><p className="muted">Sign in to continue to your personal skincare space.</p></header><section className="form-card auth-card"><div className="auth-mark">S</div><form onSubmit={submit}><div className="field"><label htmlFor="email">Email address</label><input id="email" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required/></div><div className="field"><label htmlFor="password">Password</label><input id="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Your password" autoComplete="current-password" required/></div>{error&&<p className="notice" role="alert">{error}</p>}<button className="auth-submit" type="submit" disabled={busy}>{busy?"Signing in...":"Login"}</button></form><p className="auth-switch">New to SkinSync? <Link href="/create-account">Create an account</Link></p></section></main>;
}
