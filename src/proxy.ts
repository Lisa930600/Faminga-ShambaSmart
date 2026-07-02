import { NextResponse, type NextRequest } from "next/server";

const protectedPrefixes = ["/dashboard", "/farms", "/reports", "/notifications", "/settings"];

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isProtected = protectedPrefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
  if (!isProtected) return NextResponse.next();

  const hasSupabaseCookie = request.cookies.getAll().some((cookie) => cookie.name.startsWith("sb-"));
  const demoMode = !process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NODE_ENV !== "production";
  if (hasSupabaseCookie || demoMode) return NextResponse.next();

  const loginUrl = request.nextUrl.clone();
  loginUrl.pathname = "/login";
  loginUrl.searchParams.set("next", pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/dashboard/:path*", "/farms/:path*", "/reports/:path*", "/notifications/:path*", "/settings/:path*"],
};
