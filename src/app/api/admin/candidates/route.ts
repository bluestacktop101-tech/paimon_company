import { NextResponse } from "next/server";
import { listCandidates } from "@/lib/admin";

export async function GET() {
  try {
    return NextResponse.json(await listCandidates());
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not load applications.";
    const status = message === "Sign in required." ? 401 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
