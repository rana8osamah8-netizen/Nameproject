import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

const COOKIE_NAME = "skinsync_session";
const PUBLIC_PATHS = ["/login", "/create-account"];
const PUBLIC_API_PATHS = ["/api/auth/login", "/api/auth/register", "/api/auth/logout", "/api/health/db"];

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  if (
    PUBLIC_PATHS.includes(pathname) ||
    PUBLIC_API_PATHS.includes(pathname) ||
    pathname.startsWith("/_next/") ||
    pathname === "/favicon.ico"
  ) {
    return NextResponse.next();
  }

  const token = request.cookies.get(COOKIE_NAME)?.value;
  let validSession = false;

  if (token && process.env.JWT_SECRET && process.env.JWT_SECRET.length >= 32) {
    try {
      await jwtVerify(token, new TextEncoder().encode(process.env.JWT_SECRET));
      validSession = true;
    } catch {
      validSession = false;
    }
  }

  if (validSession) return NextResponse.next();

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Please sign in to continue." }, { status: 401 });
  }

  const loginUrl = new URL("/login", request.url);
  if (pathname !== "/") loginUrl.searchParams.set("next", pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
