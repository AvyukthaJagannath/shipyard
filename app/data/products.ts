export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#6c8cff",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "trail-blazer",
    name: "Trail Blazer",
    tagline: "Grippy off-road shoes for rough terrain.",
    price: 149,
    category: "Sneakers",
    emoji: "🥾",
    accent: "#4caf50",
    description:
      "Rugged trail runners with deep lugs and a protective rock plate.",
    specs: ["Vibram outsole", "Water-resistant mesh", "360g per shoe", "4mm lugs"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#a06cff",
    description:
      "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
  },
  {
    id: "echo-speaker",
    name: "Echo Speaker",
    tagline: "A pocket speaker that fills a room.",
    price: 59,
    category: "Audio",
    emoji: "🔊",
    accent: "#ff7043",
    description:
      "Portable 360-degree Bluetooth speaker with rich bass and 12-hour playtime.",
    specs: ["360° sound", "12h battery", "IP67 waterproof", "Bluetooth 5.3"],
  },
  {
    id: "time-keeper",
    name: "Time Keeper",
    tagline: "A smartwatch that tracks everything.",
    price: 199,
    category: "Wearables",
    emoji: "⌚",
    accent: "#26a69a",
    description:
      "AMOLED smartwatch with built-in GPS, heart rate monitoring, and 7-day battery.",
    specs: ["AMOLED display", "Built-in GPS", "7-day battery", "5ATM water resistant"],
  },
  {
    id: "focus-band",
    name: "Focus Band",
    tagline: "A minimalist fitness tracker.",
    price: 69,
    category: "Wearables",
    emoji: "📿",
    accent: "#ec407a",
    description:
      "Screen-free wellness band that tracks sleep, recovery, and daily strain.",
    specs: ["14-day battery", "Sleep & HRV tracking", "Lightweight nylon strap", "Waterproof"],
  },
  {
    id: "power-brick",
    name: "Power Brick",
    tagline: "A fast charger for every device.",
    price: 49,
    category: "Gadgets",
    emoji: "🔋",
    accent: "#ffa726",
    description:
      "Compact 65W GaN charger with dual USB-C ports and foldable prongs.",
    specs: ["65W GaN fast charge", "2x USB-C + 1x USB-A", "Foldable plug", "120g weight"],
  },
  {
    id: "clip-cam",
    name: "Clip Cam",
    tagline: "A tiny action camera for any adventure.",
    price: 119,
    category: "Gadgets",
    emoji: "📷",
    accent: "#42a5f5",
    description:
      "Thumb-sized 4K stabilized camera with a magnetic mount for hands-free POV video.",
    specs: ["4K 60fps video", "Magnetic mount", "FlowState stabilization", "Waterproof to 10m"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}