"use client";

import Link from "next/link";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { Product } from "@/data/catalog";
import { asset, calcDiscountPercent, formatINR } from "@/lib/base";
import { useShop } from "@/context/ShopContext";

export function ProductCard({ product }: { product: Product }) {
  const { isWishlisted, toggleWishlist, setQuickAddProduct } = useShop();
  const wishlisted = isWishlisted(product.id);
  const discount = calcDiscountPercent(product.price, product.originalPrice);

  return (
    <article className="product-card">
      <div className="product-img-wrap">
        <Link href={`/product/${product.id}`} aria-label={product.name}>
          <img
            src={asset(product.images[0])}
            alt={product.name}
            loading="lazy"
          />
        </Link>

        <div className="card-badges">
          {discount > 0 && (
            <span className="badge-discount">{discount}% OFF</span>
          )}
          {product.badge && (
            <span className="badge-tag">{product.badge}</span>
          )}
        </div>

        <button
          type="button"
          className="wishlist-fab"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? "Remove from wishlist" : "Save to wishlist"}
        >
          <Heart
            size={17}
            strokeWidth={2}
            fill={wishlisted ? "#8b1e3f" : "none"}
            color={wishlisted ? "#8b1e3f" : "#1a1718"}
          />
        </button>

        <span className="rating-pill">
          <Star size={11} fill="#b8860b" color="#b8860b" />
          {product.rating.toFixed(1)}
        </span>
      </div>

      <div className="product-body">
        <span className="product-cat">{product.primaryCategory}</span>
        <Link href={`/product/${product.id}`}>
          <h3 className="product-title">{product.name}</h3>
        </Link>
        <p className="product-fabric">{product.fabric}</p>

        <div className="product-price-row">
          <span className="price-now">{formatINR(product.price)}</span>
          {product.originalPrice && (
            <span className="price-mrp">{formatINR(product.originalPrice)}</span>
          )}
        </div>

        <button
          type="button"
          className="card-add-btn"
          onClick={() => setQuickAddProduct(product)}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <ShoppingBag size={14} />
            Select Size & Add
          </span>
        </button>
      </div>
    </article>
  );
}
