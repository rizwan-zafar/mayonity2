import { NextResponse } from "next/server";
import { clearIntakeCookie } from "../auth";

export async function POST() {
  await clearIntakeCookie();
  return NextResponse.json({ ok: true });
}