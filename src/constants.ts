import { Product } from "./types";

export const PRODUCTS: Product[] = [
  { 
    id: "1", 
    name: "Silver Chronograph v2", 
    price: 299, 
    rating: 4.9, 
    reviews: 124,
    image: "/src/assets/images/watch_silver_chronograph_1778995268936.png", 
    gallery: [
      "/src/assets/images/watch_silver_chronograph_1778995268936.png",
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80"
    ],
    category: "Chronograph", 
    description: "The Silver Chronograph v2 is a masterpiece of precision and minimalist design. Featuring a brushed 316L stainless steel case and a precise Japanese quartz movement, it is built for those who value timeless elegance.",
    specs: { "Movement": "Seiko Quartz", "Case": "316L Stainless Steel", "Diameter": "40mm", "Water Resistance": "5ATM" },
    inStock: true,
    accent: "trending",
    brand: "Chronos Heritage",
    stock: 10
  },
  { 
    id: "2", 
    name: "Midnight Stealth", 
    price: 349, 
    rating: 4.8, 
    reviews: 89,
    image: "/src/assets/images/watch_midnight_black_1778995287078.png", 
    gallery: ["/src/assets/images/watch_midnight_black_1778995287078.png"],
    category: "Minimalist", 
    description: "Wrapped in a matte black DLC coating, the Midnight Stealth is the ultimate expression of understated luxury. Perfect for evening wear and modern professional settings.",
    specs: { "Movement": "Swiss Ronda Quartz", "Case": "DLC Coated Steel", "Diameter": "38mm", "Strap": "Genuine Leather" },
    inStock: true,
    accent: "best-seller",
    brand: "Chronos Heritage",
    stock: 10
  },
  { 
    id: "3", 
    name: "Rose Gold Luxe", 
    price: 420, 
    rating: 5.0, 
    reviews: 42,
    image: "/src/assets/images/watch_rose_gold_luxe_1778995302542.png", 
    gallery: ["/src/assets/images/watch_rose_gold_luxe_1778995302542.png"],
    category: "Limited Edition", 
    description: "A tribute to classic watchmaking. The Rose Gold Luxe features an 18k rose gold plated bezel and a clean porcelain-white dial. Only 500 pieces available globally.",
    specs: { "Movement": "Automatic Sellita", "Case": "18k Rose Gold Plated", "Diameter": "41mm", "Limited": "342/500" },
    inStock: true,
    accent: "limited",
    brand: "Chronos Heritage",
    stock: 10
  },
  { 
    id: "4", 
    name: "Ocean Diver", 
    price: 550, 
    rating: 4.9, 
    reviews: 215,
    image: "/src/assets/images/watch_ocean_diver_1778996414567.png", 
    gallery: ["/src/assets/images/watch_ocean_diver_1778996414567.png"],
    category: "Sport", 
    description: "Engineered for the depths. The Ocean Diver features a unidirectional ceramic bezel, sapphire crystal, and 200m water resistance. A true professional's tool.",
    specs: { "Movement": "Automatic Miyota", "Case": "Brushed Steel", "Diameter": "42mm", "Water Resistance": "200M" },
    inStock: true,
    accent: "trending",
    brand: "Chronos Heritage",
    stock: 10
  },
  { 
    id: "5", 
    name: "Titanium Skeleton", 
    price: 1200, 
    rating: 5.0, 
    reviews: 12,
    image: "/src/assets/images/watch_titanium_skeleton_1778996430962.png", 
    gallery: ["/src/assets/images/watch_titanium_skeleton_1778996430962.png"],
    category: "Mechanical", 
    description: "Glimpse into the soul of time. The Titanium Skeleton exposes the intricate dance of gears and springs within a lightweight yet indestructible aerospace-grade titanium case.",
    specs: { "Movement": "Open-Heart Automatic", "Case": "Grade 5 Titanium", "Diameter": "40mm", "Crystal": "Skeleton Sapphire" },
    inStock: true,
    accent: "new-arrival",
    isNew: true,
    brand: "Chronos Heritage",
    stock: 10
  },
  { 
    id: "6", 
    name: "Emerald Executive", 
    price: 890, 
    rating: 4.8, 
    reviews: 56,
    image: "/src/assets/images/watch_emerald_executive_1778996448509.png", 
    gallery: ["/src/assets/images/watch_emerald_executive_1778996448509.png"],
    category: "Luxury", 
    description: "Command the room with the Emerald Executive. Its deep sunburst green dial paired with a rich mahogany leather strap is the perfect statement piece for the boardroom.",
    specs: { "Movement": "Swiss Automatic", "Case": "Polished Steel", "Diameter": "39mm", "Strap": "Alligator Leather" },
    inStock: true,
    accent: "best-seller",
    brand: "Chronos Heritage",
    stock: 10
  }
];

export const CATEGORIES = ["All", "Chronograph", "Minimalist", "Sport", "Mechanical", "Luxury", "Limited Edition"];
