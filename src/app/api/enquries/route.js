// File: app/api/enquiries/route.js
import { NextResponse } from "next/server";
import { getPool } from "@/lib/db";

export const runtime = "nodejs";


export async function GET() {
  try {
    const query = `
      SELECT id, name, email, message, created_at, updated_at 
      FROM enquiries
      WHERE deleted_at IS NULL
      ORDER BY created_at DESC
    `;

    const pool = getPool();
    const [rows] = await pool.execute(query);

    return NextResponse.json({ ok: true, data: rows }, { status: 200 });
  } catch (error) {
    console.error("Error fetching enquiries:", error);
    const message = process.env.NODE_ENV === "production" ? "Server error" : (error?.message || "Failed to fetch enquiries.");
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

// ✅ POST API — Save a new enquiry
export async function POST(request) {
  try {
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json({ ok: false, error: "All fields are required" }, { status: 400 });
    }

    const query = `
      INSERT INTO enquiries (name, email, message, created_at, updated_at)
      VALUES (?, ?, ?, NOW(), NOW())
    `;
    const pool = getPool();
    const [result] = await pool.execute(query, [name, email, message]);

    return NextResponse.json({ ok: true, id: result.insertId }, { status: 201 });
  } catch (error) {
    console.error("Error saving enquiry:", error);
    const message = process.env.NODE_ENV === "production" ? "Server error" : (error?.message || "Failed to save enquiry.");
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}