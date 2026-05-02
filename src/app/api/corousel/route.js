import { NextResponse } from "next/server";
import { getPool } from "@/lib/db";

// ✅ GET all corousel items
export async function GET() {
  try {
    const pool = getPool();
    const [rows] = await pool.query("SELECT * FROM corousel ORDER BY id DESC");
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error("GET /api/corousel error:", error);
    return NextResponse.json({ success: false, message: "Failed to fetch corousel data" }, { status: 500 });
  }
}

// ✅ POST (add new corousel)
export async function POST(request) {
  try {
    const { title, image_url, description } = await request.json();

    if (!title || !image_url) {
      return NextResponse.json({ success: false, message: "Title and image URL required" }, { status: 400 });
    }

    const pool = getPool();
    const [result] = await pool.query(
      "INSERT INTO corousel (title, image_url, description) VALUES (?, ?, ?)",
      [title, image_url, description]
    );

    return NextResponse.json({ success: true, id: result.insertId });
  } catch (error) {
    console.error("POST /api/corousel error:", error);
    return NextResponse.json({ success: false, message: "Failed to add corousel" }, { status: 500 });
  }
}

// ✅ PUT (update corousel by id)
export async function PUT(request) {
  try {
    const { id, title, image_url, description } = await request.json();

    if (!id) {
      return NextResponse.json({ success: false, message: "ID is required" }, { status: 400 });
    }

    const pool = getPool();
    await pool.query(
      "UPDATE corousel SET title = ?, image_url = ?, description = ? WHERE id = ?",
      [title, image_url, description, id]
    );

    return NextResponse.json({ success: true, message: "Corousel updated successfully" });
  } catch (error) {
    console.error("PUT /api/corousel error:", error);
    return NextResponse.json({ success: false, message: "Failed to update corousel" }, { status: 500 });
  }
}

// ✅ DELETE (delete corousel by id)
export async function DELETE(request) {
  try {
    const { id } = await request.json();

    if (!id) {
      return NextResponse.json({ success: false, message: "ID is required" }, { status: 400 });
    }

    const pool = getPool();
    await pool.query("DELETE FROM corousel WHERE id = ?", [id]);

    return NextResponse.json({ success: true, message: "Corousel deleted successfully" });
  } catch (error) {
    console.error("DELETE /api/corousel error:", error);
    return NextResponse.json({ success: false, message: "Failed to delete corousel" }, { status: 500 });
  }
}
