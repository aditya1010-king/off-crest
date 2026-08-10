import { NextRequest, NextResponse } from "next/server";

const OWNER_COOKIE_NAME = "owner_session";

/**
 * Minimal protection for the owner dashboard: a single shared password
 * (OWNER_DASHBOARD_PASSWORD), no accounts, no roles. This is intentionally
 * lightweight - Phase 1/2 scope explicitly excludes building a full auth
 * system - but /owner/orders holds real customer PII (names, phone
 * numbers, addresses), so it can't ship completely unprotected either.
 * Treat this as a stopgap: swap in real auth (Supabase Auth, etc.) before
 * handing dashboard access to anyone beyond the store owner.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/owner/login") return NextResponse.next();

  const expected = process.env.OWNER_DASHBOARD_PASSWORD;
  const cookie = request.cookies.get(OWNER_COOKIE_NAME)?.value;

  if (!expected || cookie !== expected) {
    const loginUrl = new URL("/owner/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/owner/:path*"],
};
