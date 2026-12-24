/** Edge-safe visitor cookie helpers (used by middleware). Server code uses ./visitor. */
export const VISITOR_COOKIE = "leadflow_visitor";
export const CUSTOMER_LEADS_COOKIE = "leadflow_customer_leads";
export const VISITOR_MAX_AGE_SECONDS = 60 * 60 * 24;

const VISITOR_ID = /^[a-f0-9]{32}$/;
const LEAD_ID = /^[a-z0-9]{8,40}$/i;
const MAX_CUSTOMER_LEADS = 40;

export function parseCustomerLeadIds(value: string | undefined | null): string[] {
  if (!value) return [];
  return [...new Set(value.split(",").map((part) => part.trim()).filter((part) => LEAD_ID.test(part)))].slice(
    0,
    MAX_CUSTOMER_LEADS,
  );
}

export function serializeCustomerLeadIds(ids: string[]): string {
  return parseCustomerLeadIds(ids.join(",")).join(",");
}

export function readRequestCookie(req: Request, name: string): string | undefined {
  const header = req.headers.get("cookie");
  if (!header) return undefined;
  for (const part of header.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return decodeURIComponent(rest.join("="));
  }
  return undefined;
}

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
