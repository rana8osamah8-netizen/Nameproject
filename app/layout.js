import "./globals.css";

export const metadata = {
  title: "SkinSync | Your skin, in sync",
  description: "A smarter, softer way to care for your skin."
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}