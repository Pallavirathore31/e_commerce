"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

/* ----------------------------- helpers: render ----------------------------- */

function isPlainObject(v) {
  return v && typeof v === "object" && !Array.isArray(v);
}

function prettyLabel(key) {
  return String(key)
    .replace(/[_\-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (m) => m.toUpperCase());
}

function Label({ text }) {
  return <dt className="min-w-40 text-gray-500">{prettyLabel(text)}</dt>;
}

function Value({ v }) {
  // string → keep line breaks
  if (typeof v === "string") {
    return <dd className="font-medium text-gray-800 whitespace-pre-line">{v}</dd>;
  }
  // numbers/booleans
  if (typeof v === "number" || typeof v === "boolean") {
    return <dd className="font-medium text-gray-800">{String(v)}</dd>;
  }
  // arrays
  if (Array.isArray(v)) {
    const allStrings = v.every((x) => typeof x === "string");
    if (allStrings) {
      return (
        <dd className="font-medium text-gray-800">
          <ul className="list-disc list-inside space-y-1">
            {v.map((item, i) => (
              <li key={i} className="whitespace-pre-line">
                {item}
              </li>
            ))}
          </ul>
        </dd>
      );
    }
    // array of objects / mixed types
    return (
      <dd className="font-medium text-gray-800 w-full">
        <div className="space-y-3">
          {v.map((item, i) => (
            <div key={i} className="rounded-lg border border-gray-200 p-3">
              {isPlainObject(item) ? (
                <KeyValueGrid data={item} />
              ) : (
                <span className="whitespace-pre-line">{String(item)}</span>
              )}
            </div>
          ))}
        </div>
      </dd>
    );
  }
  // nested object → recurse
  if (isPlainObject(v)) {
    return (
      <dd className="font-medium text-gray-800 w-full">
        <KeyValueGrid data={v} />
      </dd>
    );
  }
  // fallback
  return <dd className="font-medium text-gray-800">{String(v ?? "")}</dd>;
}

function KeyValueGrid({ data }) {
  if (!data || typeof data !== "object") return null;
  const entries = Object.entries(data).filter(
    ([, v]) => v !== undefined && v !== null && v !== ""
  );
  if (!entries.length) return null;

  return (
    <dl className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {entries.map(([k, v]) => (
        <div key={k} className="flex gap-2 items-start">
          <Label text={k} />
          <Value v={v} />
        </div>
      ))}
    </dl>
  );
}

/* ----------------------------- helpers: data ------------------------------ */

function tryParseJSON(maybeJSON) {
  if (typeof maybeJSON !== "string") return maybeJSON;
  try {
    return JSON.parse(maybeJSON);
  } catch {
    return maybeJSON;
  }
}
function normalizeSpecifications(specsIn) {
  let obj = tryParseJSON(specsIn);
  while (
    obj &&
    typeof obj === "object" &&
    !Array.isArray(obj) &&
    Object.keys(obj).length === 1 &&
    Object.prototype.hasOwnProperty.call(obj, "details")
  ) {
    obj = obj.details;
  }

  return obj ?? {};
}
function normalizeImages(imagesIn) {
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

/* --------------------------------- main ----------------------------------- */

export default function ProductModal({ product, productId, isOpen, onClose }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [loadedProduct, setLoadedProduct] = useState(null);

  const effectiveProduct = productId ? loadedProduct : product;

  useEffect(() => {
    let abort = false;

    async function fetchById(id) {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`/api/products?id=${encodeURIComponent(id)}`);
        const payload = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(payload?.error || "Failed to load product");
        }
        if (!abort) setLoadedProduct(payload?.data || null);
      } catch (e) {
        if (!abort) setError(e?.message || "Network error");
      } finally {
        if (!abort) setLoading(false);
      }
    }

    if (isOpen && productId) {
      fetchById(productId);
    } else {
      setLoadedProduct(null);
      setError("");
      setLoading(false);
    }

    return () => {
      abort = true;
    };
  }, [isOpen, productId]);

  /* ----------------------------- loading/empty ---------------------------- */
  if (!isOpen || !effectiveProduct) {
    if (!isOpen) return null;
    if (productId && loading) {
      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-[90vw] max-w-md p-6 shadow-xl">
            Loading…
          </div>
        </div>
      );
    }
    if (productId && error) {
      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-[90vw] max-w-md p-6 shadow-xl text-red-600">
            {error}
          </div>
        </div>
      );
    }
    return null;
  }

  /* --------------------------- normalize fields --------------------------- */
  const {
    title,
    price,
    images: rawImages = [],
    model,
    description,
    specifications: rawSpecs = {},
    features = [],
    tags = [],
  } = effectiveProduct;

  const images = normalizeImages(rawImages);
  const cover = images.length ? images[0] : null;
  const specs = normalizeSpecifications(rawSpecs);
  const hasSpecs =
    rawSpecs != null &&
    (
      (typeof specs === "string" && specs.trim().length > 0) ||
      (Array.isArray(specs) && specs.length > 0) ||
      (isPlainObject(specs) && Object.keys(specs).length > 0)
    );


  /* --------------------------------- UI ----------------------------------- */
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-5xl w-[95vw] p-6 shadow-xl relative">
        <button
          aria-label="Close"
          className="absolute top-4 right-4 text-2xl text-gray-600 hover:text-black"
          onClick={onClose}
        >
          ✕
        </button>

        <div className="mb-5">
          <h2 className="text-2xl font-extrabold text-[#4B1650] tracking-tight">
            Product Details
          </h2>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          <div className="md:w-[42%]">
            <div className="bg-gray-100 rounded-xl p-4 flex items-center justify-center">
              {cover ? (
                <Image
                  src={cover}
                  alt={title || "Product Image"}
                  width={380}
                  height={420}
                  className="object-contain"
                />
              ) : (
                <div className="text-gray-400 text-sm">No image</div>
              )}
            </div>

            {images.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-2">
                {images.slice(0, 8).map((src, i) => (
                  <div key={i} className="bg-gray-100 rounded-lg p-1">
                    <Image
                      src={src}
                      alt={`${title || "Product"} ${i + 1}`}
                      width={120}
                      height={90}
                      className="object-contain w-full h-20"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Details */}
          <div className="md:flex-1 space-y-4">
            <div>
              <h3 className="text-xl font-bold text-gray-900">{title}</h3>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                {price && (
                  <span className="text-purple-800 font-semibold">
                    Price: {price}
                  </span>
                )}
                {model && (
                  <span className="text-gray-500 text-sm">Model: {model}</span>
                )}
                {Array.isArray(tags) &&
                  tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs bg-purple-50 text-purple-700 px-2 py-0.5 rounded-md border border-purple-100"
                    >
                      {t}
                    </span>
                  ))}
              </div>
            </div>

            {description && (
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                {description}
              </p>
            )}

            {Array.isArray(features) && features.length > 0 && (
              <div>
                <p className="font-semibold">Functions / Features:</p>
                <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                  {features.map((f, i) => (
                    <li key={i} className="whitespace-pre-line">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {hasSpecs && (
              <div className="pt-2">
                <p className="font-semibold text-gray-800 mb-2">Specifications</p>
                {isPlainObject(specs) ? (
                  <KeyValueGrid data={specs} />
                ) : (
                  // Value already handles strings/arrays nicely (whitespace, bullets, etc.)
                  <Value v={specs} />
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
