export function readCart() {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem("skinsync_cart") || "[]"); }
  catch { return []; }
}
export function saveCart(cart) {
  if (typeof window !== "undefined") localStorage.setItem("skinsync_cart", JSON.stringify(cart));
}
export function addToCart(product) {
  const cart = readCart();
  const existing = cart.find(item => item.id === product.id);
  if (existing) existing.quantity = Math.min(20, (existing.quantity || 1) + 1);
  else cart.push({ id: product.id, name: product.name, category: product.category, price: Number(product.price), image_url: product.image_url, quantity: 1 });
  saveCart(cart);
  return cart;
}
