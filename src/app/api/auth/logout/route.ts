import { NextResponse } from "next/server";
import { logout } from "@/lib/auth";

export async function GET(req: Request) {
  await logout();
  const origin = new URL(req.url).origin;
  return NextResponse.redirect(`${origin}/login`, 302);
}

export async function POST(req: Request) {
  await logout();
  const origin = new URL(req.url).origin;
  return NextResponse.redirect(`${origin}/login`, 302);
}
