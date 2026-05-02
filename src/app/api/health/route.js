import { NextResponse } from "next/server";
import { ensureDbConnected } from "@/lib/db";

export async function GET() {
  try {
    await ensureDbConnected();
    return NextResponse.json({ ok: true, db: "connected" });
  } catch (e) {
    return NextResponse.json({ ok: false, db: "error", error: e?.message || "db error" }, { status: 500 });
  }
}


