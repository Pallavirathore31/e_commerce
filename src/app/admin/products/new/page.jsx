"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useFormik } from "formik";
import * as Yup from "yup";
import Swal from "sweetalert2";
import { useCategories } from "@/hooks/useCategories";

export default function AdminProductNew() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get("edit");
  const { categories, loading: categoriesLoading, getSubcategoriesByCategory } = useCategories();

  // --- NEW: local state for existing images & removals
  const [existingImages, setExistingImages] = useState([]);      // array of strings (paths)
  const [removedExisting, setRemovedExisting] = useState([]);     // array of strings (paths user removed)
  const [newPreviews, setNewPreviews] = useState([]);             // object URLs for newly selected files

  const formik = useFormik({
    initialValues: {
      title: "",
      model: "",
      discount: "",
      category: "",
      subcategory: "",
      description: "",
      specifications: "",
      images: [],               // <-- IMPORTANT: array, not string
      price: "",
    },
    validationSchema: Yup.object({
      title: Yup.string().min(2, "Name must be at least 2 characters").required("Product name is required"),
      model: Yup.string(),
      discount: Yup.number().typeError("Discount must be a number").min(0).max(100),
      category: Yup.string(),
      subcategory: Yup.string(),
      description: Yup.string(),
      specifications: Yup.string(),
      price: Yup.number().typeError("Price must be a number").min(0, "Price must be >= 0").required("Price is required"),
    }),
    onSubmit: async (values) => {
      try {
        const method = editId ? "PUT" : "POST";
        const formData = new FormData();

        if (editId) formData.append("id", editId);
        formData.append("title", values.title);
        formData.append("model", values.model);
        if (values.discount !== "") formData.append("discount", String(values.discount));
        formData.append("category", values.category);
        formData.append("subcategory", values.subcategory);
        formData.append("description", values.description);
        formData.append("specifications", values.specifications);
        formData.append("price", String(values.price));

        // Append new files
        if (Array.isArray(values.images) && values.images.length) {
          for (const file of values.images) formData.append("images", file);
        }

        // --- IMPORTANT: preserve existing images minus removed ones
        if (editId) {
          const kept = existingImages.filter((p) => !removedExisting.includes(p));
          formData.append("existingImages", JSON.stringify(kept));
        }

        const res = await fetch("/api/products", { method, body: formData });
        const data = await res.json();

        if (!res.ok || !data.ok) {
          await Swal.fire({
            title: "Error!",
            text: data.error || "Failed to save product",
            icon: "error",
            customClass: { popup: "swal2-popup-custom" },
          });
          return;
        }

        await Swal.fire({
          title: editId ? "Updated!" : "Created!",
          text: editId ? "Product has been updated successfully!" : "Product has been created successfully!",
          icon: "success",
          timer: 2000,
          showConfirmButton: false,
          customClass: { popup: "swal2-popup-custom" },
        });

        router.push("/admin/products");
      } catch (err) {
        console.error("Error saving product:", err);
        await Swal.fire({
          title: "Error!",
          text: "Error saving product",
          icon: "error",
          customClass: { popup: "swal2-popup-custom" },
        });
      }
    },
  });

  // --- Load existing product (for edit)
  useEffect(() => {
    if (!editId) return;

    (async () => {
      try {
        // If you have a single-item API, prefer /api/products?id=${editId}
        const res = await fetch(`/api/products?id=${editId}`);
        const json = await res.json();
        if (!res.ok || !json.ok) throw new Error(json.error || "Failed to load product");

        const product = Array.isArray(json.data) ? json.data.find((p) => String(p.id) === String(editId)) : json.data;
        if (!product) throw new Error("Product not found");

        // Parse images from API (string or array)
        let imgs = [];
        if (Array.isArray(product.images)) {
          imgs = product.images;
        } else if (typeof product.images === "string") {
          try {
            const parsed = JSON.parse(product.images);
            imgs = Array.isArray(parsed) ? parsed : [];
          } catch {
            imgs = [];
          }
        }

        setExistingImages(imgs || []);
        setRemovedExisting([]);
        setNewPreviews([]);

        formik.setValues({
          title: product.title || "",
          model: product.model || "",
          discount: product.discount ?? "",
          category: product.category || "",
          subcategory: product.subcategory || "",
          description: product.description || "",
          specifications: product.specifications || "",
          images: [],                 // keep empty; new files will go here
          price: product.price || "",
        });
      } catch (e) {
        await Swal.fire({
          title: "Error!",
          text: e.message,
          icon: "error",
          customClass: { popup: "swal2-popup-custom" },
        });
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editId]);

  // --- Helper: build absolute/serving URL if needed
  const imgSrc = (p) => {
    return p;
  };

  return (
    <div className="h-full bg-gray-50">
      <div className="p-6 lg:p-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              {editId ? "Edit Product" : "Add New Product"}
            </h1>
            <p className="mt-2 text-gray-600">
              {editId ? "Update product information and settings" : "Create a new product for your store"}
            </p>
          </div>
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Products
          </Link>
        </div>

        <form onSubmit={formik.handleSubmit} className="space-y-8 rounded-xl border border-gray-200 bg-white p-8">
          {/* Basic Information */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">Basic Information</h3>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Title */}
              <div className="lg:col-span-2">
                <label className="mb-2 block text-sm font-medium text-gray-700">Product Name *</label>
                <input
                  type="text"
                  name="title"
                  {...formik.getFieldProps("title")}
                  className={`block w-full rounded-lg border px-4 py-3 text-sm shadow-sm focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-colors ${
                    formik.touched.title && formik.errors.title ? "border-red-400" : "border-gray-300"
                  }`}
                  placeholder="Enter product name"
                />
                {formik.touched.title && formik.errors.title && (
                  <p className="mt-2 text-sm text-red-600">{formik.errors.title}</p>
                )}
              </div>

              {/* Model */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">Model</label>
                <input
                  type="text"
                  name="model"
                  {...formik.getFieldProps("model")}
                  className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-sm shadow-sm focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-colors"
                  placeholder="Product model"
                />
              </div>

              {/* Price */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">Price (USD) *</label>
                <input
                  type="number"
                  name="price"
                  min="0"
                  step="0.01"
                  {...formik.getFieldProps("price")}
                  className={`block w-full rounded-lg border px-4 py-3 text-sm shadow-sm focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-colors ${
                    formik.touched.price && formik.errors.price ? "border-red-400" : "border-gray-300"
                  }`}
                  placeholder="0.00"
                />
                {formik.touched.price && formik.errors.price && (
                  <p className="mt-2 text-sm text-red-600">{formik.errors.price}</p>
                )}
              </div>

              {/* Discount */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">Discount %</label>
                <input
                  type="number"
                  name="discount"
                  min="0"
                  max="100"
                  step="1"
                  {...formik.getFieldProps("discount")}
                  className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-sm shadow-sm focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-colors"
                  placeholder="0"
                />
              </div>

              {/* Category */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">Category</label>
                <select
                  name="category"
                  {...formik.getFieldProps("category")}
                  className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-sm shadow-sm focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-colors"
                  onChange={(e) => {
                    formik.setFieldValue("category", e.target.value);
                    formik.setFieldValue("subcategory", "");
                  }}
                >
                  <option value="">Select Category</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.name}>
                      {category.name}
                    </option>
                  ))}
                </select>
                {categoriesLoading && <p className="mt-1 text-xs text-gray-500">Loading categories...</p>}
              </div>

              {/* Subcategory */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">Subcategory</label>
                <select
                  name="subcategory"
                  {...formik.getFieldProps("subcategory")}
                  className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-sm shadow-sm focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-colors"
                  disabled={!formik.values.category}
                >
                  <option value="">Select Subcategory</option>
                  {formik.values.category &&
                    getSubcategoriesByCategory(
                      categories.find((cat) => cat.name === formik.values.category)?.id
                    ).map((subcategory) => (
                      <option key={subcategory.id} value={subcategory.name}>
                        {subcategory.name}
                      </option>
                    ))}
                </select>
                {!formik.values.category && (
                  <p className="mt-1 text-xs text-gray-500">Please select a category first</p>
                )}
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Product Images</h3>

            {/* Existing images (edit mode) */}
            {editId && existingImages.length > 0 && (
              <div>
                <p className="mb-2 text-sm text-gray-700">Existing Images</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {existingImages.map((p, idx) => {
                    const isRemoved = removedExisting.includes(p);
                    return (
                      <div key={idx} className="relative group rounded-lg overflow-hidden border border-gray-200">
                        <img
                          src={imgSrc(p)}
                          alt={`Existing ${idx + 1}`}
                          className={`h-32 w-full object-cover ${isRemoved ? "opacity-40" : ""}`}
                        />

                        <button
                          type="button"
                          onClick={() => {
                            setRemovedExisting((cur) =>
                              cur.includes(p) ? cur.filter((x) => x !== p) : [...cur, p]
                            );
                          }}
                          className={`absolute top-2 right-2 rounded-md px-2 py-1 text-xs font-medium shadow-sm transition
                            ${isRemoved ? "bg-yellow-500 text-white" : "bg-white/90 text-gray-700 hover:bg-white"}
                          `}
                          title={isRemoved ? "Undo remove" : "Remove this image"}
                        >
                          {isRemoved ? "Undo" : "Remove"}
                        </button>
                      </div>
                    );
                  })}
                </div>
                {removedExisting.length > 0 && (
                  <p className="mt-2 text-xs text-amber-600">
                    {removedExisting.length} image(s) will be removed on save.
                  </p>
                )}
              </div>
            )}

            {/* Upload new */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Upload Images</label>
              <input
                type="file"
                name="images"
                multiple
                accept="image/*"
                onChange={(e) => {
                  const files = Array.from(e.currentTarget.files || []);
                  formik.setFieldValue("images", files);

                  // build previews
                  const urls = files.map((f) => URL.createObjectURL(f));
                  setNewPreviews(urls);
                }}
                className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-sm shadow-sm focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-colors"
              />

              {/* New file previews */}
              {newPreviews.length > 0 && (
                <>
                  <p className="mt-2 text-sm text-gray-600">{newPreviews.length} new file(s) selected</p>
                  <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {newPreviews.map((src, i) => (
                      <div key={i} className="rounded-lg overflow-hidden border border-gray-200">
                        <img src={src} alt={`New ${i + 1}`} className="h-32 w-full object-cover" />
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Product Description</h3>
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Description</label>
              <textarea
                name="description"
                rows={6}
                {...formik.getFieldProps("description")}
                className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-sm shadow-sm focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-colors"
                placeholder="Describe your product..."
              />
            </div>
          </div>

          {/* Specifications */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Specifications</h3>
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Technical Specifications</label>
              <textarea
                name="specifications"
                rows={6}
                {...formik.getFieldProps("specifications")}
                className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-sm shadow-sm focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-colors"
                placeholder="Enter technical specifications..."
              />
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-end pt-6 border-t border-gray-200">
            <button
              type="submit"
              disabled={formik.isSubmitting}
              className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-8 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:from-purple-700 hover:to-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 disabled:opacity-60"
            >
              {formik.isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Saving...
                </>
              ) : (
                <>{editId ? "Update Product" : "Create Product"}</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
