import { NextResponse } from "next/server";
import { jwtVerify } from "jose";
import { intakeMiddleware } from "../ai-powered/invoice-intake/middleware";

export async function proxy(request) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/intake") || pathname.startsWith("/api/intake")) {
    if (process.env.INTAKE_ENABLED !== "true") {
      return new NextResponse(null, { status: 404 });
    }
    return intakeMiddleware(request);
  }

  const isAdmin = pathname.startsWith("/admin");
  const isLogin = pathname.startsWith("/admin/login");
  const session = request.cookies.get("mayonity_session")?.value;

  if (isAdmin && !isLogin) {
    let validSession = false;
    if (session) {
      try {
        await jwtVerify(session, new TextEncoder().encode(process.env.AUTH_SECRET));
        validSession = true;
      } catch {
        validSession = false;
      }
    }
    if (!validSession) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }
  }

  if (isLogin && session) {
    try {
      await jwtVerify(session, new TextEncoder().encode(process.env.AUTH_SECRET));
      const url = request.nextUrl.clone();
      url.pathname = "/admin";
      url.search = "";
      return NextResponse.redirect(url);
    } catch {}
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/intake/:path*", "/api/intake/:path*"],
};