"use client";
import { useEffect,useMemo,useState } from "react";
import SiteNav from "@/components/SiteNav";

const categories=["All","Cleanser","Moisturizer","Serum","Sunscreen","Toner"];
const fallbackImages={
 Cleanser:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
 Moisturizer:"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=85",
 Serum:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
 Sunscreen:"https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=900&q=85",
 Toner:"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=85"
};
const icons={Cleanser:"🫧",Moisturizer:"☁️",Serum:"💧",Sunscreen:"☀️",Toner:"🌷"};
function ProductCard({product}){
 const category=categories.includes(product.category)?product.category:"Moisturizer";
 const image=product.image_url||fallbackImages[category]||fallbackImages.Moisturizer;
 return <article className="card product-card">
  <div className="product-photo-wrap"><img className="product-photo" src={image} alt={product.name} loading="lazy"/><span className="product-category-icon">{icons[category]}</span><span className="product-brand-mark">SKINSYNC</span></div>
  <div className="product-info"><span className="product-tag">{category.toUpperCase()}</span><h2>{product.name}</h2><p className="muted">{product.description}</p><div className="product-bottom"><strong className="price">EGP {Number(product.price||0).toLocaleString("en-EG")}</strong><span className="product-type">{product.skin_type==="all"?"All skin types":(product.skin_type||"SkinSync care")}</span></div></div>
 </article>;
}
export default function Products(){
 const [items,setItems]=useState([]);const [category,setCategory]=useState("All");const [message,setMessage]=useState("Loading the SkinSync collection...");
 useEffect(()=>{fetch("/api/products").then(async response=>{const result=await response.json();if(!response.ok)throw new Error(result.error||"Could not load products.");setItems(result.products||[]);setMessage(result.products?.length?"":"No products have been added yet.");}).catch(error=>setMessage(error.message));},[]);
 const visible=useMemo(()=>category==="All"?items:items.filter(p=>p.category?.toLowerCase()===category.toLowerCase()),[items,category]);
 const counts=useMemo(()=>Object.fromEntries(categories.map(c=>[c,c==="All"?items.length:items.filter(p=>p.category?.toLowerCase()===c.toLowerCase()).length])),[items]);
 return <><SiteNav/><main className="container products-page">
  <header className="page-title products-hero"><div className="eyebrow">✦ Made for your everyday glow ✦</div><h1>The SkinSync collection</h1><p className="muted">Find your new skincare favourites. Explore gentle essentials for every step of your routine.</p><div className="collection-pill">🌸 SKINCARE, IN SYNC WITH YOU</div><div className="branded-products-showcase"><img src="/images/skinsync-products-collage.webp" alt="SkinSync pink skincare collection with branded cleanser, moisturizer, serum and sunscreen bottles"/></div><div className="products-total">A little something for every skin day · {items.length} essentials</div></header>
  <div className="category-toolbar" aria-label="Filter products by category">{categories.map(c=><button type="button" key={c} onClick={()=>setCategory(c)} className={category===c?"category-chip active":"category-chip"}>{c==="All"?"✨":icons[c]} {c} <span>{counts[c]||0}</span></button>)}</div>
  {message&&<p className="notice">{message}</p>}
  <div className="product-results-heading"><h2>{category==="All"?"All SkinSync products":category+" collection"}</h2><span>{visible.length} products</span></div>
  <div className="grid product-grid">{visible.map(p=><ProductCard key={p.id} product={p}/>)}</div>
  <p className="product-disclaimer">All prices are shown in Egyptian Pounds (EGP). Choose products according to your skin's needs and patch test new formulas first.</p>
 </main><footer className="footer">SkinSync © 2026 · Your skin deserves gentle care.</footer></>;
}
