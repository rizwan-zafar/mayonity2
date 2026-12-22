/** Edge-safe visitor cookie helpers (used by the middleware). Server code uses ./visitor. */
export const VISITOR_COOKIE = "intake_visitor";
export const VISITOR_MAX_AGE_SECONDS = 60 * 60 * 24;

const VISITOR_ID = /^[a-f0-9]{32}$/;

export function isValidVisitorId(value: string | undefined | null): value is string {
  return typeof value === "string" && VISITOR_ID.test(value);
}

export function newVisitorId(): string {
  return crypto.randomUUID().replace(/-/g, "");
}

export function visitorCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: VISITOR_MAX_AGE_SECONDS,
  };
}
