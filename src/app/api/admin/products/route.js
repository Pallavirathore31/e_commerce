import { NextResponse } from "next/server";
import { getPool } from "@/lib/db";
import { withAdminAuth } from "@/lib/authMiddleware";
import path from "path";
import fs from "fs/promises";

export const runtime = "nodejs";

async function ensureDir(dirPath) {
  try {
    await fs.mkdir(dirPath, { recursive: true });
  } catch (_) {}
}

async function saveUploadedFiles(formData, subfolder = "products") {
  const savedPaths = [];
  const files = formData.getAll("images");
  if (!files || files.length === 0) return savedPaths;

  const uploadRoot = path.join(process.cwd(), "public", "uploads", subfolder);
  await ensureDir(uploadRoot);

  for (const file of files) {
    if (!(file && typeof file === "object" && "arrayBuffer" in file)) continue;
    const bytes = Buffer.from(await file.arrayBuffer());
    const ext = (file.name || "").split(".").pop() || "bin";
    const fname = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const dest = path.join(uploadRoot, fname);
    await fs.writeFile(dest, bytes);
    const publicPath = `/uploads/${subfolder}/${fname}`;
    savedPaths.push(publicPath);
  }
  return savedPaths;
}

// Protected GET: List products (admin only)
async function protectedGET(request) {
  try {
    const { user } = request; // Access authenticated user
    const pool = getPool();

    const url = request ? new URL(request.url) : null;
    const id = url ? url.searchParams.get("id") : null;

    if (id) {
      const [rows] = await pool.execute(
        `SELECT 
          id, title, model, discount, category, subcategory, 
          description, specifications, images, price, 
          created_at, updated_at, deleted_at, status 
         FROM products 
         WHERE deleted_at IS NULL AND id = ?
         LIMIT 1`,
        [id]
      );

      if (!rows || rows.length === 0) {
        return NextResponse.json({ ok: false, error: "Product not found" }, { status: 404 });
      }

      const product = rows[0];
      let images = [];
      let specifications = {};
      try { if (product.images) images = JSON.parse(product.images); } catch { images = [product.images]; }
      try { if (product.specifications) specifications = JSON.parse(product.specifications); } catch { specifications = { details: product.specifications }; }

      return NextResponse.json({ 
        ok: true, 
        data: { ...product, images, specifications },
        requestedBy: user.email 
      });
    }

    const [rows] = await pool.execute(
      `SELECT 
        id, title, model, discount, category, subcategory, 
        description, specifications, images, price, 
        created_at, updated_at, deleted_at, status 
       FROM products 
       WHERE deleted_at IS NULL 
       ORDER BY id DESC`
    );

    const products = rows.map((product) => {
      let images = [];
      let specifications = {};
      try { if (product.images) images = JSON.parse(product.images); } catch { images = [product.images]; }
      try { if (product.specifications) specifications = JSON.parse(product.specifications); } catch { specifications = { details: product.specifications }; }
      return { ...product, images, specifications };
    });

    return NextResponse.json({ 
      ok: true, 
      data: products,
      requestedBy: user.email,
      totalCount: products.length
    });
  } catch (err) {
    console.error("/api/admin/products GET error:", err);
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}

// Protected POST: Create product (admin only)
async function protectedPOST(request) {
  try {
    const { user } = request; // Access authenticated user
    const contentType = request.headers.get("content-type") || "";
    let title, model, discount, category, subcategory, description, specifications, images, price;

    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      title = form.get("title");
      model = form.get("model");
      discount = form.get("discount");
      category = form.get("category");
      subcategory = form.get("subcategory");
      description = form.get("description");
      specifications = form.get("specifications");
      price = form.get("price");

      const uploadedFiles = await saveUploadedFiles(form, "products");
      images = uploadedFiles.length ? JSON.stringify(uploadedFiles) : null;
    } else {
      const body = await request.json();
      ({ title, model, discount, category, subcategory, description, specifications, images, price } = body || {});
      if (Array.isArray(images)) images = JSON.stringify(images);
    }

    if (specifications && specifications.trim() !== "") {
      try {
        JSON.parse(specifications);
      } catch {
        specifications = JSON.stringify({ details: specifications });
      }
    } else {
      specifications = null;
    }

    if (!title || price === undefined || price === null) {
      return NextResponse.json({ ok: false, error: "title and price are required" }, { status: 400 });
    }

    const pool = getPool();
    const [result] = await pool.execute(
      `INSERT INTO products 
        (title, model, discount, category, subcategory, description, specifications, images, price, created_at, updated_at) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
      [
        title,
        model || null,
        discount ? Number(discount) : null,
        category || null,
        subcategory || null,
        description || null,
        specifications || null,
        images,
        Number(price),
      ]
    );

    return NextResponse.json({ 
      ok: true, 
      id: result.insertId,
      createdBy: user.email,
      message: "Product created successfully"
    });
  } catch (err) {
    console.error("POST /api/admin/products error:", err);
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}

// Protected PUT: Update product (admin only)
async function protectedPUT(request) {
  try {
    const { user } = request; // Access authenticated user
    const contentType = request.headers.get("content-type") || "";
    let id, title, model, discount, category, subcategory, description, specifications, images, price, status;

    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      id = form.get("id");
      title = form.get("title");
      model = form.get("model");
      discount = form.get("discount");
      category = form.get("category");
      subcategory = form.get("subcategory");
      description = form.get("description");
      specifications = form.get("specifications");
      price = form.get("price");

      const newUploads = await saveUploadedFiles(form, "products");
      const oldImages = form.get("existingImages"); 
      if (newUploads.length) {
        const allImages = oldImages ? [...JSON.parse(oldImages), ...newUploads] : newUploads;
        images = JSON.stringify(allImages);
      } else {
        images = oldImages || null;
      }
    } else {
      const body = await request.json();
      ({ id, title, model, discount, category, subcategory, description, specifications, images, price, status } = body || {});
      if (Array.isArray(images)) images = JSON.stringify(images);
    }

    // Support partial toggle update with only id and status
    if (id && (status === 0 || status === 1 || status === true || status === false)) {
      const normalized = (status === 1 || status === true) ? 1 : 0;
      const pool = getPool();
      const [result] = await pool.execute(
        `UPDATE products SET status = ?, updated_at = NOW() WHERE id = ?`,
        [normalized, id]
      );
      if (result.affectedRows === 0) {
        return NextResponse.json({ ok: false, error: "Product not found" }, { status: 404 });
      }
      return NextResponse.json({ 
        ok: true, 
        affectedRows: result.affectedRows,
        updatedBy: user.email
      });
    }

    if (specifications && specifications.trim() !== "") {
      try {
        JSON.parse(specifications);
      } catch {
        specifications = JSON.stringify({ details: specifications });
      }
    } else {
      specifications = null;
    }

    if (!id || !title || price === undefined || price === null) {
      return NextResponse.json({ ok: false, error: "id, title and price are required" }, { status: 400 });
    }

    const pool = getPool();
    const [result] = await pool.execute(
      `UPDATE products 
       SET title = ?, model = ?, discount = ?, category = ?, subcategory = ?, description = ?, specifications = ?, images = ?, price = ?, updated_at = NOW()
       WHERE id = ?`,
      [
        title,
        model || null,
        discount ? Number(discount) : null,
        category || null,
        subcategory || null,
        description || null,
        specifications || null,
        images,
        Number(price),
        id,
      ]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json({ ok: false, error: "Product not found or no changes made" }, { status: 404 });
    }

    return NextResponse.json({ 
      ok: true, 
      affectedRows: result.affectedRows,
      updatedBy: user.email,
      message: "Product updated successfully"
    });
  } catch (err) {
    console.error("PUT /api/admin/products error:", err);
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}

// Protected DELETE: Delete product (admin only)
async function protectedDELETE(request) {
  try {
    const { user } = request; // Access authenticated user
    const url = new URL(request.url);
    const id = url.searchParams.get("id");

    if (!id) {
      return NextResponse.json({ ok: false, error: "Product id is required" }, { status: 400 });
    }

    const pool = getPool();
    await pool.execute(`UPDATE products SET deleted_at = NOW() WHERE id = ?`, [id]);

    return NextResponse.json({ 
      ok: true,
      deletedBy: user.email,
      message: "Product deleted successfully"
    });
  } catch (err) {
    console.error("/api/admin/products DELETE error", err);
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}

// Export with authentication middleware
export const GET = withAdminAuth(protectedGET);
export const POST = withAdminAuth(protectedPOST);
export const PUT = withAdminAuth(protectedPUT);
export const DELETE = withAdminAuth(protectedDELETE);
