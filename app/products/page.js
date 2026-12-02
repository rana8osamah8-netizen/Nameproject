"use client";
import Link from "next/link";
import { useEffect,useMemo,useState } from "react";
import SiteNav from "@/components/SiteNav";
import { addToCart } from "@/lib/cart";

const categories=["All","Cleanser","Moisturizer","Serum","Sunscreen","Toner"];
const icons={Cleanser:"🫧",Moisturizer:"☁️",Serum:"💧",Sunscreen:"☀️",Toner:"🌷"};
export default function Products(){
 const [items,setItems]=useState([]);const [category,setCategory]=useState("All");const [message,setMessage]=useState("Loading the SkinSync collection...");const [added,setAdded]=useState("");
 useEffect(()=>{fetch("/api/products").then(async response=>{const result=await response.json();if(!response.ok)throw new Error(result.error||"Could not load products.");setItems(result.products||[]);setMessage(result.products?.length?"":"No products have been added yet.");}).catch(error=>setMessage(error.message));},[]);
 const visible=useMemo(()=>category==="All"?items:items.filter(p=>p.category?.toLowerCase()===category.toLowerCase()),[items,category]);
 const counts=useMemo(()=>Object.fromEntries(categories.map(c=>[c,c==="All"?items.length:items.filter(p=>p.category?.toLowerCase()===c.toLowerCase()).length])),[items]);
 return <><SiteNav/><main className="container products-page"><header className="page-title products-hero"><div className="eyebrow">✦ Made for your everyday glow ✦</div><h1>The SkinSync collection</h1><p className="muted">Explore more skincare essentials for every step of your morning and evening routine.</p><div className="collection-pill">🌸 SKINCARE, IN SYNC WITH YOU</div><div className="branded-products-showcase"><img src="/images/skinsync-products-collage.webp" alt="Pink SkinSync branded skincare collection"/></div><div className="products-total">{items.length} SkinSync essentials · Prices in Egyptian Pounds</div><Link className="btn light" href="/cart">View Cart 🛍️</Link></header>
 <div className="category-toolbar" aria-label="Filter products by category">{categories.map(c=><button type="button" key={c} onClick={()=>setCategory(c)} className={category===c?"category-chip active":"category-chip"}>{c==="All"?"✨":icons[c]} {c} <span>{counts[c]||0}</span></button>)}</div>
 {message&&<p className="notice">{message}</p>}<div className="product-results-heading"><h2>{category==="All"?"All SkinSync products":category+" collection"}</h2><span>{visible.length} products</span></div>
 <div className="grid product-grid">{visible.map(product=><article className="card product-card" key={product.id}><div className="product-photo-wrap"><img className="product-photo" src={product.image_url} alt={product.name} loading="lazy"/><span className="product-category-icon">{icons[product.category]}</span><span className="product-brand-mark">SkinSync</span></div><div className="product-info"><span className="product-tag">{product.category?.toUpperCase()}</span><h2>{product.name}</h2><p className="muted">{product.description}</p><div className="product-bottom"><strong className="price">EGP {Number(product.price||0).toLocaleString("en-EG")}</strong><span className="product-type">{product.skin_type==="all"?"All skin types":(product.skin_type||"SkinSync care")}</span></div><button className="add-cart-btn" type="button" onClick={()=>{addToCart(product);setAdded(product.id);}}>＋ Add to Cart</button>{added===product.id&&<small className="added-note">Added to your cart ✓</small>}</div></article>)}</div>
 <p className="product-disclaimer">Choose products according to your skin's needs and patch test new formulas first.</p></main><footer className="footer">SkinSync © 2026 · Your skin deserves gentle care.</footer></>;
}
