"use client";
import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";

function ResetPasswordForm() {
 const params=useSearchParams();
 const token=params.get("token")||"";
 const [password,setPassword]=useState("");
 const [confirm,setConfirm]=useState("");
 const [error,setError]=useState("");
 const [done,setDone]=useState(false);
 const [busy,setBusy]=useState(false);
 async function submit(e){
  e.preventDefault(); setError("");
  if(password.length<8){setError("Use at least 8 characters.");return;}
  if(password!==confirm){setError("The passwords do not match.");return;}
  setBusy(true);
  try{
   const res=await fetch("/api/auth/reset-password",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({token,password})});
   const data=await res.json();
   if(!res.ok) throw new Error(data.error||"This link is invalid or expired.");
   setDone(true);
  }catch(err){setError(err.message||"Please try again.");}
  finally{setBusy(false);}
 }
 return <main className="container auth-entry"><header className="page-title"><Link className="logo" href="/">Skin<span>Sync</span><small>AI SKINCARE STUDIO</small></Link><div className="eyebrow">Account recovery</div><h1>Create a new password</h1><p className="muted">Choose a new password for your account.</p></header><section className="form-card auth-card"><div className="auth-mark">S</div>{done?<><p className="notice">Your password has been updated.</p><p className="auth-switch"><Link href="/login">Continue to Login</Link></p></>:<form onSubmit={submit}><div className="field"><label htmlFor="password">New password</label><input id="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} minLength={8} required/></div><div className="field"><label htmlFor="confirm">Confirm new password</label><input id="confirm" type="password" value={confirm} onChange={e=>setConfirm(e.target.value)} minLength={8} required/></div>{error&&<p className="notice" role="alert">{error}</p>}<button className="auth-submit" type="submit" disabled={busy||!token}>{busy?"Updating...":"Update password"}</button>{!token&&<p className="notice">This link is missing or invalid. Request a new one.</p>}</form>}</section></main>;
}


export default function ResetPassword() {
 return <Suspense fallback={<main className="container auth-entry"><p className="muted">Loading password reset...</p></main>}><ResetPasswordForm /></Suspense>;
}
