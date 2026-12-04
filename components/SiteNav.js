"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";

const links = [
  ["🏠 Home", "/"],
  ["🧴 Skin Quiz", "/quiz"],
  ["🌸 My Routine", "/routine"],
  ["🛍️ Products", "/products"],
  ["🛒 Cart", "/cart"],
  ["📦 My Orders", "/orders"],
  ["🤖 AI Assistant", "/assistant"],
  ["📈 My Progress", "/progress"],
  ["💬 Reviews", "/reviews"]
];

export default function SiteNav() {
  const router = useRouter();
  async function signOut() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/login");
    router.refresh();
  }

  return (
    <nav className="nav" aria-label="Main navigation">
      <Link className="logo" href="/">Skin<span>Sync</span><small>AI SKINCARE STUDIO</small></Link>
      <div className="links">
        {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        <button type="button" className="nav-logout" onClick={signOut}>🚪 Logout</button>
      </div>
    </nav>
  );
}
