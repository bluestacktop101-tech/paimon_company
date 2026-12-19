import { NextResponse } from "next/server";
import { adminLogout } from "@/lib/admin";

export async function POST() {
  await adminLogout();
  return NextResponse.json({ ok: true });
}
