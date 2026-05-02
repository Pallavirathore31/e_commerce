import { NextResponse } from "next/server";
import { getPool } from "@/lib/db";

export const runtime = "nodejs";

// Ensure required tables exist (self-healing on first run)
async function ensureCategoryTables(pool) {
  // categories
  await pool.execute(
    `CREATE TABLE IF NOT EXISTS categories (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL UNIQUE,
      description TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      deleted_at TIMESTAMP NULL
    )`
  );

  // subcategories
  await pool.execute(
    `CREATE TABLE IF NOT EXISTS subcategories (
      id INT AUTO_INCREMENT PRIMARY KEY,
      category_id INT NOT NULL,
      name VARCHAR(255) NOT NULL,
      description TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      deleted_at TIMESTAMP NULL,
      CONSTRAINT fk_subcategories_category
        FOREIGN KEY (category_id) REFERENCES categories(id)
        ON DELETE CASCADE,
      UNIQUE KEY unique_subcategory_per_category (category_id, name)
    )`
  );
}

// GET: List all categories with their subcategories
export async function GET() {
  try {
    const pool = getPool();
    await ensureCategoryTables(pool);
    
    // Get all categories
    const [categories] = await pool.execute(
      `SELECT id, name, description, created_at, updated_at 
       FROM categories 
       WHERE deleted_at IS NULL 
       ORDER BY name ASC`
    );

    // Get all subcategories
    const [subcategories] = await pool.execute(
      `SELECT id, category_id, name, description, created_at, updated_at 
       FROM subcategories 
       WHERE deleted_at IS NULL 
       ORDER BY name ASC`
    );

    // Group subcategories by category_id
    const subcategoriesByCategory = subcategories.reduce((acc, sub) => {
      if (!acc[sub.category_id]) {
        acc[sub.category_id] = [];
      }
      acc[sub.category_id].push(sub);
      return acc;
    }, {});

    // Combine categories with their subcategories
    const categoriesWithSubcategories = categories.map(category => ({
      ...category,
      subcategories: subcategoriesByCategory[category.id] || []
    }));

    return NextResponse.json({ 
      ok: true, 
      data: {
        categories: categoriesWithSubcategories,
        subcategories: subcategories
      }
    });
  } catch (err) {
    console.error("/api/categories GET error:", err);
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}

// POST: Create new category
export async function POST(request) {
  try {
    const body = await request.json();
    const { name, description, type = 'category', category_id } = body;

    if (!name || !name.trim()) {
      return NextResponse.json({ ok: false, error: "Name is required" }, { status: 400 });
    }

    const pool = getPool();
    await ensureCategoryTables(pool);
    let result;

    if (type === 'subcategory') {
      // Create subcategory
      if (!category_id) {
        return NextResponse.json({ ok: false, error: "Category ID is required for subcategory" }, { status: 400 });
      }
      
      [result] = await pool.execute(
        `INSERT INTO subcategories (category_id, name, description, created_at, updated_at) 
         VALUES (?, ?, ?, NOW(), NOW())`,
        [category_id, name.trim(), description || null]
      );
    } else {
      // Create category
      [result] = await pool.execute(
        `INSERT INTO categories (name, description, created_at, updated_at) 
         VALUES (?, ?, NOW(), NOW())`,
        [name.trim(), description || null]
      );
    }

    return NextResponse.json({ 
      ok: true, 
      id: result.insertId,
      type: type === 'subcategory' ? 'subcategory' : 'category'
    });
  } catch (err) {
    console.error("POST /api/categories error:", err);
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}

// PUT: Update category or subcategory
export async function PUT(request) {
  try {
    const body = await request.json();
    const { id, name, description, type = 'category' } = body;

    if (!id || !name || !name.trim()) {
      return NextResponse.json({ ok: false, error: "ID and name are required" }, { status: 400 });
    }

    const pool = getPool();
    await ensureCategoryTables(pool);
    let result;

    if (type === 'subcategory') {
      // Update subcategory
      [result] = await pool.execute(
        `UPDATE subcategories 
         SET name = ?, description = ?, updated_at = NOW() 
         WHERE id = ?`,
        [name.trim(), description || null, id]
      );
    } else {
      // Update category
      [result] = await pool.execute(
        `UPDATE categories 
         SET name = ?, description = ?, updated_at = NOW() 
         WHERE id = ?`,
        [name.trim(), description || null, id]
      );
    }

    if (result.affectedRows === 0) {
      return NextResponse.json({ ok: false, error: "Category not found" }, { status: 404 });
    }

    return NextResponse.json({ ok: true, affectedRows: result.affectedRows });
  } catch (err) {
    console.error("PUT /api/categories error:", err);
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}

// DELETE: Delete category or subcategory
export async function DELETE(request) {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get("id");
    const type = url.searchParams.get("type") || 'category';

    if (!id) {
      return NextResponse.json({ ok: false, error: "ID is required" }, { status: 400 });
    }

    const pool = getPool();
    await ensureCategoryTables(pool);
    let result;

    if (type === 'subcategory') {
      // Soft delete subcategory
      [result] = await pool.execute(
        `UPDATE subcategories SET deleted_at = NOW() WHERE id = ?`,
        [id]
      );
    } else {
      // Soft delete category and all its subcategories
      await pool.execute(
        `UPDATE subcategories SET deleted_at = NOW() WHERE category_id = ?`,
        [id]
      );
      
      [result] = await pool.execute(
        `UPDATE categories SET deleted_at = NOW() WHERE id = ?`,
        [id]
      );
    }

    if (result.affectedRows === 0) {
      return NextResponse.json({ ok: false, error: "Category not found" }, { status: 404 });
    }

    return NextResponse.json({ ok: true, affectedRows: result.affectedRows });
  } catch (err) {
    console.error("/api/categories DELETE error", err);
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}
