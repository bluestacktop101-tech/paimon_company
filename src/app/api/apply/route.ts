import { NextResponse } from "next/server";
import { parseApplication, submitCareerApplication } from "@/lib/apply";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = parseApplication(body);
    await submitCareerApplication(data, request.headers);
    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not save application.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
