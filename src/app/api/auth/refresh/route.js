import { NextResponse } from "next/server";
import { getPool } from "@/lib/db";
import { verifyJwt, signJwt } from "@/lib/auth";

export async function POST(request) {
  try {
    const body = await request.json();
    const { refreshToken } = body || {};

    if (!refreshToken) {
      return NextResponse.json({ error: "Refresh token is required" }, { status: 400 });
    }

    // Verify the refresh token
    let decoded;
    try {
      decoded = verifyJwt(refreshToken);
    } catch (error) {
      return NextResponse.json({ error: "Invalid refresh token" }, { status: 401 });
    }

    // Check if refresh token is for admin role
    if (decoded.role !== 'admin') {
      return NextResponse.json({ error: "Invalid token role" }, { status: 403 });
    }

    // Verify admin still exists and is active
    const pool = getPool();
    const [rows] = await pool.execute(
      "SELECT id, email, is_active FROM admins WHERE id = ? AND is_active = 1 LIMIT 1",
      [decoded.sub]
    );

    if (!rows || rows.length === 0) {
      return NextResponse.json({ error: "Admin not found or inactive" }, { status: 401 });
    }

    const admin = rows[0];

    // Generate new tokens
    const newToken = signJwt({ 
      sub: admin.id, 
      email: admin.email, 
      role: "admin" 
    });

    const newRefreshToken = signJwt({ 
      sub: admin.id, 
      email: admin.email, 
      role: "admin" 
    }, { expiresIn: '7d' }); // Refresh token valid for 7 days

    return NextResponse.json({ 
      ok: true, 
      token: newToken,
      refreshToken: newRefreshToken,
      expiresIn: 8 * 60 * 60, // 8 hours
      user: { 
        id: admin.id, 
        email: admin.email 
      }
    });

  } catch (err) {
    console.error("/api/auth/refresh error", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
