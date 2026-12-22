import { cookies } from "next/headers";
import { jwtVerify } from "jose";

/**
 * True in development, or when the request carries a valid Mayonity admin session
 * (the same signed cookie the /admin area uses).
 */
export async function isIntakeAdmin(): Promise<boolean> {
  if (process.env.NODE_ENV === "development") return true;
  const secret = process.env.AUTH_SECRET;
  if (!secret) return false;
  const token = (await cookies()).get("mayonity_session")?.value;
  if (!token) return false;
  try {
    await jwtVerify(token, new TextEncoder().encode(secret));
    return true;
  } catch {
    return false;
  }
}
