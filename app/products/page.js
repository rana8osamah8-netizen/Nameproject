"use client";
import Link from "next/link";
import { useEffect,useState } from "react";
function Art({name}){return <div className="product-art"><div className="bottle">SKINSYNC<small>{String(name||"SKINCARE").toUpperCase()}</small></div></div>;}
export default function Products(){
 const [items,setItems]=useState([]);const [message,setMessage]=useState("Loading products...");
 useEffect(()=>{fetch("/api/products").then(async response=>{const result=await response.json();if(!response.ok)throw new Error(result.error||"Could not load products.");setItems(result.products||[]);setMessage(result.products?.length?"":"No products have been added yet.");}).catch(error=>setMessage(error.message));},[]);
 return <><nav className="nav"><Link className="logo" href="/">Skin<span>Sync</span></Link><div className="links"><Link href="/quiz">Skin Quiz</Link><Link href="/reviews">Reviews</Link><Link href="/assistant">AI Assistant</Link></div></nav><main className="container"><header className="page-title"><div className="eyebrow">The SkinSync collection</div><h1>Find your new favourite</h1><p className="muted">Thoughtful skincare essentials for your everyday routine.</p></header>{message&&<p className="notice">{message}</p>}<div className="grid">{items.map(p=><article className="card" key={p.id}><Art name={p.category}/><h3>{p.name}</h3><p className="muted">{p.description}</p><div className="price">EGP {Number(p.price||0).toLocaleString("en-EG")}</div><p className="muted" style={{fontSize:12}}>{p.skin_type==="all"?"Suitable for all skin types":"Skin type: "+(p.skin_type||"varies")}</p></article>)}</div></main><footer className="footer"><Link href="/">Back to home</Link></footer></>;
}
