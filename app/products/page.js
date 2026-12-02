"use client";
import Link from "next/link";
import { useEffect,useState } from "react";
import SiteNav from "@/components/SiteNav";

const productDetails={
 "Cloud Cleanser":{emoji:"🫧",tag:"DAILY CLEANSER",note:"A gentle everyday cleanse."},
 "Dew Drop Serum":{emoji:"💧",tag:"HYDRATING SERUM",note:"A lightweight hydration boost."},
 "Soft Shield SPF 50":{emoji:"☀️",tag:"DAILY SUN CARE",note:"Your daily sun-care essential."},
 "Calm Cloud Moisturizer":{emoji:"☁️",tag:"DAILY MOISTURIZER",note:"Comfort and moisture for skin."},
 "Petal Glow Toner":{emoji:"🌷",tag:"GLOW TONER",note:"A fresh-feeling step after cleansing."},
 "Night Bloom Cream":{emoji:"🌙",tag:"NIGHT CREAM",note:"A comforting final evening step."}
};
function ProductVisual({product}){const details=productDetails[product.name]||{emoji:"🌸",tag:"SKINSYNC CARE"};return <div className="product-visual"><span className="product-orbit orbit-one"/><span className="product-orbit orbit-two"/><div className="product-bottle"><span>{details.emoji}</span><b>SkinSync</b><small>{details.tag}</small></div><span className="product-sparkle">✦</span></div>;}
export default function Products(){
 const [items,setItems]=useState([]);const [message,setMessage]=useState("Loading the SkinSync collection...");
 useEffect(()=>{fetch("/api/products").then(async response=>{const result=await response.json();if(!response.ok)throw new Error(result.error||"Could not load products.");setItems(result.products||[]);setMessage(result.products?.length?"":"No products have been added yet.");}).catch(error=>setMessage(error.message));},[]);
 return <><SiteNav/><main className="container products-page"><header className="page-title"><div className="eyebrow">✦ Made for your everyday glow ✦</div><h1>The SkinSync collection</h1><p className="muted">Meet your new skincare favourites. Thoughtful essentials with clear, simple pricing.</p><div className="collection-pill">🌸 SKINCARE, IN SYNC WITH YOU</div></header>{message&&<p className="notice">{message}</p>}<div className="grid product-grid">{items.map(p=>{const details=productDetails[p.name]||{};return <article className="card product-card" key={p.id}><ProductVisual product={p}/><div className="product-info"><span className="product-tag">{details.tag||p.category||"SKINSYNC ESSENTIAL"}</span><h2>{p.name}</h2><p className="muted">{p.description||details.note}</p><div className="product-bottom"><strong className="price">EGP {Number(p.price||0).toLocaleString("en-EG")}</strong><span className="product-type">{p.skin_type==="all"?"All skin types":(p.skin_type||"For your routine")}</span></div></div></article>;})}</div><p className="product-disclaimer">Product prices are displayed in Egyptian Pounds (EGP). Choose products according to your skin's needs and patch test new formulas first.</p></main><footer className="footer">SkinSync © 2026 · Your skin deserves gentle care.</footer></>;
}
