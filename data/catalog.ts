export type CategoryKey =
  | "all"
  | "sets"
  | "anarkali"
  | "straight"
  | "dupatta"
  | "festive";

export interface ProductReview {
  author: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  category: Exclude<CategoryKey, "all">[];
  primaryCategory: string;
  price: number;
  originalPrice?: number;
  badge?: "Bestseller" | "New Arrival" | "Festive Pick" | "Top Rated";
  rating: number;
  reviewCount: number;
  inStock: boolean;
  color: string;
  colorHex: string;
  fabric: string;
  embroidery: string;
  fit: string;
  care: string;
  includes: string;
  images: string[];
  sizes: string[];
  description: string;
  highlights: string[];
  reviews: ProductReview[];
}

export const CATEGORIES: { key: CategoryKey; label: string; thumb: string }[] = [
  { key: "all", label: "All Kurtis", thumb: "/images/kurtis/crimson-sequin-front.jpg" },
  { key: "sets", label: "Kurti Sets", thumb: "/images/kurtis/black-front.jpg" },
  { key: "anarkali", label: "Anarkalis", thumb: "/images/kurtis/rani-pink-front.jpg" },
  { key: "straight", label: "Daily Cotton", thumb: "/images/kurtis/mustard-front.jpg" },
  { key: "dupatta", label: "Dupatta Sets", thumb: "/images/kurtis/lavender-dupatta-front.jpg" },
  { key: "festive", label: "Festive Edit", thumb: "/images/kurtis/wine-scallop-front.jpg" },
];

