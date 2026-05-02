"use client";
import { create } from "zustand";
import tokenManager from "@/lib/tokenManager";

export const useAuthStore = create((set, get) => ({
  loading: false,
  error: "",
  isAuthed: false,
  token: "",
  user: null, 
  products: [],
  productsLoading: false,
  productsError: "",
  productSaveLoading: false,
  productSaveError: "",
  productDeleteLoading: false,
  productDeleteError: "",
  partnerApplications: [],
  partnerApplicationsLoading: false,
  partnerApplicationsErronr: "",
  partnerApplicationsError: "",
  partnerApplyLoading: false,
  partnerApplyError: "",
  enquirySubmitLoading: false,
  enquirySubmitError: "",

  async login({ email, password }) {
    try {
      set({ loading: true, error: "" });
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        const msg = data?.error || "Login failed";
        set({ error: msg, loading: false, isAuthed: false, token: "", user: null });
        return false;
      }

      const data = await res.json();
      const token = data?.token || "";
      const refreshToken = data?.refreshToken || "";
      const expiresIn = data?.expiresIn || 8 * 60 * 60;
      const userData = data?.user || { email };

      // Store tokens securely
      const tokenData = {
        token,
        refreshToken,
        user: userData,
        expiresIn
      };

      const stored = await tokenManager.storeTokens(tokenData);
      if (!stored) {
        console.warn("Failed to store tokens securely");
      }

      // Update store state
      set({
        loading: false,
        error: "",
        isAuthed: true,
        token,
        user: userData,
      });

      return true;
    } catch (e) {
      set({
        loading: false,
        error: "Network error",
        isAuthed: false,
        token: "",
        user: null,
      });
      return false;
    }
  },

  // Create a new product
  async createProduct(payload = {}) {
    try {
      set({ productSaveLoading: true, productSaveError: "" });

      const hasFiles = Array.isArray(payload.images) && payload.images.some((f) => typeof f === "object" && f);
      let options;

      if (hasFiles) {
        const form = new FormData();
        if (payload.title != null) form.append("title", String(payload.title));
        if (payload.model != null) form.append("model", String(payload.model));
        if (payload.discount !== undefined && payload.discount !== "") form.append("discount", String(payload.discount));
        if (payload.category != null) form.append("category", String(payload.category));
        if (payload.subcategory != null) form.append("subcategory", String(payload.subcategory));
        if (payload.description != null) form.append("description", String(payload.description));
        if (payload.specifications != null) {
          const specs = typeof payload.specifications === "string" ? payload.specifications : JSON.stringify(payload.specifications);
          form.append("specifications", specs);
        }
        if (payload.price != null) form.append("price", String(payload.price));
        for (const file of payload.images) if (file) form.append("images", file);
        options = { method: "POST", body: form };
      } else {
        options = {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: payload.title,
            model: payload.model,
            discount: payload.discount,
            category: payload.category,
            subcategory: payload.subcategory,
            description: payload.description,
            specifications: payload.specifications,
            images: payload.images,
            price: payload.price,
          }),
        };
      }

      const res = await fetch("/api/products", options);
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) {
        const msg = data?.error || "Failed to create product";
        set({ productSaveLoading: false, productSaveError: msg });
        return { ok: false, error: msg };
      }
      await get().fetchProducts();
      set({ productSaveLoading: false, productSaveError: "" });
      return { ok: true, id: data?.id };
    } catch (_) {
      set({ productSaveLoading: false, productSaveError: "Network error" });
      return { ok: false, error: "Network error" };
    }
  },

  // Update product (supports image replace, append, remove)
  async updateProduct(payload = {}) {
    try {
      set({ productSaveLoading: true, productSaveError: "" });

      const { id } = payload || {};
      if (!id) {
        set({ productSaveLoading: false, productSaveError: "Product id is required" });
        return { ok: false, error: "Product id is required" };
      }

      const hasFiles = Array.isArray(payload.images) && payload.images.some((f) => typeof f === "object" && f);
      let options;

      if (hasFiles) {
        const form = new FormData();
        form.append("id", String(id));
        if (payload.title != null) form.append("title", String(payload.title));
        if (payload.model != null) form.append("model", String(payload.model));
        if (payload.discount !== undefined && payload.discount !== "") form.append("discount", String(payload.discount));
        if (payload.category != null) form.append("category", String(payload.category));
        if (payload.subcategory != null) form.append("subcategory", String(payload.subcategory));
        if (payload.description != null) form.append("description", String(payload.description));
        if (payload.specifications != null) {
          const specs = typeof payload.specifications === "string" ? payload.specifications : JSON.stringify(payload.specifications);
          form.append("specifications", specs);
        }
        if (payload.price != null) form.append("price", String(payload.price));

        // Replace images entirely by passing a JSON string in "images"
        if (Array.isArray(payload.replaceImages)) {
          form.append("images", JSON.stringify(payload.replaceImages));
        } else {
          // Otherwise, send new files and optionally existingImages + removeImages
          for (const file of payload.images) if (file) form.append("images", file);
          if (Array.isArray(payload.existingImages)) {
            form.append("existingImages", JSON.stringify(payload.existingImages));
          }
          if (Array.isArray(payload.removeImages) && payload.removeImages.length) {
            form.append("removeImages", JSON.stringify(payload.removeImages));
          }
        }

        options = { method: "PUT", body: form };
      } else {
        // JSON mode: can send images (array or string), or append/remove arrays
        const body = {
          id,
          title: payload.title,
          model: payload.model,
          discount: payload.discount,
          category: payload.category,
          subcategory: payload.subcategory,
          description: payload.description,
          specifications: payload.specifications,
          price: payload.price,
          appendImages: payload.appendImages,
          removeImages: payload.removeImages,
        };
        // Only include images if we are actually replacing (non-empty array or a string)
        const imgs = payload.images;
        const hasReplacement = (Array.isArray(imgs) && imgs.length > 0) || typeof imgs === "string";
        if (hasReplacement) {
          body.images = imgs;
        }
        options = {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        };
      }

      const res = await fetch(`/api/products?id=${encodeURIComponent(id)}`, options);
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) {
        const msg = data?.error || "Failed to update product";
        set({ productSaveLoading: false, productSaveError: msg });
        return { ok: false, error: msg };
      }
      await get().fetchProducts();
      set({ productSaveLoading: false, productSaveError: "" });
      return { ok: true, updated: data?.updated };
    } catch (_) {
      set({ productSaveLoading: false, productSaveError: "Network error" });
      return { ok: false, error: "Network error" };
    }
  },

  // Delete product (soft delete)
  async deleteProduct(id) {
    try {
      set({ productDeleteLoading: true, productDeleteError: "" });
      const res = await fetch(`/api/products?id=${encodeURIComponent(id)}`, { method: "DELETE" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) {
        const msg = data?.error || "Failed to delete product";
        set({ productDeleteLoading: false, productDeleteError: msg });
        return { ok: false, error: msg };
      }
      await get().fetchProducts();
      set({ productDeleteLoading: false, productDeleteError: "" });
      return { ok: true };
    } catch (_) {
      set({ productDeleteLoading: false, productDeleteError: "Network error" });
      return { ok: false, error: "Network error" };
    }
  },

  // ✅ Fetch products from API and normalize JSON fields
  async fetchProducts() {
    try {
      set({ productsLoading: true, productsError: "" });
      const res = await fetch("/api/products", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        const msg = data?.error || "Failed to load products";
        set({ productsLoading: false, productsError: msg, products: [] });
        return false;
      }

      const data = await res.json();
      const apiProducts = Array.isArray(data?.data) ? data.data : [];
      const normalized = apiProducts.map((p) => {
        let images = [];
        if (Array.isArray(p.images)) images = p.images;
        else if (typeof p.images === "string" && p.images.trim()) {
          try { images = JSON.parse(p.images); } catch { images = [p.images]; }
        }

        const price = typeof p.price === "string" ? p.price : String(p.price ?? "");

        return { ...p, images, price };
      });

      set({ products: normalized, productsLoading: false, productsError: "" });
      return true;
    } catch (e) {
      set({ productsLoading: false, productsError: "Network error", products: [] });
      return false;
    }
  },

  async restoreSession() {
    try {
      const tokens = await tokenManager.getTokens();
      if (tokens && !tokenManager.isTokenExpired(tokens.expiryTime)) {
        set({ 
          isAuthed: true, 
          token: tokens.token, 
          user: tokens.user 
        });
        return true;
      } else if (tokens) {
        try {
          const newTokenData = await tokenManager.refreshToken(tokens.refreshToken);
          if (newTokenData) {
            await tokenManager.storeTokens(newTokenData);
            set({ 
              isAuthed: true, 
              token: newTokenData.token, 
              user: newTokenData.user 
            });
            return true;
          }
        } catch (error) {
          console.error('Token refresh failed during session restore:', error);
        }
      }
      
      // No valid session, clear everything
      await tokenManager.clearTokens();
      set({ isAuthed: false, token: "", user: null });
      return false;
    } catch (error) {
      console.error('Session restore failed:', error);
      set({ isAuthed: false, token: "", user: null });
      return false;
    }
  },

  async logout() {
    try {
      // Invalidate server-side auth cookies
      try {
        await fetch("/api/admin/logout", { method: "POST" });
      } catch (_) {}
      await tokenManager.clearTokens();
    } catch (error) {
      console.error('Logout cleanup failed:', error);
    }
    set({ isAuthed: false, token: "", user: null });
  },

  // Get current valid token (with automatic refresh)
  async getValidToken() {
    try {
      return await tokenManager.getValidToken();
    } catch (error) {
      console.error('Failed to get valid token:', error);
      return null;
    }
  },

  // Check if user is authenticated
  async checkAuthStatus() {
    try {
      const isAuth = await tokenManager.isAuthenticated();
      if (isAuth) {
        const tokens = await tokenManager.getTokens();
        if (tokens) {
          set({ 
            isAuthed: true, 
            token: tokens.token, 
            user: tokens.user 
          });
        }
      } else {
        set({ isAuthed: false, token: "", user: null });
      }
      return isAuth;
    } catch (error) {
      console.error('Auth status check failed:', error);
      set({ isAuthed: false, token: "", user: null });
      return false;
    }
  },

  // Fetch enquiries from API
  async fetchPartnerApplication() {
    try {
      set({ enquiriesLoading: true, enquiriesError: "" });
      const res = await fetch("/api/enquries", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        const msg = data?.error || "Failed to load enquiries";
        set({ enquiriesLoading: false, enquiriesError: msg, enquiries: [] });
        return false;
      }

      const data = await res.json();
      const list = Array.isArray(data?.data) ? data.data : [];
      set({ enquiries: list, enquiriesLoading: false, enquiriesError: "" });
      return true;
    } catch (e) {
      set({ enquiriesLoading: false, enquiriesError: "Network error", enquiries: [] });
      return false;
    }
  },

  // Fetch partner applications list
  async fetchPartnerApplications() {
    try {
      set({ partnerApplicationsLoading: true, partnerApplicationsError: "" });
      const res = await fetch("/api/partner_applications", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        const msg = data?.error || "Failed to load partner applications";
        set({ partnerApplicationsLoading: false, partnerApplicationsError: msg, partnerApplications: [] });
        return false;
      }

      const data = await res.json();
      const list = Array.isArray(data?.data) ? data.data : [];
      set({ partnerApplications: list, partnerApplicationsLoading: false, partnerApplicationsError: "" });
      return true;
    } catch (e) {
      set({ partnerApplicationsLoading: false, partnerApplicationsError: "Network error", partnerApplications: [] });
      return false;
    }
  },

  // Submit partner application
  async submitPartnerApplication(payload) {
    try {
      set({ partnerApplyLoading: true, partnerApplyError: "" });
      const res = await fetch("/api/partner_applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload || {}),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const msg = data?.error || (res.status === 409 ? "Already registered" : "Submission failed");
        set({ partnerApplyLoading: false, partnerApplyError: msg });
        return { ok: false, error: msg };
      }

      set({ partnerApplyLoading: false, partnerApplyError: "" });
      return { ok: true, id: data?.id };
    } catch (e) {
      set({ partnerApplyLoading: false, partnerApplyError: "Network error" });
      return { ok: false, error: "Network error" };
    }
  },

  // Submit general enquiry (contact form)
  async submitEnquiry(payload) {
    try {
      set({ enquirySubmitLoading: true, enquirySubmitError: "" });
      const res = await fetch("/api/enquries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload || {}),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const msg = data?.error || "Failed to submit enquiry";
        set({ enquirySubmitLoading: false, enquirySubmitError: msg });
        return { ok: false, error: msg };
      }

      set({ enquirySubmitLoading: false, enquirySubmitError: "" });
      return { ok: true, id: data?.id };
    } catch (e) {
      set({ enquirySubmitLoading: false, enquirySubmitError: "Network error" });
      return { ok: false, error: "Network error" };
    }
  },

  
}));
