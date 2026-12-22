import { cookies } from "next/headers";
import { VISITOR_COOKIE, isValidVisitorId } from "./visitor-cookie";

export { VISITOR_COOKIE } from "./visitor-cookie";

/** The current visitor's id, or null when the browser has no valid visitor cookie. */
export async function getVisitorId(): Promise<string | null> {
  const jar = await cookies();
  const value = jar.get(VISITOR_COOKIE)?.value;
  return isValidVisitorId(value) ? value : null;
}
