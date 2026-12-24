import { cookies } from "next/headers";
import type { NextResponse } from "next/server";
import {
  CUSTOMER_LEADS_COOKIE,
  VISITOR_COOKIE,
  isValidVisitorId,
  parseCustomerLeadIds,
  readRequestCookie,
  serializeCustomerLeadIds,
  visitorCookieOptions,
} from "./visitor-cookie";

export { CUSTOMER_LEADS_COOKIE, VISITOR_COOKIE } from "./visitor-cookie";

export async function getVisitorId(): Promise<string | null> {
  const jar = await cookies();
  const value = jar.get(VISITOR_COOKIE)?.value;
  return isValidVisitorId(value) ? value : null;
}

export async function getCustomerLeadIds(): Promise<string[]> {
  const jar = await cookies();
  return parseCustomerLeadIds(jar.get(CUSTOMER_LEADS_COOKIE)?.value);
}

export function rememberCustomerLead(res: NextResponse, req: Request, leadId: string) {
  const existing = parseCustomerLeadIds(readRequestCookie(req, CUSTOMER_LEADS_COOKIE));
  res.cookies.set(
    CUSTOMER_LEADS_COOKIE,
    serializeCustomerLeadIds([leadId, ...existing]),
    visitorCookieOptions(),
  );
  return res;
}
