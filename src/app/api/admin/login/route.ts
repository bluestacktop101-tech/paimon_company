import { NextResponse } from "next/server";
import { adminLogin } from "@/lib/admin";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { password?: unknown };
    await adminLogin(body.password, request.headers);
    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not sign in.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
