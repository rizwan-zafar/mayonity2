import { NextResponse } from "next/server";
import { intakeMiddleware } from "../ai-powered/invoice-intake/middleware";

export async function proxy(request) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/intake") || pathname.startsWith("/api/intake")) {
    return intakeMiddleware(request);
  }

  const isAdmin = pathname.startsWith("/admin");
  const isLogin = pathname.startsWith("/admin/login");
  const session = request.cookies.get("mayonity_session")?.value;

  if (isAdmin && !isLogin && !session) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  if (isLogin && session) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/intake/:path*", "/api/intake/:path*"],
};