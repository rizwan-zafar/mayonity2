import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/** Auth disabled for open testing; set INTAKE_REQUIRE_AUTH=true to enable login gate. */
export async function intakeMiddleware(_req: NextRequest) {
  if (process.env.INTAKE_REQUIRE_AUTH === "true") {
    const { intakeMiddlewareAuthed } = await import("./middleware-authed");
    return intakeMiddlewareAuthed(_req);
  }
  return NextResponse.next();
}

export const intakeMiddlewareConfig = {
  matcher: ["/intake/:path*", "/api/intake/:path*"],
};