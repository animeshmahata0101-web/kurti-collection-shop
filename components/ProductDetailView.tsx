"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  ChevronRight,
  Heart,
  MapPin,
  Minus,
  Plus,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  X,
} from "lucide-react";
import { Product, PRODUCTS } from "@/data/catalog";
import { site } from "@/data/site";
import { asset, calcDiscountPercent, formatINR } from "@/lib/base";
import { useShop } from "@/context/ShopContext";
import { ProductCard } from "./ProductCard";

export function ProductDetailView({ product }: { product: Product }) {
  const router = useRouter();
  const { addToCart, isWishlisted, toggleWishlist } = useShop();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(
    product.sizes[1] || product.sizes[0] || "38"
  );
  const [qty, setQty] = useState(1);
  const [showSizeChart, setShowSizeChart] = useState(false);

  const [pincode, setPincode] = useState("");
  const [pincodeResult, setPincodeResult] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const wishlisted = isWishlisted(product.id);
  const discount = calcDiscountPercent(product.price, product.originalPrice);

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const checkPincode = () => {
    const clean = pincode.trim();
    if (!/^[1-9][0-9]{5}$/.test(clean)) {
      setPincodeResult({
        ok: false,
        message: "Please enter a valid 6-digit Indian pincode.",
      });
      return;
    }
    const metroPrefixes = ["11", "40", "56", "50", "60", "70", "38", "30", "22"];
    const isExpress = metroPrefixes.some((pre) => clean.startsWith(pre));
    setPincodeResult({
      ok: true,
      message: isExpress
        ? `Express delivery in 3–4 days to ${clean}. Cash on Delivery available.`
        : `Standard delivery in 4–6 days to ${clean}. Cash on Delivery available.`,
    });
  };

  const handleBuyNow = () => {
    addToCart(product.id, selectedSize, qty, false);
    router.push("/checkout");
  };

  return (
    <section className="pdp-section">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <ChevronRight size={14} />
          <Link href="/#shop">{product.primaryCategory}</Link>
          <ChevronRight size={14} />
          <span style={{ color: "var(--ink)", fontWeight: 600 }}>
            {product.name}
          </span>
        </nav>

        <div className="pdp-grid">
          {/* Left: Gallery */}
          <div>
            <div className="pdp-main-photo">
              <img
                src={asset(product.images[selectedImage] || product.images[0])}
                alt={product.name}
              />
            </div>
            {product.images.length > 1 && (
              <div className="pdp-thumbs">
                {product.images.map((img, i) => (
                  <button
                    key={img + i}
                    type="button"
                    className={`pdp-thumb ${selectedImage === i ? "active" : ""}`}
                    onClick={() => setSelectedImage(i)}
                    aria-label={`View photo ${i + 1}`}
                  >
                    <img src={asset(img)} alt={`${product.name} view ${i + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Info & Actions */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 8,
                  marginBottom: 6,
                }}
              >
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "var(--primary)",
                    textTransform: "uppercase",
                  }}
                >
                  {product.primaryCategory} · SKU {product.sku}
                </span>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    fontSize: 13,
                    fontWeight: 700,
                    background: "var(--surface)",
                    padding: "3px 10px",
                    borderRadius: 999,
                    border: "1px solid var(--border)",
                  }}
                >
                  <Star size={13} fill="#b8860b" color="#b8860b" />
                  {product.rating.toFixed(1)} ({product.reviewCount} reviews)
                </span>
              </div>

              <h1
                className="font-serif"
                style={{ fontSize: "clamp(24px, 3vw, 32px)", lineHeight: 1.2 }}
              >
                {product.name}
              </h1>
              <p style={{ fontSize: 14, color: "var(--muted)", marginTop: 4 }}>
                {product.subtitle}
              </p>
            </div>

            {/* Price */}
            <div
              style={{
                padding: "12px 14px",
                background: "var(--surface)",
                borderRadius: 10,
                border: "1px solid var(--border)",
              }}
            >
              <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                <span style={{ fontSize: 24, fontWeight: 800 }}>
                  {formatINR(product.price)}
                </span>
                {product.originalPrice && (
                  <span
                    style={{
                      fontSize: 15,
                      color: "var(--muted)",
                      textDecoration: "line-through",
                    }}
                  >
                    {formatINR(product.originalPrice)}
                  </span>
                )}
                {discount > 0 && (
                  <span
                    style={{
                      fontSize: 12.5,
                      fontWeight: 700,
                      color: "var(--success)",
                      background: "var(--success-bg)",
                      padding: "2px 8px",
                      borderRadius: 999,
                    }}
                  >
                    Save {discount}%
                  </span>
                )}
              </div>
              <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 3 }}>
                Inclusive of all taxes · Free shipping above ₹1,499
              </div>
            </div>

            {/* Size Selector */}
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <span style={{ fontSize: 13.5, fontWeight: 700 }}>
                  Select Size: <span style={{ color: "var(--primary)" }}>{selectedSize}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setShowSizeChart(true)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: "var(--primary)",
                    textDecoration: "underline",
                  }}
                >
                  <Ruler size={14} />
                  Size Guide
                </button>
              </div>
              <div className="size-chips">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    className={`size-chip ${selectedSize === sz ? "active" : ""}`}
                    onClick={() => setSelectedSize(sz)}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ fontSize: 13.5, fontWeight: 700 }}>Quantity:</span>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                }}
              >
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  style={{ padding: "8px 12px" }}
                >
                  <Minus size={14} />
                </button>
                <span style={{ padding: "0 12px", fontWeight: 700, fontSize: 14 }}>
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => q + 1)}
                  style={{ padding: "8px 12px" }}
                >
                  <Plus size={14} />
                </button>
              </div>
              <span
                style={{
                  fontSize: 12.5,
                  color: "var(--success)",
                  fontWeight: 600,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <CheckCircle2 size={14} /> In Stock
              </span>
            </div>

            {/* Desktop CTA Row */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <button
                type="button"
                className="btn btn-primary"
                style={{ flex: 1, minWidth: 160 }}
                onClick={() => addToCart(product.id, selectedSize, qty, true)}
              >
                <ShoppingBag size={17} />
                Add to Bag
              </button>
              <button
                type="button"
                className="btn btn-outline-primary"
                style={{ flex: 1, minWidth: 150 }}
                onClick={handleBuyNow}
              >
                Buy Now (COD / UPI)
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                aria-label="Toggle wishlist"
                onClick={() => toggleWishlist(product.id)}
                style={{ padding: "11px 14px" }}
              >
                <Heart
                  size={18}
                  fill={wishlisted ? "#8b1e3f" : "none"}
                  color={wishlisted ? "#8b1e3f" : "#1a1718"}
                />
              </button>
            </div>

            {/* Pincode Delivery Checker */}
            <div
              style={{
                border: "1px solid var(--border)",
                borderRadius: 10,
                padding: 14,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 13,
                  fontWeight: 700,
                  marginBottom: 8,
                }}
              >
                <MapPin size={15} color="var(--primary)" />
                Check Delivery &amp; COD Availability
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="Enter 6-digit pincode (e.g. 400001)"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="form-input"
                  style={{ flex: 1 }}
                />
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={checkPincode}
                >
                  Check
                </button>
              </div>
              {pincodeResult && (
                <p
                  style={{
                    fontSize: 12.5,
                    marginTop: 8,
                    fontWeight: 600,
                    color: pincodeResult.ok ? "var(--success)" : "var(--danger)",
                  }}
                >
                  {pincodeResult.message}
                </p>
              )}
            </div>

            {/* Description & Fabric Specs */}
            <div
              style={{
                borderTop: "1px solid var(--border)",
                paddingTop: 14,
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <h2 style={{ fontSize: 15, fontWeight: 700 }}>Product Details</h2>
              <p style={{ fontSize: 13.5, color: "var(--muted)", lineHeight: 1.6 }}>
                {product.description}
              </p>

              <ul
                style={{
                  paddingLeft: 18,
                  fontSize: 13,
                  color: "var(--ink)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                }}
              >
                {product.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 10,
                  marginTop: 6,
                  background: "var(--surface)",
                  padding: 12,
                  borderRadius: 10,
                  fontSize: 12.5,
                }}
              >
                <div>
                  <strong style={{ display: "block", color: "var(--muted)" }}>
                    Fabric
                  </strong>
                  <span>{product.fabric}</span>
                </div>
                <div>
                  <strong style={{ display: "block", color: "var(--muted)" }}>
                    Color
                  </strong>
                  <span>{product.color}</span>
                </div>
                <div>
                  <strong style={{ display: "block", color: "var(--muted)" }}>
                    Set Includes
                  </strong>
                  <span>{product.includes}</span>
                </div>
                <div>
                  <strong style={{ display: "block", color: "var(--muted)" }}>
                    Wash Care
                  </strong>
                  <span>{product.care}</span>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 16,
                  fontSize: 12.5,
                  color: "var(--muted)",
                  paddingTop: 6,
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                  <Truck size={15} color="var(--primary)" /> Ships within 24 hours
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                  <ShieldCheck size={15} color="var(--primary)" /> 7-Day easy exchange
                </span>
              </div>
            </div>

            {/* Product Reviews */}
            <div style={{ borderTop: "1px solid var(--border)", paddingTop: 14 }}>
              <h2 style={{ fontSize: 15, fontWeight: 700, marginBottom: 10 }}>
                Customer Reviews ({product.reviews.length})
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {product.reviews.map((r, idx) => (
                  <div
                    key={idx}
                    style={{
                      border: "1px solid var(--border)",
                      borderRadius: 10,
                      padding: 12,
                      fontSize: 13,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: 4,
                      }}
                    >
                      <strong>
                        {r.author} ({r.city})
                      </strong>
                      <span style={{ color: "var(--muted)", fontSize: 12 }}>
                        {r.date}
                      </span>
                    </div>
                    <p style={{ color: "var(--muted)" }}>{r.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div style={{ marginTop: 48 }}>
          <h2 className="section-heading" style={{ marginBottom: 16 }}>
            You May Also Like
          </h2>
          <div className="product-grid">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="sticky-pdp-bar">
        <button
          type="button"
          className="btn btn-outline-primary"
          onClick={() => addToCart(product.id, selectedSize, qty, true)}
        >
          <ShoppingBag size={16} />
          Add to Bag
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleBuyNow}
        >
          Buy Now · {formatINR(product.price)}
        </button>
      </div>

      {/* Size Chart Modal */}
      {showSizeChart && (
        <div
          className="modal-backdrop"
          onClick={() => setShowSizeChart(false)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <h3 style={{ fontSize: 17, fontWeight: 700 }}>
                Kurti Size Chart (in Inches)
              </h3>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close size chart"
                onClick={() => setShowSizeChart(false)}
              >
                <X size={18} />
              </button>
            </div>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: 13,
                textAlign: "center",
              }}
            >
              <thead>
                <tr style={{ background: "var(--surface)", borderBottom: "1px solid var(--border)" }}>
                  <th style={{ padding: 8 }}>Size</th>
                  <th style={{ padding: 8 }}>Label</th>
                  <th style={{ padding: 8 }}>Bust</th>
                  <th style={{ padding: 8 }}>Waist</th>
                  <th style={{ padding: 8 }}>Hip</th>
                  <th style={{ padding: 8 }}>Length</th>
                </tr>
              </thead>
              <tbody>
                {site.sizeChart.map((row) => (
                  <tr key={row.size} style={{ borderBottom: "1px solid var(--border)" }}>
                    <td style={{ padding: 8, fontWeight: 700 }}>{row.size}</td>
                    <td style={{ padding: 8 }}>{row.label}</td>
                    <td style={{ padding: 8 }}>{row.bust}&quot;</td>
                    <td style={{ padding: 8 }}>{row.waist}&quot;</td>
                    <td style={{ padding: 8 }}>{row.hip}&quot;</td>
                    <td style={{ padding: 8 }}>{row.length}&quot;</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 10 }}>
              Tip: If you are between sizes, choose the larger size for a relaxed pure-cotton drape.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
