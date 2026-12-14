import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { timingSafeEqual } from "node:crypto";

export const INTAKE_COOKIE = "intake_session";

function sessionSecret() {
  const s = process.env.SESSION_SECRET;
  if (!s) throw new Error("SESSION_SECRET is not configured");
  return new TextEncoder().encode(s);
}

export function verifyPassword(input: string): boolean {
  const expected = process.env.APP_PASSWORD;
  if (!expected) return false;
  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function createIntakeToken() {
  return new SignJWT({ role: "intake" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("12h")
    .sign(sessionSecret());
}

export async function verifyIntakeToken(token: string | undefined) {
  if (!token) return false;
  try {
    await jwtVerify(token, sessionSecret());
    return true;
  } catch {
    return false;
  }
}

export async function getIntakeSession() {
  const jar = await cookies();
  const token = jar.get(INTAKE_COOKIE)?.value;
  return verifyIntakeToken(token);
}

export async function setIntakeCookie(token: string) {
  const jar = await cookies();
  jar.set(INTAKE_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
}

export async function clearIntakeCookie() {
  const jar = await cookies();
  jar.delete(INTAKE_COOKIE);
}

export async function requireIntakeSession() {
  if (process.env.INTAKE_REQUIRE_AUTH !== "true") {
    return { role: "intake" as const };
  }
  const ok = await getIntakeSession();
  if (!ok) return null;
  return { role: "intake" as const };
}