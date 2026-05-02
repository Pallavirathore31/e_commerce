import { NextResponse } from "next/server";
import { getPool } from "@/lib/db";
import { verifyPassword, signJwt } from "@/lib/auth";

export async function POST(request) {
  try {
    const body = await request.json();
    const { product_heading, product_subheading, product_description, image_url, details, price, created_at, updated_at, deleted_at } = body || {};

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    const pool = getPool();
    const [rows] = await pool.execute(
      "SELECT id, email, password, is_active FROM admins WHERE email = ? LIMIT 1",
      [email]
    );

    if (!rows || rows.length === 0) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const admin = rows[0];
    if (!admin.is_active) {
      return NextResponse.json({ error: "Account disabled" }, { status: 403 });
    }

    const ok = await verifyPassword(password, admin.password);
    if (!ok) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const token = signJwt({ sub: admin.id, email: admin.email, role: "admin" });
    return NextResponse.json({ ok: true, token });
  } catch (err) {
    console.error("/api/admin/login error", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}


