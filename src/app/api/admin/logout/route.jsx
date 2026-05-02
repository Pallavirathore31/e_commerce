import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export const runtime = "nodejs";

function clearAuthCookies() {
  const jar = cookies();
  try {
    jar.set("token", "", { expires: new Date(0), path: "/" });
  } catch (_) {}
  try {
    jar.set("refreshToken", "", { expires: new Date(0), path: "/" });
  } catch (_) {}
}

export async function POST() {
  try {
    clearAuthCookies();
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    const message = process.env.NODE_ENV === "production" ? "Server error" : (error?.message || "Logout failed");
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function GET() {
  try {
    clearAuthCookies();
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    const message = process.env.NODE_ENV === "production" ? "Server error" : (error?.message || "Logout failed");
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}


