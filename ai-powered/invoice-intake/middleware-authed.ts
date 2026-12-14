import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const INTAKE_COOKIE = "intake_session";

function secret() {
  const s = process.env.SESSION_SECRET;
  if (!s) return null;
  return new TextEncoder().encode(s);
}

async function isAuthed(req: NextRequest) {
  const token = req.cookies.get(INTAKE_COOKIE)?.value;
  const key = secret();
  if (!token || !key) return false;
  try {
    await jwtVerify(token, key);
    return true;
  } catch {
    return false;
  }
}

export async function intakeMiddlewareAuthed(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname === "/intake/login" || pathname.startsWith("/api/intake/auth/")) {
    return NextResponse.next();
  }
  if (pathname.startsWith("/intake/sample-invoices")) {
    return NextResponse.next();
  }
  if (!(await isAuthed(req))) {
    if (pathname.startsWith("/api/intake")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const login = new URL("/intake/login", req.url);
    login.searchParams.set("next", pathname);
    return NextResponse.redirect(login);
  }
  return NextResponse.next();
}