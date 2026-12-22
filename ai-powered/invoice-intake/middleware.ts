import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  VISITOR_COOKIE,
  isValidVisitorId,
  newVisitorId,
  visitorCookieOptions,
} from "./src/visitor-cookie";

/**
 * Public demo rules for /intake and /api/intake:
 * - every browser gets a random httpOnly visitor id (invoices are scoped to it)
 * - never indexed by search engines (X-Robots-Tag)
 * Set INTAKE_REQUIRE_AUTH=true to also put the demo behind a login.
 */
export async function intakeMiddleware(req: NextRequest) {
  if (process.env.INTAKE_REQUIRE_AUTH === "true") {
    const { intakeMiddlewareAuthed } = await import("./middleware-authed");
    const gate = await intakeMiddlewareAuthed(req);
    gate.headers.set("X-Robots-Tag", "noindex, nofollow");
    return gate;
  }

  const existing = req.cookies.get(VISITOR_COOKIE)?.value;
  let res: NextResponse;
  if (isValidVisitorId(existing)) {
    res = NextResponse.next();
  } else {
    const id = newVisitorId();
    // Make the new id visible to this same request (pages rendered on the very first visit).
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

export const intakeMiddlewareConfig = {
  matcher: ["/intake/:path*", "/api/intake/:path*"],
};
