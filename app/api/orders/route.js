import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function GET() {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: "Please sign in to view your orders." }, { status: 401 });
  const { data, error } = await getSupabaseAdmin().from("skinsync_orders")
    .select("id,customer_name,phone,city,address,delivery_notes,items,total,status,created_at")
    .eq("user_id", user.id).order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: "Could not load your orders." }, { status: 500 });
  return NextResponse.json({ orders: data || [] });
}

export async function POST(request) {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: "Please sign in before placing an order." }, { status: 401 });
  try {
    const body = await request.json();
    const customer_name = String(body.customer_name || "").trim();
    const phone = String(body.phone || "").trim();
    const city = String(body.city || "").trim();
    const address = String(body.address || "").trim();
    const delivery_notes = String(body.delivery_notes || "").trim();
    if (!customer_name || !phone || !city || !address || !Array.isArray(body.items) || !body.items.length) {
      return NextResponse.json({ error: "Please complete your delivery details and add at least one product." }, { status: 400 });
    }
    if (customer_name.length > 120 || phone.length > 30 || address.length > 500 || city.length > 100) {
      return NextResponse.json({ error: "Please check the length of your delivery details." }, { status: 400 });
    }
    const ids = [...new Set(body.items.map(item => String(item.id || "")))];
    const db = getSupabaseAdmin();
    const { data: products, error: productError } = await db.from("skinsync_products")
      .select("id,name,category,price,image_url").in("id", ids);
    if (productError) throw productError;
    if (!products || products.length !== ids.length) return NextResponse.json({ error: "One or more products are no longer available." }, { status: 400 });
    const items = body.items.map(item => {
      const product = products.find(p => p.id === String(item.id));
      const quantity = Math.max(1, Math.min(20, Math.floor(Number(item.quantity) || 1)));
      return { id: product.id, name: product.name, category: product.category, price: Number(product.price), image_url: product.image_url, quantity };
    });
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const { data, error } = await db.from("skinsync_orders").insert({
      user_id: user.id, customer_name, phone, city, address, delivery_notes,
      items, total, status: "Pending"
    }).select("id,customer_name,phone,city,address,delivery_notes,items,total,status,created_at").single();
    if (error) throw error;
    return NextResponse.json({ order: data }, { status: 201 });
  } catch (error) {
    console.error("Order create error:", error);
    return NextResponse.json({ error: "Your order could not be placed. Please try again." }, { status: 500 });
  }
}
