import { NextResponse } from "next/server";
import { createIntakeToken, setIntakeCookie, verifyPassword } from "../auth";
import { rateLimit } from "../rate-limit";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`login:${ip}`, 10, 60_000)) {
    return NextResponse.json({ error: "Too many attempts. Try again shortly." }, { status: 429 });
  }
  const body = await req.json().catch(() => ({}));
  const password = typeof body.password === "string" ? body.password : "";
  if (!verifyPassword(password)) {
    return NextResponse.json({ error: "Invalid password." }, { status: 401 });
  }
  const token = await createIntakeToken();
  await setIntakeCookie(token);
  return NextResponse.json({ ok: true });
}