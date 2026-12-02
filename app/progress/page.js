"use client";
import Link from "next/link";
import { useEffect,useState } from "react";
export default function Progress(){
 const [days,setDays]=useState(0);const [message,setMessage]=useState("Loading your progress...");
 useEffect(()=>{async function load(){try{const response=await fetch("/api/progress");const result=await response.json();if(!response.ok)throw new Error(result.error||"Please sign in to view progress.");setDays(new Set((result.logs||[]).filter(x=>x.completed).map(x=>x.log_date)).size);setMessage("Your saved routine progress is up to date.");}catch(error){setMessage(error.message);}}load();},[]);
 return <><nav className="nav"><Link className="logo" href="/">Skin<span>Sync</span></Link><div className="links"><Link href="/routine">My Routine</Link><Link href="/login">Account</Link><Link href="/">Home</Link></div></nav><main className="container"><header className="page-title"><div className="eyebrow">Consistency over perfection</div><h1>Your progress</h1><p className="muted">Celebrate every small step you take for yourself.</p></header><section className="form-card" style={{textAlign:"center"}}><div className="stat">{days}</div><h3>Routine days completed</h3><p className="muted">{message}</p><p style={{marginTop:25}}><Link href="/routine">Go to my routine →</Link></p></section></main></>;
}
