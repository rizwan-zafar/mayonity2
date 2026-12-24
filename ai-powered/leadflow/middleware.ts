import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  VISITOR_COOKIE,
  isValidVisitorId,
  newVisitorId,
  visitorCookieOptions,
} from "./src/visitor-cookie";

/**
 * Public demo rules for /leadflow and /api/leadflow:
 * - every browser gets a random httpOnly visitor id (sandbox is scoped to it)
 * - never indexed by search engines (X-Robots-Tag)
 */
export async function leadflowMiddleware(req: NextRequest) {
  const existing = req.cookies.get(VISITOR_COOKIE)?.value;
  let res: NextResponse;
  if (isValidVisitorId(existing)) {
    res = NextResponse.next();
  } else {
    const id = newVisitorId();
    const headers = new Headers(req.headers);
    const others = (req.headers.get("cookie") ?? "")
      .split(";")
      .map((c) => c.trim())
      .filter((c) => c && !c.startsWith(`${VISITOR_COOKIE}=`));
    headers.set("cookie", [...others, `${VISITOR_COOKIE}=${id}`].join("; "));
    res = NextResponse.next({ request: { headers } });
    res.cookies.set(VISITOR_COOKIE, id, visitorCookieOptions());
  }
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}

export const leadflowMiddlewareConfig = {
  matcher: ["/leadflow/:path*", "/api/leadflow/:path*"],
};
