"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { asset } from "@/lib/base";
import { useShop } from "@/context/ShopContext";
import { ProductCard } from "./ProductCard";

type SortKey = "featured" | "price-asc" | "price-desc" | "discount";
type PriceFilter = "all" | "under-2000" | "2000-2600" | "above-2600";

export function CatalogSection() {
  const {
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
  } = useShop();

  const [sortBy, setSortBy] = useState<SortKey>("featured");
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [sizeFilter, setSizeFilter] = useState<string>("all");

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((p) => {
      if (activeCategory !== "all" && !p.category.includes(activeCategory)) {
        return false;
      }
      if (q) {
        const hay = `${p.name} ${p.subtitle} ${p.fabric} ${p.color} ${p.primaryCategory}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (priceFilter === "under-2000" && p.price >= 2000) return false;
      if (
        priceFilter === "2000-2600" &&
        (p.price < 2000 || p.price > 2600)
      ) {
        return false;
      }
      if (priceFilter === "above-2600" && p.price <= 2600) return false;
      if (sizeFilter !== "all" && !p.sizes.includes(sizeFilter)) return false;
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "discount") {
      return [...list].sort((a, b) => {
        const da = a.originalPrice ? (a.originalPrice - a.price) / a.originalPrice : 0;
        const db = b.originalPrice ? (b.originalPrice - b.price) / b.originalPrice : 0;
        return db - da;
      });
    }
    return list;
  }, [activeCategory, searchQuery, priceFilter, sizeFilter, sortBy]);

  const hasActiveFilters =
    activeCategory !== "all" ||
    searchQuery.trim() !== "" ||
    priceFilter !== "all" ||
    sizeFilter !== "all";

  const resetAll = () => {
    setActiveCategory("all");
    setSearchQuery("");
    setPriceFilter("all");
    setSizeFilter("all");
    setSortBy("featured");
  };

  return (
    <>
      {/* Category Story Rail */}
      <section className="cat-rail-section" id="categories" aria-label="Categories">
        <div className="container">
          <div className="cat-rail">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setActiveCategory(cat.key)}
                  className={`cat-pill-item ${isActive ? "active" : ""}`}
                >
                  <span className="cat-avatar">
                    <img src={asset(cat.thumb)} alt={cat.label} />
                  </span>
                  <span className="cat-label">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Catalog Grid */}
      <section className="catalog-section" id="shop">
        <div className="container">
          <div className="catalog-header">
            <div>
              <h2 className="section-heading">
                {CATEGORIES.find((c) => c.key === activeCategory)?.label ||
                  "All Kurtis"}
              </h2>
              <p className="section-sub">
                Showing {filteredProducts.length}{" "}
                {filteredProducts.length === 1 ? "item" : "items"} · Ready to ship
              </p>
            </div>

            <div className="filter-controls">
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: "var(--muted)",
                }}
              >
                <SlidersHorizontal size={14} />
                Filter:
              </span>

              <select
                aria-label="Filter by price"
                className="filter-select"
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value as PriceFilter)}
              >
                <option value="all">All Prices</option>
                <option value="under-2000">Under ₹2,000</option>
                <option value="2000-2600">₹2,000 – ₹2,600</option>
                <option value="above-2600">Above ₹2,600</option>
              </select>

              <select
                aria-label="Filter by size"
                className="filter-select"
                value={sizeFilter}
                onChange={(e) => setSizeFilter(e.target.value)}
              >
                <option value="all">All Sizes</option>
                <option value="36">Size 36 (S)</option>
                <option value="38">Size 38 (M)</option>
                <option value="40">Size 40 (L)</option>
                <option value="42">Size 42 (XL)</option>
                <option value="44">Size 44 (2XL)</option>
              </select>

              <select
                aria-label="Sort products"
                className="filter-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="discount">Biggest Discount</option>
              </select>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAll}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    fontSize: 12.5,
                    fontWeight: 600,
                    color: "var(--primary)",
                    padding: "6px 8px",
                  }}
                >
                  <X size={14} /> Clear
                </button>
              )}
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div
              style={{
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-md)",
                padding: "40px 20px",
                textAlign: "center",
                background: "var(--surface)",
              }}
            >
              <p style={{ fontWeight: 600, marginBottom: 8 }}>
                No kurtis matched your filter or search.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={resetAll}
              >
                Show All Kurtis
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
