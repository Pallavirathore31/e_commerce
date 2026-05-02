"use client";
import { useState, useMemo, useEffect } from "react";
import { Orbitron } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import ProductModal from "@/components/ProductModal";
import { useAuthStore } from "@/store/authStore";

const orbitron = Orbitron({
  weight: ["400", "700", "900"],
  subsets: ["latin"],
});


export default function About() {
  const [activeTab, setActiveTab] = useState("All");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [showFilter, setShowFilter] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = useAuthStore((s) => s.products);
  const productsLoading = useAuthStore((s) => s.productsLoading);
  const productsError = useAuthStore((s) => s.productsError);
  const fetchProducts = useAuthStore((s) => s.fetchProducts);
  const [visibleCount, setVisibleCount] = useState(6);


  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const CATEGORIES = useMemo(() => {
    const set = new Set();
    (products || []).forEach((p) => {
      const c = (p?.category ?? "").toString().trim();
      if (c) set.add(c);
    });
    return ["All", ...Array.from(set)];
  }, [products]);

  useEffect(() => {
    setVisibleCount(6);
  }, [products, activeTab, query, sortBy]);

  const filtered = useMemo(() => {
    let list = Array.isArray(products) ? products.slice() : [];
    if (activeTab !== "All") {
      list = list.filter((p) => p.category === activeTab);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) => (p.title || "").toLowerCase().includes(q) || (p.category || "").toLowerCase().includes(q)
      );
    }
    if (sortBy === "price-asc") {
      list.sort((a, b) => Number(String(a.price ?? "").replace(/[^\d]/g, "")) - Number(String(b.price ?? "").replace(/[^\d]/g, "")));
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => Number(String(b.price ?? "").replace(/[^\d]/g, "")) - Number(String(a.price ?? "").replace(/[^\d]/g, "")));
    }
    return list;
  }, [products, activeTab, query, sortBy]);

  console.log(filtered, "filtered");

  const visible = useMemo(() => filtered.slice(0, visibleCount), [filtered, visibleCount]);

  return (
    <div>
      <Navbar />
      <main
        className="flex-grow bg-white text-gray-900 px-4 sm:px-6 py-8 sm:py-12"
        style={{
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="w-full">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-x-8">
              <div className="flex flex-col">
                <h1
                  className={`${orbitron.className} font-bold leading-tight`}
                  style={{
                    color: "#650061",
                    fontSize: "clamp(2rem, 6vw, 64.3px)",
                  }}
                >
                  Lanamai Products
                </h1>
                <p
                  className="mt-2 px-4 leading-relaxed text-base sm:text-lg md:text-[20px]"
                  style={{ color: "#650061", fontFamily: "Roboto, sans-serif" }}
                >
                  Discover our collection of intelligent home solutions—from
                  smart lighting to connected security
                </p>
                <button
                  className="mt-4 px-6 py-3 text-white font-semibold text-sm sm:text-base md:text-lg w-fit"
                  style={{
                    borderRadius: "47px",
                    background:
                      "linear-gradient(90deg, #4B0048, #650061, #4B0048)",
                    fontFamily: "Roboto, sans-serif",
                  }}
                  onClick={() => {
                    const el = document.getElementById("products");
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                >
                  Explore All Collections
                </button>
              </div>
              <img
                src="/images/product-arrow.png"
                alt="Arrow"
                className="w-24 sm:w-32 md:w-[166px] h-auto cursor-pointer"
                style={{
                  maxWidth: "166.02px",
                  maxHeight: "142.26px",
                  marginLeft: "5rem",
                }}
              />
            </div>

            <div className="p-4 bg-purple-50 rounded-xl shadow-sm w-full max-w-xs sm:max-w-md md:w-[376px] md:h-[221px] md:ml-auto md:mr-10 mt-6 md:mt-0 overflow-hidden">
              <div className="flex items-center justify-between gap-3 sm:gap-6 p-3 min-w-0">
                <h2
                  className="font-extrabold flex-1 min-w-0 break-words"
                  style={{
                    color: "#650061",
                    fontSize: "clamp(1.5rem, 3vw, 31.46px)",
                  }}
                >
                  Products
                </h2>
                <img
                  src="/images/arrow-bg.png"
                  alt="Arrow Background"
                  className="w-8 h-8 sm:w-[59px] sm:h-[57px] shrink-0"
                />
              </div>

              <p className="text-sm sm:text-base text-gray-700 mt-2 p-3 break-words">
                Crafted to make everyday living seamless, efficient, and
                beautifully simple.
              </p>
            </div>
          </div>
          <div className="mt-6 w-full relative">
            <div className="w-full ">
              <img
                src="/images/Mask group.png"
                alt="Contact visual"
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav
            className="flex gap-6 overflow-x-auto py-6 hide-scrollbar items-end px-1"
            aria-label="Product categories"
          >
            {CATEGORIES.map((c) => {
              const isActive = activeTab === c;
              return (
                <button
                  key={c}
                  onClick={() => setActiveTab(c)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative flex flex-col items-center whitespace-nowrap px-2 py-1 transition-all duration-200 focus:outline-none
                    ${isActive ? "text-slate-900" : "text-slate-600"}
                  `}
                >
                  <span
                    className={"tracking-tight text-base pointer-events-none text-4xl sm:text-xl text-gray-900"}
                    style={{ lineHeight: 1, fontFamily: "Poppins, san-serif", fontWeight: isActive ? 600 : 500 }}
                  >
                    {c}
                  </span>
                  <div
                    className={`mt-3 h-[6px] rounded-full transition-[width,background-color,box-shadow] duration-300`}
                    style={{
                      width: isActive ? "92px" : "18px",
                      backgroundColor: isActive ? "#4B0048" : "transparent",
                      boxShadow: isActive ? "0 4px 10px rgba(75,0,72,0.12)" : "none",
                      willChange: "width, background-color, box-shadow",
                    }}
                    aria-hidden
                  />
                </button>
              );
            })}
          </nav>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3 w-full sm:w-2/3"> 
              <div className="relative flex-1">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full rounded-full border border-slate-200 px-4 py-2 pr-10 text-sm placeholder:text-slate-400 focus:outline-none focus:underline-2 focus:underline-purple-200"
                  placeholder="Search"
                  aria-label="Search products"
                />
                <svg
                  className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
                </svg>
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <label className="text-sm text-slate-600">Default Sorting</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-full border border-slate-200 px-3 py-2 text-sm"
                >
                  <option value="default">Default</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="sm:hidden">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-full border border-slate-200 px-3 py-2 text-sm"
                >
                  <option value="default">Default</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                </select>
              </div>
            </div>
          </div>

          {showFilter && (
            <div className="mt-4 p-4 border rounded-lg bg-white shadow-sm">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-medium">Filters</h4>
                <button onClick={() => setShowFilter(false)} className="text-sm text-slate-500">Close</button>
              </div>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" className="rounded-md" /> In Stock
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" className="rounded-md" /> Free Shipping
                </label>
              </div>
            </div>
          )}

          <section id="products" className="mt-8">
            {productsLoading && (
              <div className="col-span-full text-center py-12 text-slate-500">Loading products…</div>
            )}
            {!productsLoading && productsError && (
              <div className="col-span-full text-center py-12 text-red-600">{productsError}</div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
              {!productsLoading && filtered.length === 0 ? (
                <div className="col-span-full text-center py-12 text-slate-500">No products found</div>
              ) : (
                visible.map((p) => (
                  <article
                    key={p.id}
                    className="relative rounded-2xl overflow-hidden bg-gradient-to-tr from-[#C6B7C5] to-[#C6B7C5] p-4 hover:shadow-lg transition-shadow flex flex-col justify-between"
                  >
                    <div className="relative w-full h-80 rounded-xl overflow-hidden bg-gradient-to-b from-transparent to-transparent flex items-center justify-center">
                      <div className="relative w-full h-72 bg-white rounded-lg shadow-md">
                        {(() => {
                          const firstValid = Array.isArray(p.images)
                            ? p.images
                              .flat()
                              .find((s) => typeof s === "string" && s.trim())
                            : undefined;

                          const src = firstValid || "/images/product1.png";
                          return (
                            <Image
                              src={src}
                              alt={p.title || "Product"}
                              fill
                              sizes="(max-width: 740px) 260px, 256px"
                              className="object-contain"
                              priority
                            />
                          );
                        })()}
                      </div>

                    </div>
                    <div className="mt-4 px-2 flex items-center justify-between ">
                      <div className="text-left">
                        <h3 className="text-sm font-medium text-slate-800">{p.title}</h3>
                        <p className="mt-1 text-xs text-slate-500">{p.category}</p>
                        <span className="mt-1 block text-sm font-semibold text-purple-800">Rs.{p.price}</span>
                      </div>

                      <button
                        className="w-32 py-2 bg-[#30102F] text-white text-sm font-bold rounded-md shadow-md transition-all duration-300 hover:scale-105 hover:bg-white hover:text-black flex items-center justify-center gap-2"
                        onClick={() => {
                          setSelectedProduct(p);
                          setIsModalOpen(true);
                        }}
                      >
                        See Details ↗
                      </button>

                    </div>

                  </article>
                ))
              )}
            </div>

            <div className="mt-8 flex justify-center gap-3">
              {visibleCount < filtered.length ? (
                <button
                  onClick={() => setVisibleCount((c) => Math.min(c + 6, filtered.length))}
                  className="px-10 py-3 text-white font-semibold text-sm sm:text-base md:text-lg w-fit rounded-full transition"
                  style={{
                    background: "linear-gradient(90deg, #4B0048, #650061, #4B0048)",
                    fontFamily: "Roboto, sans-serif",
                  }}
                >
                  Explore More
                </button>
              ) : (
                <button
                  onClick={() => setVisibleCount((c) => Math.max(6, c - 6))}
                  className="px-10 py-3 text-white font-semibold text-sm sm:text-base md:text-lg w-fit rounded-full transition"
                  style={{
                    background: "linear-gradient(90deg, #4B0048, #650061, #4B0048)",
                    fontFamily: "Roboto, sans-serif",
                  }}
                >
                  Show Less
                </button>
              )}
            </div>
          </section>
        </div>

        <style jsx global>{`
          .hide-scrollbar::-webkit-scrollbar {
            height: 6px;
            width: 6px;
          }
          .hide-scrollbar::-webkit-scrollbar-thumb {
            background: transparent;
          }
          .hide-scrollbar {
            -ms-overflow-style: none; /* IE and Edge */
            scrollbar-width: none; /* Firefox */
          }
          .hide-scrollbar::-webkit-scrollbar {
            display: none;
          }
        `}</style>
      </main>

      <Footer />

      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>

  );
}
