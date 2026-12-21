"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { CategoryKey, Product, PRODUCTS } from "@/data/catalog";
import { site } from "@/data/site";

export interface CartItem {
  productId: string;
  size: string;
  qty: number;
}

export interface AppliedCoupon {
  code: string;
  label: string;
  discount: number;
}

interface ShopContextValue {
  cart: CartItem[];
  wishlist: string[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeCategory: CategoryKey;
  setActiveCategory: (cat: CategoryKey) => void;
  isBagOpen: boolean;
  setIsBagOpen: (open: boolean) => void;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  quickAddProduct: Product | null;
  setQuickAddProduct: (product: Product | null) => void;
  couponCode: string;
  appliedCoupon: AppliedCoupon | null;
  couponError: string;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  addToCart: (productId: string, size: string, qty?: number, openBag?: boolean) => void;
  updateQty: (productId: string, size: string, qty: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  cartCount: number;
  subtotal: number;
  shippingFee: number;
  discountAmount: number;
  total: number;
  toast: string | null;
  showToast: (msg: string) => void;
}

const ShopContext = createContext<ShopContextValue | null>(null);

const CART_KEY = "kc_shop_cart_v1";
const WISHLIST_KEY = "kc_shop_wishlist_v1";
const COUPON_KEY = "kc_shop_coupon_v1";

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [couponCode, setCouponCode] = useState<string>("");
  const [couponError, setCouponError] = useState<string>("");
  const [hydrated, setHydrated] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("all");
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [quickAddProduct, setQuickAddProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_KEY);
      const savedWishlist = localStorage.getItem(WISHLIST_KEY);
      const savedCoupon = localStorage.getItem(COUPON_KEY);
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
      if (savedCoupon) setCouponCode(savedCoupon);
    } catch {
      // Ignore storage access issues
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
      localStorage.setItem(COUPON_KEY, couponCode);
    } catch {
      // Ignore storage write errors
    }
  }, [cart, wishlist, couponCode, hydrated]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const addToCart = useCallback(
    (productId: string, size: string, qty = 1, openBag = true) => {
      setCart((prev) => {
        const idx = prev.findIndex(
          (item) => item.productId === productId && item.size === size
        );
        if (idx >= 0) {
          const copy = [...prev];
          copy[idx] = { ...copy[idx], qty: copy[idx].qty + qty };
          return copy;
        }
        return [...prev, { productId, size, qty }];
      });
      const prod = PRODUCTS.find((p) => p.id === productId);
      showToast(
        prod ? `Added ${prod.name} (Size ${size}) to bag` : "Added to bag"
      );
      if (openBag) {
        setIsBagOpen(true);
      }
    },
    [showToast]
  );

  const updateQty = useCallback((productId: string, size: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) =>
        prev.filter((i) => !(i.productId === productId && i.size === size))
      );
      return;
    }
    setCart((prev) =>
      prev.map((i) =>
        i.productId === productId && i.size === size ? { ...i, qty } : i
      )
    );
  }, []);

  const removeFromCart = useCallback((productId: string, size: string) => {
    setCart((prev) =>
      prev.filter((i) => !(i.productId === productId && i.size === size))
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setCouponCode("");
    setCouponError("");
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        const next = exists
          ? prev.filter((id) => id !== productId)
          : [...prev, productId];
        showToast(exists ? "Removed from wishlist" : "Saved to wishlist");
        return next;
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.qty, 0),
    [cart]
  );

  const subtotal = useMemo(() => {
    return cart.reduce((acc, item) => {
      const prod = PRODUCTS.find((p) => p.id === item.productId);
      return acc + (prod ? prod.price * item.qty : 0);
    }, 0);
  }, [cart]);

  const appliedCoupon = useMemo<AppliedCoupon | null>(() => {
    if (!couponCode || subtotal === 0) return null;
    const match = site.coupons.find(
      (c) => c.code.toUpperCase() === couponCode.toUpperCase()
    );
    if (!match || subtotal < match.minOrder) return null;
    const discount =
      match.type === "percent"
        ? Math.round((subtotal * match.value) / 100)
        : match.value;
    return {
      code: match.code,
      label: match.label,
      discount: Math.min(discount, subtotal),
    };
  }, [couponCode, subtotal]);

  const applyCoupon = useCallback(
    (rawCode: string): boolean => {
      const clean = rawCode.trim().toUpperCase();
      if (!clean) {
        setCouponError("Please enter a coupon code");
        return false;
      }
      const match = site.coupons.find((c) => c.code === clean);
      if (!match) {
        setCouponError("Invalid code. Try CHIKAN10 or WELCOME150");
        return false;
      }
      if (subtotal < match.minOrder) {
        setCouponError(
          `Minimum order of ₹${match.minOrder.toLocaleString("en-IN")} required`
        );
        return false;
      }
      setCouponCode(match.code);
      setCouponError("");
      showToast(`Coupon ${match.code} applied!`);
      return true;
    },
    [subtotal, showToast]
  );

  const removeCoupon = useCallback(() => {
    setCouponCode("");
    setCouponError("");
  }, []);

  const shippingFee = useMemo(() => {
    if (subtotal === 0) return 0;
    return subtotal >= site.freeShippingThreshold ? 0 : site.shippingCharge;
  }, [subtotal]);

  const discountAmount = appliedCoupon ? appliedCoupon.discount : 0;
  const total = Math.max(0, subtotal - discountAmount + shippingFee);

  const value: ShopContextValue = {
    cart,
    wishlist,
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
    isBagOpen,
    setIsBagOpen,
    isWishlistOpen,
    setIsWishlistOpen,
    isMenuOpen,
    setIsMenuOpen,
    quickAddProduct,
    setQuickAddProduct,
    couponCode,
    appliedCoupon,
    couponError,
    applyCoupon,
    removeCoupon,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    toggleWishlist,
    isWishlisted,
    cartCount,
    subtotal,
    shippingFee,
    discountAmount,
    total,
    toast,
    showToast,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside ShopProvider");
  return ctx;
}
