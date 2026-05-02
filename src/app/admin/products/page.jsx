"use client";
import React from "react";
import Link from "next/link";
import { Plus, Edit, Trash2 } from "lucide-react";
import Swal from "sweetalert2";

export default function AdminProducts() {
  const [loading, setLoading] = React.useState(true);
  const [items, setItems] = React.useState([]);
  const [error, setError] = React.useState("");
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState("");
  const [minPrice, setMinPrice] = React.useState("");
  const [maxPrice, setMaxPrice] = React.useState("");

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/products", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Failed to load products");
      setItems(data.data || []);
    } catch (e) {
      setError(e.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',
      customClass: {
        popup: 'swal2-popup-custom',
        confirmButton: 'swal2-confirm-button-custom',
        cancelButton: 'swal2-cancel-button-custom'
      }
    });

    if (!result.isConfirmed) return;

    try {
      const res = await fetch(`/api/products?id=${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Failed to delete");
      
      await Swal.fire({
        title: 'Deleted!',
        text: 'Product has been deleted successfully.',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false,
        customClass: {
          popup: 'swal2-popup-custom'
        }
      });
      
      fetchProducts(); // refresh the product list
    } catch (e) {
      await Swal.fire({
        title: 'Error!',
        text: e.message || "Error deleting product",
        icon: 'error',
        customClass: {
          popup: 'swal2-popup-custom'
        }
      });
    }
  };


  const filteredItems = items.filter((p) => {
    const q = query.trim().toLowerCase();
    const matchesQuery = !q || String(p.id).includes(q) || (p.title || "").toLowerCase().includes(q);
    const price = Number(p.price || 0);
    const minOk = !minPrice || price >= Number(minPrice);
    const maxOk = !maxPrice || price <= Number(maxPrice);
    const categoryOk = !category || (p.category || "") === category;
    return matchesQuery && minOk && maxOk && categoryOk;
  });

  return (
    <div className="h-full bg-gray-50">
      <div className="p-6 lg:p-8">
        <div className="flex items-center justify-between gap-3 mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Products</h1>
            <p className="mt-2 text-gray-600">Manage your product inventory and listings</p>
          </div>
          <Link
            href="/admin/products/new"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:from-purple-700 hover:to-indigo-700 transition-all"
          >
            <Plus size={18} />
            Add Product
          </Link>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Search</label>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Product name or ID"
                className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-sm shadow-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-colors"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Category</label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Category"
                className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-sm shadow-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-colors"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Min Price</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-sm shadow-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-colors"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Max Price</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-sm shadow-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Product List</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Product</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Price</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Category</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {loading ? (
                  <tr>
                    <td className="px-6 py-12 text-center text-sm text-gray-500" colSpan={4}>
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                        <span className="ml-3">Loading products...</span>
                      </div>
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td className="px-6 py-12 text-center text-sm text-red-600" colSpan={4}>
                      <div className="flex items-center justify-center">
                        <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {error}
                      </div>
                    </td>
                  </tr>
                ) : filteredItems.length === 0 ? (
                  <tr>
                    <td className="px-6 py-12 text-center text-sm text-gray-500" colSpan={4}>
                      <div className="flex flex-col items-center">
                        <svg className="w-12 h-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                        <p className="text-lg font-medium text-gray-900 mb-2">No products found</p>
                        <p className="text-gray-500">Get started by adding your first product.</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredItems.map((p) => (
                    <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <div className="relative h-12 w-12 overflow-hidden rounded-lg border border-gray-200 bg-gray-100">
                          {(() => {
                            const imgs = Array.isArray(p.images)
                              ? p.images.flat(5).filter((s) => typeof s === 'string' && s.trim())
                              : (typeof p.images === 'string' && p.images.trim() ? [p.images.trim()] : []);
                            return imgs.length > 0 ? (
                              <img
                                src={imgs[0]}
                                alt={p.title}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="h-full w-full flex items-center justify-center text-gray-400 text-xs">
                                No Image
                              </div>
                            );
                          })()}
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-gray-900">{p.title}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                        Rs.{Number(p.price || 0).toFixed(2)}
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-800">
                          {p.category || "Uncategorized"}
                        </span>
                      </td>
                      
                      <td className="px-6 py-4 text-right">
                        <div className="flex gap-2 justify-end">
                          <Link
                            href={`/admin/products/new?edit=${p.id}`}
                            className="inline-flex items-center gap-1 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-700 shadow-sm hover:bg-gray-50 transition-colors"
                          >
                            <Edit size={14} /> Edit
                          </Link>
                          <button
                            onClick={() => handleDelete(p.id)}
                            className="inline-flex items-center gap-1 rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-xs font-medium text-red-700 shadow-sm hover:bg-red-100 transition-colors"
                          >
                            <Trash2 size={14} /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
