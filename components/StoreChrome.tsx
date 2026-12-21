"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Grid,
  Heart,
  Home,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { site } from "@/data/site";
import { asset, formatINR } from "@/lib/base";
import { useShop } from "@/context/ShopContext";
import { InstagramIcon } from "./InstagramIcon";

export function StoreChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    cart,
    wishlist,
    searchQuery,
    setSearchQuery,
    setActiveCategory,
    isBagOpen,
    setIsBagOpen,
    isWishlistOpen,
    setIsWishlistOpen,
    isMenuOpen,
    setIsMenuOpen,
    quickAddProduct,
    setQuickAddProduct,
    addToCart,
    updateQty,
    removeFromCart,
    toggleWishlist,
    cartCount,
    subtotal,
    toast,
  } = useShop();

  const [annIdx, setAnnIdx] = useState(0);
  const [quickSize, setQuickSize] = useState("38");

  useEffect(() => {
    const id = setInterval(() => {
      setAnnIdx((i) => (i + 1) % site.announcements.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (quickAddProduct) {
      setQuickSize(quickAddProduct.sizes[1] || quickAddProduct.sizes[0] || "38");
    }
  }, [quickAddProduct]);

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    if (pathname !== "/") {
      router.push("/#shop");
    }
  };

  const remainingForFreeShipping = Math.max(
    0,
    site.freeShippingThreshold - subtotal
  );
  const shippingProgress = Math.min(
    100,
    Math.round((subtotal / site.freeShippingThreshold) * 100)
  );

  const wishlistProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <>
      {/* Announcement Bar */}
      <div className="announcement-bar">{site.announcements[annIdx]}</div>

      {/* Header */}
      <header className="site-header">
        <div className="container">
          <div className="header-inner">
            <div className="header-left">
              <button
                type="button"
                className="icon-btn mobile-only"
                aria-label="Open menu"
                onClick={() => setIsMenuOpen(true)}
              >
                <Menu size={22} />
              </button>

              <Link href="/" className="brand-logo">
                <span className="brand-mark">KC</span>
                <span className="brand-text-wrap">
                  <span className="brand-title">{site.name}</span>
                  <span className="brand-handle">
                    {site.ownerName} · {site.handle}
                  </span>
                </span>
              </Link>
            </div>

            <nav className="desktop-nav" aria-label="Main navigation">
              <Link href="/#shop" onClick={() => setActiveCategory("all")}>
                All Kurtis
              </Link>
              <Link href="/#shop" onClick={() => setActiveCategory("sets")}>
                Kurti Sets
              </Link>
              <Link href="/#shop" onClick={() => setActiveCategory("anarkali")}>
                Anarkalis
              </Link>
              <Link href="/#shop" onClick={() => setActiveCategory("festive")}>
                Festive Edit
              </Link>
              <Link href="/checkout">Checkout</Link>
            </nav>

            <div className="header-search-desktop">
              <Search size={16} color="#655d60" />
              <input
                type="search"
                placeholder="Search cotton kurtis, sets, colors..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                aria-label="Search products"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <button
                type="button"
                className="icon-btn"
                aria-label="Open wishlist"
                onClick={() => setIsWishlistOpen(true)}
              >
                <Heart size={20} />
                {wishlist.length > 0 && (
                  <span className="badge-count">{wishlist.length}</span>
                )}
              </button>

              <button
                type="button"
                className="icon-btn"
                aria-label="Open shopping bag"
                onClick={() => setIsBagOpen(true)}
              >
                <ShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="badge-count">{cartCount}</span>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="mobile-search-bar">
            <div className="search-input-wrap">
              <Search size={16} color="#655d60" />
              <input
                type="search"
                placeholder="Search Chikankari kurtis, Anarkalis, colors..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                aria-label="Search products"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main>{children}</main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 10,
                }}
              >
                <span className="brand-mark">KC</span>
                <div>
                  <div className="font-serif" style={{ fontSize: 18, fontWeight: 700 }}>
                    {site.name}
                  </div>
                  <div style={{ fontSize: 12, color: "#c9bec2" }}>
                    {site.ownerName} · {site.handle}
                  </div>
                </div>
              </div>
              <p style={{ fontSize: 13, color: "#c9bec2", maxWidth: "34ch" }}>
                Hand-embroidered Lucknowi Chikankari kurtis, breathable cotton
                sets, and festive Anarkalis dispatched pan-India.
              </p>
            </div>

            <div>
              <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 10 }}>
                Shop Categories
              </h4>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: 7,
                  fontSize: 13,
                  color: "#d4c9cd",
                }}
              >
                {CATEGORIES.map((c) => (
                  <li key={c.key}>
                    <Link
                      href="/#shop"
                      onClick={() => setActiveCategory(c.key)}
                    >
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 10 }}>
                Customer Care
              </h4>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: 7,
                  fontSize: 13,
                  color: "#d4c9cd",
                }}
              >
                <li>Cash on Delivery & UPI</li>
                <li>Free Shipping above ₹1,499</li>
                <li>7-Day Easy Size Exchange</li>
                <li>
                  <Link href="/checkout">Go to Checkout</Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 10 }}>
                Connect With Us
              </h4>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{
                  color: "#1a1718",
                  width: "fit-content",
                  fontSize: 13,
                  padding: "9px 14px",
                }}
              >
                <InstagramIcon size={16} />
                {site.handle}
              </a>
              <p style={{ fontSize: 12, color: "#b6aab0", marginTop: 10 }}>
                DM us on Instagram or order directly via Bag / WhatsApp checkout.
              </p>
            </div>
          </div>

          <div
            style={{
              paddingTop: 16,
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: 8,
              fontSize: 12,
              color: "#b6aab0",
            }}
          >
            <span>© {new Date().getFullYear()} {site.name} ({site.handle})</span>
            <span>Promo codes: CHIKAN10 · WELCOME150</span>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav" aria-label="Mobile quick navigation">
        <Link
          href="/"
          className={`mobile-nav-tab ${pathname === "/" ? "active" : ""}`}
        >
          <Home size={19} />
          <span>Home</span>
        </Link>
        <Link
          href="/#shop"
          className="mobile-nav-tab"
          onClick={() => setActiveCategory("all")}
        >
          <Grid size={19} />
          <span>Shop</span>
        </Link>
        <button
          type="button"
          className="mobile-nav-tab"
          onClick={() => setIsWishlistOpen(true)}
        >
          <Heart size={19} />
          <span>
            Wishlist{wishlist.length > 0 ? ` (${wishlist.length})` : ""}
          </span>
        </button>
        <button
          type="button"
          className="mobile-nav-tab"
          onClick={() => setIsBagOpen(true)}
        >
          <ShoppingBag size={19} />
          <span>Bag{cartCount > 0 ? ` (${cartCount})` : ""}</span>
        </button>
      </nav>

      {/* Mobile Menu Drawer */}
      {isMenuOpen && (
        <div
          className="backdrop"
          style={{ justifyContent: "flex-start" }}
          onClick={() => setIsMenuOpen(false)}
        >
          <div
            className="drawer-panel drawer-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                padding: "16px 18px",
                borderBottom: "1px solid var(--border)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div className="font-serif" style={{ fontWeight: 700, fontSize: 18 }}>
                  {site.name}
                </div>
                <div style={{ fontSize: 12, color: "var(--muted)" }}>
                  {site.handle}
                </div>
              </div>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close menu"
                onClick={() => setIsMenuOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 6 }}>
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.key}
                  href="/#shop"
                  onClick={() => {
                    setActiveCategory(cat.key);
                    setIsMenuOpen(false);
                  }}
                  style={{
                    padding: "11px 12px",
                    borderRadius: 8,
                    fontWeight: 600,
                    fontSize: 14,
                    background: "var(--surface)",
                  }}
                >
                  {cat.label}
                </Link>
              ))}

              <hr style={{ border: "none", borderTop: "1px solid var(--border)", margin: "10px 0" }} />

              <Link
                href="/checkout"
                onClick={() => setIsMenuOpen(false)}
                className="btn btn-primary"
              >
                Go to Checkout ({cartCount})
              </Link>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <InstagramIcon size={16} />
                Visit Instagram
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Shopping Bag Drawer */}
      {isBagOpen && (
        <div className="backdrop" onClick={() => setIsBagOpen(false)}>
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                padding: "16px 18px",
                borderBottom: "1px solid var(--border)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <h3 style={{ fontSize: 17, fontWeight: 700 }}>
                Shopping Bag ({cartCount})
              </h3>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close bag"
                onClick={() => setIsBagOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div
              style={{
                padding: "10px 18px",
                background: "var(--surface)",
                borderBottom: "1px solid var(--border)",
                fontSize: 12.5,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                <Truck size={15} color="var(--primary)" />
                {remainingForFreeShipping > 0 ? (
                  <span>
                    Add <strong>{formatINR(remainingForFreeShipping)}</strong> more for{" "}
                    <strong>FREE Shipping</strong>
                  </span>
                ) : (
                  <span style={{ color: "var(--success)", fontWeight: 700 }}>
                    You unlocked FREE Pan-India Shipping!
                  </span>
                )}
              </div>
              <div
                style={{
                  height: 5,
                  borderRadius: 999,
                  background: "#e4dcd6",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${shippingProgress}%`,
                    height: "100%",
                    background: "var(--primary)",
                    transition: "width 0.25s ease",
                  }}
                />
              </div>
            </div>

            <div style={{ flex: 1, overflowY: "auto", padding: 16 }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: "center", padding: "48px 16px" }}>
                  <ShoppingBag
                    size={38}
                    color="var(--muted)"
                    style={{ margin: "0 auto 12px" }}
                  />
                  <p style={{ fontWeight: 600, marginBottom: 6 }}>
                    Your shopping bag is empty
                  </p>
                  <p style={{ fontSize: 13, color: "var(--muted)", marginBottom: 16 }}>
                    Explore our hand-embroidered Chikankari kurtis and sets.
                  </p>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setIsBagOpen(false)}
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {cart.map((item) => {
                    const product = PRODUCTS.find((p) => p.id === item.productId);
                    if (!product) return null;
                    return (
                      <div
                        key={`${item.productId}-${item.size}`}
                        style={{
                          display: "flex",
                          gap: 12,
                          paddingBottom: 14,
                          borderBottom: "1px solid var(--border)",
                        }}
                      >
                        <img
                          src={asset(product.images[0])}
                          alt={product.name}
                          style={{
                            width: 72,
                            height: 92,
                            borderRadius: 8,
                            objectFit: "cover",
                            flexShrink: 0,
                          }}
                        />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <Link
                            href={`/product/${product.id}`}
                            onClick={() => setIsBagOpen(false)}
                            style={{ fontWeight: 600, fontSize: 13.5, display: "block" }}
                          >
                            {product.name}
                          </Link>
                          <div style={{ fontSize: 12, color: "var(--muted)", margin: "2px 0 6px" }}>
                            Size: <strong>{item.size}</strong> · {product.color}
                          </div>
                          <div style={{ fontWeight: 700, fontSize: 14 }}>
                            {formatINR(product.price * item.qty)}
                          </div>

                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              marginTop: 8,
                            }}
                          >
                            <div
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                border: "1px solid var(--border)",
                                borderRadius: 7,
                              }}
                            >
                              <button
                                type="button"
                                aria-label="Decrease quantity"
                                onClick={() =>
                                  updateQty(item.productId, item.size, item.qty - 1)
                                }
                                style={{ padding: "5px 8px" }}
                              >
                                <Minus size={13} />
                              </button>
                              <span
                                style={{
                                  padding: "0 8px",
                                  fontSize: 13,
                                  fontWeight: 600,
                                }}
                              >
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                aria-label="Increase quantity"
                                onClick={() =>
                                  updateQty(item.productId, item.size, item.qty + 1)
                                }
                                style={{ padding: "5px 8px" }}
                              >
                                <Plus size={13} />
                              </button>
                            </div>

                            <button
                              type="button"
                              aria-label="Remove item"
                              onClick={() =>
                                removeFromCart(item.productId, item.size)
                              }
                              style={{ color: "var(--muted)", padding: 6 }}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div
                style={{
                  padding: 16,
                  borderTop: "1px solid var(--border)",
                  background: "var(--surface)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 15,
                    fontWeight: 700,
                    marginBottom: 4,
                  }}
                >
                  <span>Subtotal</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                <p style={{ fontSize: 12, color: "var(--muted)", marginBottom: 12 }}>
                  Apply coupons (CHIKAN10 / WELCOME150) & choose COD or WhatsApp at checkout.
                </p>
                <Link
                  href="/checkout"
                  onClick={() => setIsBagOpen(false)}
                  className="btn btn-primary"
                  style={{ width: "100%" }}
                >
                  Proceed to Checkout
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Wishlist Drawer */}
      {isWishlistOpen && (
        <div className="backdrop" onClick={() => setIsWishlistOpen(false)}>
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                padding: "16px 18px",
                borderBottom: "1px solid var(--border)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <h3 style={{ fontSize: 17, fontWeight: 700 }}>
                Saved Wishlist ({wishlistProducts.length})
              </h3>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close wishlist"
                onClick={() => setIsWishlistOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ flex: 1, overflowY: "auto", padding: 16 }}>
              {wishlistProducts.length === 0 ? (
                <div style={{ textAlign: "center", padding: "48px 16px" }}>
                  <Heart
                    size={38}
                    color="var(--muted)"
                    style={{ margin: "0 auto 12px" }}
                  />
                  <p style={{ fontWeight: 600, marginBottom: 6 }}>
                    No saved items yet
                  </p>
                  <p style={{ fontSize: 13, color: "var(--muted)" }}>
                    Tap the heart icon on any kurti to save it here.
                  </p>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {wishlistProducts.map((product) => (
                    <div
                      key={product.id}
                      style={{
                        display: "flex",
                        gap: 12,
                        paddingBottom: 14,
                        borderBottom: "1px solid var(--border)",
                      }}
                    >
                      <img
                        src={asset(product.images[0])}
                        alt={product.name}
                        style={{
                          width: 70,
                          height: 88,
                          borderRadius: 8,
                          objectFit: "cover",
                        }}
                      />
                      <div style={{ flex: 1 }}>
                        <Link
                          href={`/product/${product.id}`}
                          onClick={() => setIsWishlistOpen(false)}
                          style={{ fontWeight: 600, fontSize: 13.5, display: "block" }}
                        >
                          {product.name}
                        </Link>
                        <div style={{ fontWeight: 700, fontSize: 14, margin: "4px 0 8px" }}>
                          {formatINR(product.price)}
                        </div>
                        <div style={{ display: "flex", gap: 8 }}>
                          <button
                            type="button"
                            className="btn btn-primary"
                            style={{ padding: "6px 12px", fontSize: 12 }}
                            onClick={() => {
                              setIsWishlistOpen(false);
                              setQuickAddProduct(product);
                            }}
                          >
                            Move to Bag
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary"
                            style={{ padding: "6px 10px", fontSize: 12 }}
                            onClick={() => toggleWishlist(product.id)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Quick Size Selection Modal */}
      {quickAddProduct && (
        <div
          className="modal-backdrop"
          onClick={() => setQuickAddProduct(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 12,
                marginBottom: 14,
              }}
            >
              <div style={{ display: "flex", gap: 12 }}>
                <img
                  src={asset(quickAddProduct.images[0])}
                  alt={quickAddProduct.name}
                  style={{
                    width: 64,
                    height: 82,
                    borderRadius: 8,
                    objectFit: "cover",
                  }}
                />
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>
                    {quickAddProduct.name}
                  </div>
                  <div style={{ fontSize: 12.5, color: "var(--muted)", marginTop: 2 }}>
                    {quickAddProduct.fabric}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 16, marginTop: 6 }}>
                    {formatINR(quickAddProduct.price)}
                  </div>
                </div>
              </div>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close quick add"
                onClick={() => setQuickAddProduct(null)}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ marginBottom: 16 }}>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  marginBottom: 8,
                }}
              >
                Select Size (Indian Kurta Size)
              </div>
              <div className="size-chips">
                {quickAddProduct.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    className={`size-chip ${quickSize === sz ? "active" : ""}`}
                    onClick={() => setQuickSize(sz)}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <Link
                href={`/product/${quickAddProduct.id}`}
                onClick={() => setQuickAddProduct(null)}
                className="btn btn-secondary"
              >
                View Details
              </Link>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  addToCart(quickAddProduct.id, quickSize, 1, true);
                  setQuickAddProduct(null);
                }}
              >
                Add to Bag
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="toast-banner" role="status">
          {toast}
        </div>
      )}
    </>
  );
}
