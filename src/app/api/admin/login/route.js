import { NextResponse } from "next/server";
import { getPool } from "@/lib/db";
import { verifyPassword, signJwt } from "@/lib/auth";

export async function POST(request) {
  try {
    const body = await request.json();
    const { email, password } = body || {};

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
    const refreshToken = signJwt({ sub: admin.id, email: admin.email, role: "admin" }, { expiresIn: '7d' });
    
    return NextResponse.json({ 
      ok: true, 
      token,
      refreshToken,
      expiresIn: 8 * 60 * 60, // 8 hours
      user: { 
        id: admin.id, 
        email: admin.email 
      }
    });
  } catch (err) {
    console.error("/api/admin/login error", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}


