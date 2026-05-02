"use client";
import React from "react";
import { Plus, Edit, Trash2, FolderOpen, Folder } from "lucide-react";
import Swal from "sweetalert2";

export default function AdminCategories() {
  const [loading, setLoading] = React.useState(true);
  const [categories, setCategories] = React.useState([]);
  const [subcategories, setSubcategories] = React.useState([]);
  const [error, setError] = React.useState("");
  const [showAddForm, setShowAddForm] = React.useState(false);
  const [editingItem, setEditingItem] = React.useState(null);
  const [formData, setFormData] = React.useState({
    name: "",
    description: "",
    type: "category",
    category_id: ""
  });

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/categories");
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Failed to load categories");
      
      setCategories(data.data.categories || []);
      setSubcategories(data.data.subcategories || []);
      setError("");
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      await Swal.fire({
        title: 'Error!',
        text: 'Name is required',
        icon: 'error',
        customClass: { popup: 'swal2-popup-custom' }
      });
      return;
    }

    if (formData.type === 'subcategory' && !formData.category_id) {
      await Swal.fire({
        title: 'Error!',
        text: 'Please select a category for subcategory',
        icon: 'error',
        customClass: { popup: 'swal2-popup-custom' }
      });
      return;
    }

    try {
      const method = editingItem ? "PUT" : "POST";
      const body = editingItem 
        ? { ...formData, id: editingItem.id }
        : formData;

      const res = await fetch("/api/categories", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Failed to save");

      await Swal.fire({
        title: editingItem ? 'Updated!' : 'Created!',
        text: `${formData.type === 'subcategory' ? 'Subcategory' : 'Category'} ${editingItem ? 'updated' : 'created'} successfully!`,
        icon: 'success',
        timer: 2000,
        showConfirmButton: false,
        customClass: { popup: 'swal2-popup-custom' }
      });

      setShowAddForm(false);
      setEditingItem(null);
      setFormData({ name: "", description: "", type: "category", category_id: "" });
      fetchCategories();
    } catch (e) {
      await Swal.fire({
        title: 'Error!',
        text: e.message,
        icon: 'error',
        customClass: { popup: 'swal2-popup-custom' }
      });
    }
  };

  const handleEdit = (item, type) => {
    setEditingItem({ ...item, type });
    setFormData({
      name: item.name,
      description: item.description || "",
      type: type,
      category_id: type === 'subcategory' ? item.category_id : ""
    });
    setShowAddForm(true);
  };

  const handleDelete = async (id, type, name) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: `You want to delete "${name}"?`,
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
      const res = await fetch(`/api/categories?id=${id}&type=${type}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Failed to delete");
      
      await Swal.fire({
        title: 'Deleted!',
        text: `${type === 'subcategory' ? 'Subcategory' : 'Category'} deleted successfully.`,
        icon: 'success',
        timer: 2000,
        showConfirmButton: false,
        customClass: { popup: 'swal2-popup-custom' }
      });
      
      fetchCategories();
    } catch (e) {
      await Swal.fire({
        title: 'Error!',
        text: e.message,
        icon: 'error',
        customClass: { popup: 'swal2-popup-custom' }
      });
    }
  };

  const resetForm = () => {
    setShowAddForm(false);
    setEditingItem(null);
    setFormData({ name: "", description: "", type: "category", category_id: "" });
  };

  return (
    <div className="h-full bg-gray-50">
      <div className="p-6 lg:p-8">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Categories</h1>
            <p className="mt-2 text-gray-600">Manage product categories and subcategories</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowAddForm(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:from-purple-700 hover:to-indigo-700 transition-all"
            >
              <Plus size={18} />
              Add Category
            </button>
            <button
              onClick={() => {
                setFormData({ name: "", description: "", type: "subcategory", category_id: "" });
                setShowAddForm(true);
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:from-green-700 hover:to-emerald-700 transition-all"
            >
              <Plus size={18} />
              Add Subcategory
            </button>
          </div>
        </div>

        {/* Add/Edit Form */}
        {showAddForm && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                {editingItem ? 'Edit' : 'Add'} {formData.type === 'subcategory' ? 'Subcategory' : 'Category'}
              </h3>
              <button
                onClick={resetForm}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Type
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                  >
                    <option value="category">Category</option>
                    <option value="subcategory">Subcategory</option>
                  </select>
                </div>

                {formData.type === 'subcategory' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Parent Category
                    </label>
                    <select
                      value={formData.category_id}
                      onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                      required
                    >
                      <option value="">Select Category</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                  placeholder={`Enter ${formData.type} name`}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                  rows={3}
                  placeholder={`Enter ${formData.type} description`}
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 text-sm font-medium text-white bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all"
                >
                  {editingItem ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Categories List */}
        <div className="space-y-6">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-600">{error}</p>
            </div>
          ) : categories.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
              <FolderOpen className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No categories found</h3>
              <p className="text-gray-500 mb-4">Get started by creating your first category.</p>
              <button
                onClick={() => setShowAddForm(true)}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:from-purple-700 hover:to-indigo-700 transition-all"
              >
                <Plus size={16} />
                Add Category
              </button>
            </div>
          ) : (
            categories.map((category) => (
              <div key={category.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                {/* Category Header */}
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-purple-100 flex items-center justify-center">
                        <Folder className="h-5 w-5 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
                        {category.description && (
                          <p className="text-sm text-gray-500 mt-1">{category.description}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEdit(category, 'category')}
                        className="inline-flex items-center gap-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 transition-colors"
                      >
                        <Edit size={14} />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(category.id, 'category', category.name)}
                        className="inline-flex items-center gap-1 rounded-lg border border-red-300 bg-white px-3 py-2 text-sm font-medium text-red-700 shadow-sm hover:bg-red-50 transition-colors"
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>

                {/* Subcategories */}
                {category.subcategories && category.subcategories.length > 0 && (
                  <div className="p-6 bg-gray-50">
                    <h4 className="text-sm font-medium text-gray-700 mb-3">Subcategories</h4>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {category.subcategories.map((subcategory) => (
                        <div key={subcategory.id} className="bg-white rounded-lg border border-gray-200 p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="h-6 w-6 rounded bg-green-100 flex items-center justify-center">
                                <Folder className="h-3 w-3 text-green-600" />
                              </div>
                              <div>
                                <p className="text-sm font-medium text-gray-900">{subcategory.name}</p>
                                {subcategory.description && (
                                  <p className="text-xs text-gray-500">{subcategory.description}</p>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => handleEdit(subcategory, 'subcategory')}
                                className="text-gray-400 hover:text-gray-600"
                              >
                                <Edit size={12} />
                              </button>
                              <button
                                onClick={() => handleDelete(subcategory.id, 'subcategory', subcategory.name)}
                                className="text-gray-400 hover:text-red-600"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Add Subcategory Button */}
                <div className="p-6 bg-gray-50 border-t border-gray-200">
                  <button
                    onClick={() => {
                      setFormData({ name: "", description: "", type: "subcategory", category_id: category.id });
                      setShowAddForm(true);
                    }}
                    className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 transition-colors"
                  >
                    <Plus size={14} />
                    Add Subcategory
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
