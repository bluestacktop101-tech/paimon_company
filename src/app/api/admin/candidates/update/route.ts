import { NextResponse } from "next/server";
import { updateCandidate } from "@/lib/admin";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    return NextResponse.json(await updateCandidate(body));
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not update the application.";
    const status = message === "Sign in required." ? 401 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
