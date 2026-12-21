"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Tag,
  X,
} from "lucide-react";
import { PRODUCTS } from "@/data/catalog";
import { site } from "@/data/site";
import { asset, formatINR } from "@/lib/base";
import { useShop } from "@/context/ShopContext";

type PaymentMode = "cod" | "upi" | "whatsapp";

interface ConfirmedOrder {
  orderId: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  paymentMode: PaymentMode;
  itemsSummary: string;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  whatsappText: string;
}

export function CheckoutView() {
  const {
    cart,
    subtotal,
    discountAmount,
    shippingFee,
    total,
    appliedCoupon,
    couponError,
    applyCoupon,
    removeCoupon,
    clearCart,
    showToast,
  } = useShop();

  const [couponInput, setCouponInput] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [pincode, setPincode] = useState("");
  const [paymentMode, setPaymentMode] = useState<PaymentMode>("cod");
  const [formError, setFormError] = useState("");

  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(
    null
  );
  const [showWaPreview, setShowWaPreview] = useState(false);

  const detailedItems = useMemo(() => {
    return cart
      .map((c) => {
        const product = PRODUCTS.find((p) => p.id === c.productId);
        return product ? { ...c, product } : null;
      })
      .filter(Boolean) as {
      productId: string;
      size: string;
      qty: number;
      product: (typeof PRODUCTS)[number];
    }[];
  }, [cart]);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    applyCoupon(couponInput);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!name.trim()) {
      setFormError("Please enter your full name.");
      return;
    }
    if (!/^[6-9][0-9]{9}$/.test(phone.trim())) {
      setFormError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (!address.trim() || !city.trim() || !stateName.trim()) {
      setFormError("Please complete your delivery street address, city, and state.");
      return;
    }
    if (!/^[1-9][0-9]{5}$/.test(pincode.trim())) {
      setFormError("Please enter a valid 6-digit pincode.");
      return;
    }

    const orderId = `KC-${Math.floor(10000 + Math.random() * 89999)}`;
    const lines = detailedItems
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.product.name} (Size ${item.size}) x${item.qty} = ${formatINR(item.product.price * item.qty)}`
      )
      .join("\n");

    const payLabel =
      paymentMode === "cod"
        ? "Cash on Delivery (COD)"
        : paymentMode === "upi"
        ? "UPI / Online Payment"
        : "WhatsApp Direct Order";

    const whatsappText = [
      `*New Order ${orderId} — ${site.name} (${site.handle})*`,
      ``,
      `*Items:*`,
      lines,
      ``,
      `Subtotal: ${formatINR(subtotal)}`,
      discountAmount > 0 ? `Discount (${appliedCoupon?.code}): -${formatINR(discountAmount)}` : "",
      `Shipping: ${shippingFee === 0 ? "FREE" : formatINR(shippingFee)}`,
      `*Total Payable: ${formatINR(total)}*`,
      `Payment Method: ${payLabel}`,
      ``,
      `*Delivery Address:*`,
      `${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `${address.trim()}, ${city.trim()}, ${stateName.trim()} - ${pincode.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

    setConfirmedOrder({
      orderId,
      customerName: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: city.trim(),
      state: stateName.trim(),
      pincode: pincode.trim(),
      paymentMode,
      itemsSummary: lines,
      subtotal,
      discount: discountAmount,
      shipping: shippingFee,
      total,
      whatsappText,
    });

    clearCart();
  };

  const handleOpenWhatsApp = (text: string) => {
    if (site.isPlaceholderWhatsApp) {
      setShowWaPreview(true);
      return;
    }
    const url = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const copyOrderText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast("Order message copied!");
    } catch {
      showToast("Please copy the text manually");
    }
  };

  if (confirmedOrder) {
    return (
      <section className="container" style={{ padding: "32px 0 64px", maxWidth: 680 }}>
        <div
          style={{
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-lg)",
            padding: 24,
            background: "#fff",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: 20 }}>
            <CheckCircle2
              size={48}
              color="#18794e"
              style={{ margin: "0 auto 10px" }}
            />
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: "var(--success)",
                background: "var(--success-bg)",
                padding: "4px 12px",
                borderRadius: 999,
              }}
            >
              Order Confirmed · {confirmedOrder.orderId}
            </span>
            <h1 className="font-serif" style={{ fontSize: 28, marginTop: 10 }}>
              Thank you, {confirmedOrder.customerName}!
            </h1>
            <p style={{ fontSize: 14, color: "var(--muted)", marginTop: 4 }}>
              Your order has been recorded. Send it to {site.handle} on
              WhatsApp for instant dispatch updates.
            </p>
          </div>

          <div
            style={{
              background: "var(--surface)",
              borderRadius: 12,
              padding: 16,
              fontSize: 13.5,
              marginBottom: 18,
              border: "1px solid var(--border)",
            }}
          >
            <div style={{ fontWeight: 700, marginBottom: 8 }}>Order Summary</div>
            <pre
              style={{
                whiteSpace: "pre-wrap",
                fontFamily: "inherit",
                color: "var(--muted)",
                lineHeight: 1.55,
              }}
            >
              {confirmedOrder.itemsSummary}
            </pre>
            <hr
              style={{
                border: "none",
                borderTop: "1px solid var(--border)",
                margin: "10px 0",
              }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
              <span>Total Payable ({confirmedOrder.paymentMode.toUpperCase()})</span>
              <span>{formatINR(confirmedOrder.total)}</span>
            </div>
            <div style={{ fontSize: 12.5, color: "var(--muted)", marginTop: 8 }}>
              Delivering to: {confirmedOrder.address}, {confirmedOrder.city},{" "}
              {confirmedOrder.state} - {confirmedOrder.pincode} (Phone:{" "}
              {confirmedOrder.phone})
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <button
              type="button"
              className="btn btn-whatsapp"
              style={{ flex: 1, minWidth: 220 }}
              onClick={() => handleOpenWhatsApp(confirmedOrder.whatsappText)}
            >
              <MessageCircle size={18} />
              Send Order on WhatsApp
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => copyOrderText(confirmedOrder.whatsappText)}
            >
              <Copy size={16} />
              Copy Receipt
            </button>
            <Link href="/" className="btn btn-outline-primary" style={{ width: "100%" }}>
              Continue Shopping
            </Link>
          </div>
        </div>

        {showWaPreview && (
          <div
            className="modal-backdrop"
            onClick={() => setShowWaPreview(false)}
          >
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 10,
                }}
              >
                <h3 style={{ fontSize: 16, fontWeight: 700 }}>
                  WhatsApp Order Preview (Demo)
                </h3>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Close"
                  onClick={() => setShowWaPreview(false)}
                >
                  <X size={18} />
                </button>
              </div>
              <p style={{ fontSize: 12.5, color: "var(--muted)", marginBottom: 10 }}>
                Currently using a placeholder WhatsApp number in{" "}
                <code>data/site.ts</code>. Copy this ready-to-send order message
                and DM it to{" "}
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--primary)", fontWeight: 700 }}
                >
                  {site.handle}
                </a>{" "}
                on Instagram or update <code>whatsappNumber</code> for live
                1-tap WhatsApp redirect.
              </p>
              <pre
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: 10,
                  padding: 12,
                  fontSize: 12.5,
                  whiteSpace: "pre-wrap",
                  fontFamily: "inherit",
                  marginBottom: 14,
                }}
              >
                {confirmedOrder.whatsappText}
              </pre>
              <div style={{ display: "flex", gap: 10 }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                  onClick={() => copyOrderText(confirmedOrder.whatsappText)}
                >
                  <Copy size={15} /> Copy Order Message
                </button>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  Open Instagram
                </a>
              </div>
            </div>
          </div>
        )}
      </section>
    );
  }

  if (detailedItems.length === 0) {
    return (
      <section className="container" style={{ padding: "56px 0 80px", textAlign: "center" }}>
        <ShoppingBag
          size={44}
          color="var(--muted)"
          style={{ margin: "0 auto 12px" }}
        />
        <h1 className="font-serif" style={{ fontSize: 26, marginBottom: 6 }}>
          Your bag is empty
        </h1>
        <p style={{ fontSize: 14, color: "var(--muted)", marginBottom: 18 }}>
          Add some hand-embroidered Chikankari kurtis before checking out.
        </p>
        <Link href="/#shop" className="btn btn-primary">
          Browse Kurtis
        </Link>
      </section>
    );
  }

  return (
    <section className="container" style={{ padding: "24px 0 64px" }}>
      <Link
        href="/"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          fontSize: 13,
          fontWeight: 600,
          color: "var(--muted)",
          marginBottom: 14,
        }}
      >
        <ArrowLeft size={15} /> Back to Store
      </Link>

      <h1 className="font-serif" style={{ fontSize: 28, marginBottom: 20 }}>
        Checkout
      </h1>

      <div className="checkout-grid">
        {/* Left: Shipping & Payment Form */}
        <form
          onSubmit={handlePlaceOrder}
          style={{
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-md)",
            padding: 18,
            background: "#fff",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <h2 style={{ fontSize: 17, fontWeight: 700 }}>
            1. Delivery Details
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
              gap: 12,
            }}
          >
            <div className="form-field">
              <label htmlFor="chk-name">Full Name *</label>
              <input
                id="chk-name"
                type="text"
                className="form-input"
                placeholder="e.g. Priya Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="chk-phone">Mobile Number (10-digit) *</label>
              <input
                id="chk-phone"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                className="form-input"
                placeholder="e.g. 9876543210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="chk-addr">House / Flat / Street Address *</label>
            <input
              id="chk-addr"
              type="text"
              className="form-input"
              placeholder="Flat 4B, Rose Residency, MG Road"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: 12,
            }}
          >
            <div className="form-field">
              <label htmlFor="chk-city">City *</label>
              <input
                id="chk-city"
                type="text"
                className="form-input"
                placeholder="Jaipur"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="chk-state">State *</label>
              <input
                id="chk-state"
                type="text"
                className="form-input"
                placeholder="Rajasthan"
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="chk-pin">Pincode *</label>
              <input
                id="chk-pin"
                type="text"
                inputMode="numeric"
                maxLength={6}
                className="form-input"
                placeholder="302001"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                required
              />
            </div>
          </div>

          <hr
            style={{
              border: "none",
              borderTop: "1px solid var(--border)",
              margin: "4px 0",
            }}
          />

          <h2 style={{ fontSize: 17, fontWeight: 700 }}>
            2. Payment Preference
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {[
              {
                key: "cod" as const,
                title: "Cash on Delivery (COD)",
                desc: "Pay in cash or UPI when your parcel arrives at your doorstep.",
              },
              {
                key: "upi" as const,
                title: "UPI / Online Payment (GPay · PhonePe · Paytm)",
                desc: "Receive our verified UPI QR / link right after placing your order.",
              },
              {
                key: "whatsapp" as const,
                title: "Confirm & Pay via WhatsApp",
                desc: "Send your cart directly to @kurti_collection_7788 for size & dispatch confirmation.",
              },
            ].map((opt) => (
              <label
                key={opt.key}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 10,
                  padding: 12,
                  borderRadius: 10,
                  border:
                    paymentMode === opt.key
                      ? "1.5px solid var(--primary)"
                      : "1px solid var(--border)",
                  background:
                    paymentMode === opt.key ? "var(--primary-soft)" : "#fff",
                  cursor: "pointer",
                }}
              >
                <input
                  type="radio"
                  name="paymentMode"
                  checked={paymentMode === opt.key}
                  onChange={() => setPaymentMode(opt.key)}
                  style={{ marginTop: 3 }}
                />
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{opt.title}</div>
                  <div style={{ fontSize: 12.5, color: "var(--muted)" }}>
                    {opt.desc}
                  </div>
                </div>
              </label>
            ))}
          </div>

          {formError && (
            <div
              style={{
                background: "#fdecec",
                color: "var(--danger)",
                padding: "10px 12px",
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              {formError}
            </div>
          )}

          <button type="submit" className="btn btn-primary" style={{ padding: "13px 20px", fontSize: 15 }}>
            Place Order · {formatINR(total)}
          </button>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              fontSize: 12,
              color: "var(--muted)",
            }}
          >
            <ShieldCheck size={15} color="#18794e" />
            100% Safe Order · 7-Day Easy Size Exchange
          </div>
        </form>

        {/* Right: Order Summary & Coupons */}
        <aside
          style={{
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-md)",
            padding: 18,
            background: "var(--surface)",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <h2 style={{ fontSize: 17, fontWeight: 700 }}>
            Order Summary ({detailedItems.reduce((a, b) => a + b.qty, 0)} items)
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {detailedItems.map((item) => (
              <div
                key={`${item.productId}-${item.size}`}
                style={{ display: "flex", gap: 10, alignItems: "center" }}
              >
                <img
                  src={asset(item.product.images[0])}
                  alt={item.product.name}
                  style={{
                    width: 54,
                    height: 68,
                    borderRadius: 7,
                    objectFit: "cover",
                  }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>
                    {item.product.name}
                  </div>
                  <div style={{ fontSize: 12, color: "var(--muted)" }}>
                    Size {item.size} × {item.qty}
                  </div>
                </div>
                <div style={{ fontWeight: 700, fontSize: 13.5 }}>
                  {formatINR(item.product.price * item.qty)}
                </div>
              </div>
            ))}
          </div>

          {/* Coupon Form */}
          <form onSubmit={handleApplyCoupon} style={{ display: "flex", gap: 8 }}>
            <div style={{ position: "relative", flex: 1 }}>
              <input
                type="text"
                className="form-input"
                placeholder="Coupon code (CHIKAN10)"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-secondary">
              Apply
            </button>
          </form>

          {couponError && (
            <p style={{ fontSize: 12, color: "var(--danger)", fontWeight: 600 }}>
              {couponError}
            </p>
          )}

          {appliedCoupon && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                background: "var(--success-bg)",
                color: "var(--success)",
                padding: "8px 10px",
                borderRadius: 8,
                fontSize: 12.5,
                fontWeight: 700,
              }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                <Tag size={14} /> {appliedCoupon.code} applied (-
                {formatINR(appliedCoupon.discount)})
              </span>
              <button type="button" onClick={removeCoupon}>
                Remove
              </button>
            </div>
          )}

          <div
            style={{
              borderTop: "1px solid var(--border)",
              paddingTop: 12,
              display: "flex",
              flexDirection: "column",
              gap: 8,
              fontSize: 13.5,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "var(--muted)" }}>Subtotal</span>
              <span>{formatINR(subtotal)}</span>
            </div>
            {discountAmount > 0 && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  color: "var(--success)",
                }}
              >
                <span>Coupon Discount</span>
                <span>-{formatINR(discountAmount)}</span>
              </div>
            )}
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "var(--muted)" }}>Shipping</span>
              <span style={{ color: shippingFee === 0 ? "var(--success)" : "inherit" }}>
                {shippingFee === 0 ? "FREE" : formatINR(shippingFee)}
              </span>
            </div>
            <div
              style={{
                borderTop: "1px solid var(--border)",
                paddingTop: 10,
                display: "flex",
                justifyContent: "space-between",
                fontSize: 17,
                fontWeight: 800,
              }}
            >
              <span>Total</span>
              <span>{formatINR(total)}</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
