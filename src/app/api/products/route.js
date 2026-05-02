import { NextResponse } from "next/server";
import { getPool } from "@/lib/db";
import path from "path";
import fs from "fs/promises";

export const runtime = "nodejs";

function tryParseJSON(maybeJSON) {
  if (typeof maybeJSON !== "string") return maybeJSON;
  try {
    return JSON.parse(maybeJSON);
  } catch {
    return maybeJSON;
  }
}

function normalizeImagesToArray(imagesIn) {
  let imgs = tryParseJSON(imagesIn);
  if (!imgs) return [];
  if (typeof imgs === "string") {
    return imgs.trim() ? [imgs.trim()] : [];
  }
  if (!Array.isArray(imgs)) return [];
  return imgs
    .flat(5)
    .filter((s) => typeof s === "string" && s.trim())
    .map((s) => s.trim());
}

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

// GET: List products or fetch by id
export async function GET(request) {
    try {
      const pool = getPool();

      const url = request ? new URL(request.url) : null;
      const id = url ? url.searchParams.get("id") : null;

      if (id) {
        const [rows] = await pool.execute(
          `SELECT 
            id, title, model, discount, category, subcategory, 
            description, specifications, images, price, 
            created_at, updated_at, deleted_at 
           FROM products 
           WHERE deleted_at IS NULL AND id = ?
           LIMIT 1`,
          [id]
        );

        if (!rows || rows.length === 0) {
          return NextResponse.json({ ok: false, error: "Product not found" }, { status: 404 });
        }

        const product = rows[0];
        const images = normalizeImagesToArray(product.images);

        return NextResponse.json({ ok: true, data: { ...product, images } });
      }

      const [rows] = await pool.execute(
        `SELECT 
          id, title, model, discount, category, subcategory, 
          description, specifications, images, price, 
          created_at, updated_at, deleted_at 
         FROM products 
         WHERE deleted_at IS NULL 
         ORDER BY id DESC`
      );

      // 🧩 Parse JSON fields before sending
      const products = rows.map((product) => {
        const images = normalizeImagesToArray(product.images);
       
        return { ...product, images };
      });

      return NextResponse.json({ ok: true, data: products });
    } catch (err) {
      console.error("/api/products GET error:", err);
      // In development, surface the actual message to speed up debugging
      const message = process.env.NODE_ENV === 'production' ? 'Server error' : (err?.message || 'Server error');
      return NextResponse.json({ ok: false, error: message }, { status: 500 });
    }
  }

export async function POST(request) {
	try {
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

	//   if (specifications && specifications.trim() !== "") {
	// 	try {
	// 	  JSON.parse(specifications);
	// 	} catch {
	// 	  specifications = JSON.stringify({ details: specifications });
	// 	}
	//   } else {
	// 	specifications = null;
	//   }
  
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
  
	  return NextResponse.json({ ok: true, id: result.insertId });
	} catch (err) {
	  console.error("POST /api/products error:", err);
	  return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
	}
  }
  
  export async function PUT(request) {
	try {
	  const contentType = request.headers.get("content-type") || "";
      let id, title, model, discount, category, subcategory, description, specifications, images, price;
  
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

		console.log("PUT request data:", { id, title, model, discount, category, subcategory, description, specifications, price });

        // ✅ Handle updated images
        const newUploads = await saveUploadedFiles(form, "products");
        const oldImages = form.get("existingImages");
        const oldFlat = normalizeImagesToArray(oldImages);
        if (newUploads.length) {
          const allImages = [...oldFlat, ...newUploads];
          images = JSON.stringify(allImages);
        } else {
          images = oldFlat.length ? JSON.stringify(oldFlat) : null;
        }
      } else {
		const body = await request.json();
        ({ id, title, model, discount, category, subcategory, description, specifications, images, price, status } = body || {});
		if (Array.isArray(images)) images = JSON.stringify(images);
	  }

      // removed status toggle path; table has no status column

	//   if (specifications && specifications.trim() !== "") {
	// 	try {
	// 	  JSON.parse(specifications);
	// 	} catch {
	// 	  specifications = JSON.stringify({ details: specifications });
	// 	}
	//   } else {
	// 	specifications = null;
	//   }
  
	  if (!id || !title || price === undefined || price === null) {
		console.log("Validation failed:", { id, title, price });
		return NextResponse.json({ ok: false, error: "id, title and price are required" }, { status: 400 });
	  }
  
	  const pool = getPool();
	  
	  console.log("About to execute UPDATE with params:", {
		title, model, discount, category, subcategory, description, specifications, images, price, id
	  });
	  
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
  
	  console.log("Update result:", result);
	  
	  if (result.affectedRows === 0) {
		console.log("No rows were updated - product might not exist");
		return NextResponse.json({ ok: false, error: "Product not found or no changes made" }, { status: 404 });
	  }
	  
	  return NextResponse.json({ ok: true, affectedRows: result.affectedRows });
	} catch (err) {
	  console.error("PUT /api/products error:", err);
	  return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
	}
  }

// DELETE: Delete product
export async function DELETE(request) {
	try {
	  const url = new URL(request.url);
	  const id = url.searchParams.get("id");
  
	  if (!id) {
		return NextResponse.json({ ok: false, error: "Product id is required" }, { status: 400 });
	  }
  
	  const pool = getPool();
	  await pool.execute(`UPDATE products SET deleted_at = NOW() WHERE id = ?`, [id]);
  
	  return NextResponse.json({ ok: true });
	} catch (err) {
	  console.error("/api/products DELETE error", err);
	  return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
	}
  }
  