export const PRODUCTS: Product[] = [
  {
    id: "crimson-sequin",
    sku: "KC-101",
    name: "Crimson Sequin Chikankari Kurta Set",
    subtitle: "Modal cotton kurta & palazzo with micro-sequin work",
    category: ["sets", "festive"],
    primaryCategory: "Kurti Sets",
    price: 2699,
    originalPrice: 2999,
    badge: "Bestseller",
    rating: 4.9,
    reviewCount: 48,
    inStock: true,
    color: "Crimson Wine",
    colorHex: "#9E1B2B",
    fabric: "Pure Modal Cotton",
    embroidery: "Hand-done tonal Chikankari with delicate muqaish sequins",
    fit: "Relaxed straight fit · Kurta length 45\"",
    care: "Gentle hand wash separately in cold water; dry in shade",
    includes: "1 Embroidered Kurta + 1 Embroidered Palazzo",
    images: [
      "/images/kurtis/crimson-sequin-front.jpg",
      "/images/kurtis/crimson-sequin-back.jpg",
      "/images/kurtis/black-detail.jpg",
    ],
    sizes: ["36", "38", "40", "42", "44"],
    description:
      "Crafted in buttery-soft modal cotton, our Crimson Sequin Chikankari Set pairs traditional Lucknowi needlework with subtle muqaish shimmer. Ideal for intimate weddings, pujas, and evening celebrations.",
    highlights: [
      "Breathable modal cotton with soft fall",
      "Hand-embroidered floral yoke and scattered bootis",
      "Matching wide-leg palazzo with embroidered hem",
      "Pre-washed fabric with minimal shrinkage",
    ],
    reviews: [
      {
        author: "Pooja S.",
        city: "Jaipur",
        rating: 5,
        date: "Dec 2026",
        comment: "Gorgeous crimson shade and very comfortable for all-day festive wear.",
      },
      {
        author: "Neha K.",
        city: "Lucknow",
        rating: 5,
        date: "Nov 2026",
        comment: "Neat embroidery and true to size 38. Delivery was quick.",
      },
    ],
  },
  {
    id: "midnight-black",
    sku: "KC-102",
    name: "Midnight Black Chikankari Kurta Set",
    subtitle: "Tonal black-on-black floral jaali needlework",
    category: ["sets", "festive"],
    primaryCategory: "Kurti Sets",
    price: 2299,
    originalPrice: 2599,
    badge: "Top Rated",
    rating: 4.8,
    reviewCount: 62,
    inStock: true,
    color: "Obsidian Black",
    colorHex: "#1E1A20",
    fabric: "Viscose Georgette (with cotton inner)",
    embroidery: "Dense jaali & bakhiya floral yoke",
    fit: "Flattering straight silhouette · Kurta length 45\"",
    care: "Gentle hand wash or dry clean recommended",
    includes: "1 Kurta + 1 Matching Palazzo + Cotton Inner Slip",
    images: [
      "/images/kurtis/black-front.jpg",
      "/images/kurtis/black-back.jpg",
      "/images/kurtis/black-detail.jpg",
    ],
    sizes: ["36", "38", "40", "42", "44"],
    description:
      "A timeless all-black Chikankari two-piece elevated with dense bakhiya and jaali stitchwork. Comes with a breathable matching inner slip so you can style it effortlessly with oxidised silver jewellery.",
    highlights: [
      "Intricate tonal black thread embroidery front & back",
      "Includes soft pure-cotton inner lining",
      "Flowy georgette drape suited for evening outings",
    ],
    reviews: [
      {
        author: "Meera N.",
        city: "Pune",
        rating: 5,
        date: "Dec 2026",
        comment: "Black-on-black embroidery looks super premium in person!",
      },
    ],
  },
  {
    id: "rani-scallop",
    sku: "KC-103",
    name: "Rani Pink Scalloped Chikankari Anarkali",
    subtitle: "Flared mulmul Anarkali with cutwork V-neck & stole",
    category: ["anarkali", "festive"],
    primaryCategory: "Anarkalis",
    price: 2899,
    originalPrice: 3299,
    badge: "Festive Pick",
    rating: 4.9,
    reviewCount: 39,
    inStock: true,
    color: "Rani Magenta",
    colorHex: "#C81859",
    fabric: "Pure Mulmul Cotton",
    embroidery: "Hand-cut scalloped neckline & all-over tonal motif",
    fit: "16-kali flared Anarkali · Length 48\"",
    care: "Cold gentle hand wash; steam iron on low",
    includes: "1 Scalloped Anarkali + 1 Matching Neck Stole",
    images: [
      "/images/kurtis/rani-pink-front.jpg",
      "/images/kurtis/pastel-pink-back.jpg",
    ],
    sizes: ["36", "38", "40", "42", "44"],
    description:
      "Designed for twirl-worthy festive mornings, this pure mulmul Anarkali features delicate hand-finished scalloped edges along the V-neckline and voluminous kali panels.",
    highlights: [
      "Featherlight pure mulmul cotton",
      "Hand-crafted scalloped neckline detail",
      "Pairs with a matching lightweight stole",
    ],
    reviews: [
      {
        author: "Ananya V.",
        city: "Bengaluru",
        rating: 5,
        date: "Dec 2026",
        comment: "The flare and scallop neckline look dreamy. Loved the color!",
      },
    ],
  },
  {
    id: "mustard-gold",
    sku: "KC-104",
    name: "Sunlit Mustard Chikankari Kurta & Palazzo",
    subtitle: "Haldi-ready marigold kurta paired with ivory pants",
    category: ["sets", "straight"],
    primaryCategory: "Kurti Sets",
    price: 1899,
    originalPrice: 2199,
    badge: "Bestseller",
    rating: 4.8,
    reviewCount: 54,
    inStock: true,
    color: "Marigold Mustard",
    colorHex: "#D99216",
    fabric: "Breathable Cambric Cotton",
    embroidery: "Classic phanda & keel kangan yoke",
    fit: "Comfort straight cut · Kurta length 44\"",
    care: "Machine wash gentle cycle in cold water",
    includes: "1 Mustard Kurta + 1 Ivory Embroidered Palazzo",
    images: [
      "/images/kurtis/mustard-front.jpg",
      "/images/kurtis/mustard-back.jpg",
    ],
    sizes: ["36", "38", "40", "42", "44"],
    description:
      "Bright, airy, and versatile enough for Haldi ceremonies or sunny brunch days. Woven in crisp cambric cotton with delicate white Chikankari contrast embroidery.",
    highlights: [
      "100% breathable summer-friendly cambric cotton",
      "Crisp ivory threadwork across yoke, sleeves, and back motif",
      "Elasticated back-waist palazzo with deep pockets",
    ],
    reviews: [
      {
        author: "Sneha P.",
        city: "Ahmedabad",
        rating: 5,
        date: "Dec 2026",
        comment: "Wore it for my sister's Haldi — airy fabric and clean finishing.",
      },
    ],
  },
  {
    id: "rust-heritage",
    sku: "KC-105",
    name: "Rust Maroon 3-Piece Dupatta Set",
    subtitle: "Kurta, palazzo & crochet-tassel chiffon dupatta",
    category: ["sets", "dupatta", "festive"],
    primaryCategory: "Dupatta Sets",
    price: 2799,
    originalPrice: 3100,
    badge: "New Arrival",
    rating: 4.8,
    reviewCount: 27,
    inStock: true,
    color: "Terracotta Maroon",
    colorHex: "#8C2D22",
    fabric: "Soft Rayon Slub & Chiffon Dupatta",
    embroidery: "Hand-embroidered kurta with lace-edged dupatta",
    fit: "Tailored straight fit · Kurta length 45\"",
    care: "Hand wash separately in cold water",
    includes: "1 Kurta + 1 Palazzo + 1 Tasselled Dupatta (2.25m)",
    images: [
      "/images/kurtis/rust-dupatta-front.jpg",
      "/images/kurtis/rust-dupatta-back.jpg",
    ],
    sizes: ["36", "38", "40", "42", "44"],
    description:
      "A complete 3-piece ethnic ensemble in rich terracotta maroon, finished with fine Chikankari motifs and a lightweight dupatta bordered with handmade crochet tassels.",
    highlights: [
      "Complete 3-piece ready-to-wear set",
      "Crochet lace & tassel finishing on dupatta",
      "Rich earthy shade flattering on all skin tones",
    ],
    reviews: [
      {
        author: "Ritu M.",
        city: "Delhi",
        rating: 5,
        date: "Dec 2026",
        comment: "Love the dupatta tassels and the rich rust maroon tone.",
      },
    ],
  },
  {
    id: "lavender-mist",
    sku: "KC-106",
    name: "Lavender Mist 3-Piece Dupatta Set",
    subtitle: "Pastel lilac Chikankari kurta, pants & lace dupatta",
    category: ["sets", "dupatta"],
    primaryCategory: "Dupatta Sets",
    price: 2599,
    originalPrice: 2899,
    badge: "New Arrival",
    rating: 4.9,
    reviewCount: 31,
    inStock: true,
    color: "Pastel Lilac",
    colorHex: "#754AA3",
    fabric: "Soft Modal Cotton",
    embroidery: "Delicate ivory bootis & crochet-trim dupatta",
    fit: "Relaxed straight cut · Kurta length 45\"",
    care: "Gentle cold hand wash",
    includes: "1 Kurta + 1 Palazzo + 1 Ivory-Trim Dupatta",
    images: [
      "/images/kurtis/lavender-dupatta-front.jpg",
      "/images/kurtis/violet-back.jpg",
    ],
    sizes: ["36", "38", "40", "42", "44"],
    description:
      "Dreamy pastel lilac modal cotton elevated with crisp white Chikankari bootis and a matching dupatta edged with delicate ivory lace.",
    highlights: [
      "Soothing pastel shade great for daytime events",
      "Breathable modal fabric with smooth drape",
      "Full 3-piece set with embroidered bottoms",
    ],
    reviews: [
      {
        author: "Kavya R.",
        city: "Hyderabad",
        rating: 5,
        date: "Dec 2026",
        comment: "Exact pastel lavender color as shown in the studio photos!",
      },
    ],
  },
  {
    id: "wine-anarkali",
    sku: "KC-107",
    name: "Deep Wine Scalloped Anarkali",
    subtitle: "Floor-grazing cutwork hem & choker drape stole",
    category: ["anarkali", "festive"],
    primaryCategory: "Anarkalis",
    price: 2999,
    originalPrice: 3499,
    badge: "Festive Pick",
    rating: 4.9,
    reviewCount: 44,
    inStock: true,
    color: "Deep Wine",
    colorHex: "#6B1220",
    fabric: "Crushed Mul Cotton",
    embroidery: "Artisan scallop border & paisley Chikankari",
    fit: "Flared Anarkali silhouette · Length 49\"",
    care: "Gentle hand wash or dry clean",
    includes: "1 Wine Anarkali + 1 Matching Stole",
    images: [
      "/images/kurtis/wine-scallop-front.jpg",
      "/images/kurtis/crimson-sequin-back.jpg",
    ],
    sizes: ["36", "38", "40", "42", "44"],
    description:
      "Our signature festive statement piece in deep wine crushed mul cotton, showcasing intricate paisley Chikankari and hand-trimmed scalloped borders.",
    highlights: [
      "Statement scalloped hem & neckline",
      "Rich deep wine hue ideal for sangeet & reception nights",
      "Includes matching drape stole",
    ],
    reviews: [
      {
        author: "Divya T.",
        city: "Mumbai",
        rating: 5,
        date: "Dec 2026",
        comment: "Looks like a designer boutique piece at a very reasonable price.",
      },
    ],
  },
  {
    id: "cobalt-artisan",
    sku: "KC-108",
    name: "Royal Cobalt Chikankari Kurta",
    subtitle: "Rich indigo-blue hand-embroidered neckline kurta",
    category: ["straight"],
    primaryCategory: "Daily Cotton",
    price: 1599,
    originalPrice: 1799,
    rating: 4.7,
    reviewCount: 23,
    inStock: true,
    color: "Cobalt Blue",
    colorHex: "#1B468C",
    fabric: "Pure Soft Cotton",
    embroidery: "Intricate tepchi & shadow-work panel",
    fit: "Everyday straight fit · Kurta length 44\"",
    care: "Machine wash gentle in cold water",
    includes: "1 Hand-Embroidered Straight Kurta",
    images: [
      "/images/kurtis/cobalt-detail.jpg",
      "/images/kurtis/black-detail.jpg",
    ],
    sizes: ["36", "38", "40", "42", "44"],
    description:
      "An everyday wardrobe essential in vivid royal cobalt cotton, finished with dense tepchi and shadow-work Chikankari along the yoke. Style with white palazzos or denim.",
    highlights: [
      "Versatile workwear & college-friendly kurta",
      "Dense artisanal embroidery along placket",
      "100% pure breathable cotton",
    ],
    reviews: [
      {
        author: "Shruti G.",
        city: "Chandigarh",
        rating: 5,
        date: "Nov 2026",
        comment: "Rich cobalt color and super easy to pair with white pants.",
      },
    ],
  },
  {
    id: "meadow-lime",
    sku: "KC-109",
    name: "Meadow Lime Chikankari Kurta",
    subtitle: "Fresh pistachio-green straight everyday kurta",
    category: ["straight"],
    primaryCategory: "Daily Cotton",
    price: 1399,
    originalPrice: 1599,
    rating: 4.7,
    reviewCount: 29,
    inStock: true,
    color: "Pistachio Lime",
    colorHex: "#5C8A2F",
    fabric: "Fine Cotton Voile",
    embroidery: "Framed square yoke & sleeve cuffs",
    fit: "Breezy straight cut · Kurta length 44\"",
    care: "Gentle cold wash",
    includes: "1 Embroidered Cotton Kurta",
    images: [
      "/images/kurtis/lime-kurta-front.jpg",
      "/images/kurtis/mustard-back.jpg",
    ],
    sizes: ["36", "38", "40", "42", "44"],
    description:
      "Light as air in fine pistachio-lime cotton voile with a neat framed Chikankari neckline and cuffs. Built for humid afternoons, office hours, and casual errands.",
    highlights: [
      "Featherlight cotton voile weave",
      "Under ₹1,499 everyday boutique pick",
      "Clean geometric floral Chikankari yoke",
    ],
    reviews: [
      {
        author: "Tanvi B.",
        city: "Kolkata",
        rating: 5,
        date: "Dec 2026",
        comment: "So light and comfortable in warm weather!",
      },
    ],
  },
  {
    id: "blush-pastel",
    sku: "KC-110",
    name: "Blush Rose Chikankari Kurta Set",
    subtitle: "Powder-pink embroidered kurta & straight pants",
    category: ["sets", "straight"],
    primaryCategory: "Kurti Sets",
    price: 2199,
    originalPrice: 2499,
    badge: "Top Rated",
    rating: 4.8,
    reviewCount: 35,
    inStock: true,
    color: "Blush Pink",
    colorHex: "#D6779E",
    fabric: "Featherlight Modal Cotton",
    embroidery: "Back floral motif & embroidered trouser hems",
    fit: "Tailored straight cut · Kurta length 44\"",
    care: "Cold gentle hand wash",
    includes: "1 Blush Kurta + 1 Matching Straight Pant",
    images: [
      "/images/kurtis/pastel-pink-back.jpg",
      "/images/kurtis/lavender-dupatta-front.jpg",
    ],
    sizes: ["36", "38", "40", "42", "44"],
    description:
      "Soft powder-pink modal cotton detailed with delicate floral Chikankari on both front and back panels, paired with matching embroidered straight trousers.",
    highlights: [
      "Delicate floral back motif & trouser ankle work",
      "Soft non-sheer modal weave",
      "Ideal for brunches, gifting, and festive mornings",
    ],
    reviews: [
      {
        author: "Isha D.",
        city: "Surat",
        rating: 5,
        date: "Dec 2026",
        comment: "Gifted this to my mom and she loved the soft blush color.",
      },
    ],
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
