"use client";

import Link from "next/link";
import {
  ArrowRight,
  Banknote,
  CheckCircle2,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { PRODUCTS } from "@/data/catalog";
import { site } from "@/data/site";
import { asset } from "@/lib/base";
import { useShop } from "@/context/ShopContext";
import { CatalogSection } from "./CatalogSection";
import { InstagramIcon } from "./InstagramIcon";

export function HomeView() {
  const { setActiveCategory } = useShop();

  const igPhotos = [
    "/images/kurtis/crimson-sequin-front.jpg",
    "/images/kurtis/black-front.jpg",
    "/images/kurtis/rani-pink-front.jpg",
    "/images/kurtis/mustard-front.jpg",
    "/images/kurtis/lavender-dupatta-front.jpg",
    "/images/kurtis/wine-scallop-front.jpg",
  ];

  return (
    <>
      {/* Hero Banner */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-grid">
            <div>
              <span className="hero-pill">
                <Sparkles size={13} />
                {site.handle} · Boutique Collection
              </span>
              <h1 className="hero-title">
                Pure Cotton Lucknowi Chikankari, Ready to Ship.
              </h1>
              <p className="hero-sub">
                Shop hand-embroidered kurtis, palazzo sets, scalloped Anarkalis,
                and festive 3-piece ensembles curated by Rani. Easy mobile
                ordering with Cash on Delivery &amp; WhatsApp support.
              </p>

              <div className="hero-actions">
                <a
                  href="#shop"
                  className="btn btn-primary"
                  onClick={() => setActiveCategory("all")}
                >
                  Shop Collection
                  <ArrowRight size={16} />
                </a>
                <a
                  href="#shop"
                  className="btn btn-outline-primary"
                  onClick={() => setActiveCategory("festive")}
                >
                  Festive &amp; Sequin Edit
                </a>
              </div>

              <div className="hero-trust-row">
                <span className="hero-trust-item">
                  <CheckCircle2 size={15} color="#18794e" />
                  Cash on Delivery
                </span>
                <span className="hero-trust-item">
                  <CheckCircle2 size={15} color="#18794e" />
                  Free Shipping ₹1,499+
                </span>
                <span className="hero-trust-item">
                  <CheckCircle2 size={15} color="#18794e" />
                  Sizes 36 to 44
                </span>
              </div>
            </div>

            <div className="hero-media">
              <div className="hero-photo-main">
                <img
                  src={asset("/images/kurtis/crimson-sequin-front.jpg")}
                  alt="Crimson Sequin Chikankari Kurta Set"
                />
              </div>
              <div className="hero-photo-stack">
                <div className="hero-photo-sub">
                  <img
                    src={asset("/images/kurtis/rani-pink-front.jpg")}
                    alt="Rani Pink Scalloped Chikankari Anarkali"
                  />
                </div>
                <div className="hero-photo-sub">
                  <img
                    src={asset("/images/kurtis/mustard-front.jpg")}
                    alt="Sunlit Mustard Chikankari Kurta"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Story Rail + Shoppable Product Grid */}
      <CatalogSection />

      {/* Occasion & Budget Promo Strip */}
      <section className="container" aria-label="Shop by edit">
        <div className="promo-grid">
          <a
            href="#shop"
            onClick={() => setActiveCategory("straight")}
            className="promo-card"
          >
            <div>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "var(--primary)",
                  textTransform: "uppercase",
                }}
              >
                Everyday Value
              </span>
              <h3 style={{ fontSize: 16, fontWeight: 700, margin: "3px 0" }}>
                Daily Cotton Kurtis
              </h3>
              <p style={{ fontSize: 12.5, color: "var(--muted)" }}>
                Starting at ₹1,399 · Office &amp; college ready
              </p>
            </div>
            <img
              src={asset("/images/kurtis/lime-kurta-front.jpg")}
              alt="Daily Cotton Kurtis"
            />
          </a>

          <a
            href="#shop"
            onClick={() => setActiveCategory("anarkali")}
            className="promo-card"
          >
            <div>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "var(--primary)",
                  textTransform: "uppercase",
                }}
              >
                Signature Flare
              </span>
              <h3 style={{ fontSize: 16, fontWeight: 700, margin: "3px 0" }}>
                Scalloped Anarkalis
              </h3>
              <p style={{ fontSize: 12.5, color: "var(--muted)" }}>
                Pure mulmul with cutwork hems &amp; stoles
              </p>
            </div>
            <img
              src={asset("/images/kurtis/wine-scallop-front.jpg")}
              alt="Scalloped Anarkalis"
            />
          </a>

          <a
            href="#shop"
            onClick={() => setActiveCategory("dupatta")}
            className="promo-card"
          >
            <div>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "var(--primary)",
                  textTransform: "uppercase",
                }}
              >
                Complete Looks
              </span>
              <h3 style={{ fontSize: 16, fontWeight: 700, margin: "3px 0" }}>
                3-Piece Dupatta Sets
              </h3>
              <p style={{ fontSize: 12.5, color: "var(--muted)" }}>
                Kurta, palazzo &amp; lace-edged dupatta
              </p>
            </div>
            <img
              src={asset("/images/kurtis/rust-dupatta-front.jpg")}
              alt="3-Piece Dupatta Sets"
            />
          </a>
        </div>
      </section>

      {/* Why Shop With Us */}
      <section className="trust-section" aria-label="Store guarantees">
        <div className="container">
          <div className="trust-grid">
            <div className="trust-box">
              <ShieldCheck size={22} color="#8b1e3f" />
              <strong style={{ fontSize: 14 }}>Authentic Chikankari</strong>
              <p style={{ fontSize: 12.5, color: "var(--muted)" }}>
                Hand-embroidered cottons, modals &amp; mulmul checked before dispatch.
              </p>
            </div>
            <div className="trust-box">
              <Banknote size={22} color="#8b1e3f" />
              <strong style={{ fontSize: 14 }}>Cash on Delivery</strong>
              <p style={{ fontSize: 12.5, color: "var(--muted)" }}>
                Pay at your doorstep or via UPI — order in 30 seconds.
              </p>
            </div>
            <div className="trust-box">
              <Truck size={22} color="#8b1e3f" />
              <strong style={{ fontSize: 14 }}>Pan-India Express</strong>
              <p style={{ fontSize: 12.5, color: "var(--muted)" }}>
                Free delivery above ₹1,499 with live WhatsApp tracking updates.
              </p>
            </div>
            <div className="trust-box">
              <RefreshCw size={22} color="#8b1e3f" />
              <strong style={{ fontSize: 14 }}>7-Day Size Exchange</strong>
              <p style={{ fontSize: 12.5, color: "var(--muted)" }}>
                Need a different fit? Quick hassle-free size swap.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="reviews-section">
        <div className="container">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "baseline",
              gap: 8,
            }}
          >
            <div>
              <h2 className="section-heading">Loved by Customers</h2>
              <p className="section-sub">
                4.8 ★ average rating across {PRODUCTS.reduce((a, b) => a + b.reviewCount, 0)}+ verified orders
              </p>
            </div>
          </div>

          <div className="reviews-grid">
            {site.testimonials.map((t) => (
              <div key={t.id} className="review-card">
                <div style={{ display: "flex", gap: 2 }}>
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      size={14}
                      fill="#b8860b"
                      color="#b8860b"
                    />
                  ))}
                </div>
                <p style={{ fontSize: 13, lineHeight: 1.5, color: "var(--ink)" }}>
                  &ldquo;{t.text}&rdquo;
                </p>
                <div style={{ marginTop: "auto", paddingTop: 6 }}>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>
                    {t.name} · <span style={{ fontWeight: 500, color: "var(--muted)" }}>{t.city}</span>
                  </div>
                  <div style={{ fontSize: 11.5, color: "var(--primary)", fontWeight: 600 }}>
                    {t.product}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Strip */}
      <section className="ig-section">
        <div className="container">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div>
              <h2 className="section-heading">Spotted on {site.handle}</h2>
              <p className="section-sub">
                New studio arrivals &amp; daily styling reels on Instagram
              </p>
            </div>
            <Link
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-primary"
              style={{ padding: "8px 14px", fontSize: 13 }}
            >
              <InstagramIcon size={15} />
              Follow on Instagram
            </Link>
          </div>

          <div className="ig-grid">
            {igPhotos.map((src, i) => (
              <a
                key={i}
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ig-tile"
              >
                <img
                  src={asset(src)}
                  alt={`Kurti Collection Instagram look ${i + 1}`}
                  loading="lazy"
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
