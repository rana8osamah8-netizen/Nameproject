import Link from "next/link";

const links = [
  ["🏠 Home", "/"],
  ["🔐 Login", "/login"],
  ["✨ Create Account", "/create-account"],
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
  return (
    <nav className="nav" aria-label="Main navigation">
      <Link className="logo" href="/">Skin<span>Sync</span><small>AI SKINCARE STUDIO</small></Link>
      <div className="links">
        {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
      </div>
    </nav>
  );
}
