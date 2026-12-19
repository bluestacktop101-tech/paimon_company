import { NextResponse } from "next/server";
import { resumeUrl } from "@/lib/admin";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    return NextResponse.json(await resumeUrl(body));
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not open the resume.";
    const status = message === "Sign in required." ? 401 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
