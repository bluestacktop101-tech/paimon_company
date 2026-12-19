import { NextResponse } from "next/server";
import { deleteCandidate } from "@/lib/admin";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    return NextResponse.json(await deleteCandidate(body));
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not delete the application.";
    const status = message === "Sign in required." ? 401 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
