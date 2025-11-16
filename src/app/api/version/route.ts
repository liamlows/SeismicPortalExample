import { NextResponse } from "next/server";

export async function GET() {
  const version = process.env.VERSION ?? "unknown";

  return NextResponse.json({ version });
}
