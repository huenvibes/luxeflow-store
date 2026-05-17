export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  gallery: string[];
  category: string;
  description: string;
  specs: Record<string, string>;
  stock: number;
  inStock: boolean;
  accent: string;
  isNew?: boolean;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isLimitedEdition?: boolean;
  discountPrice?: number;
  tags?: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: "member" | "premium" | "admin";
  avatar: string;
  orders: Order[];
}

export interface Order {
  id: string;
  date: string;
  total: number;
  status: "Pending" | "Processing" | "Shipped" | "Delivered" | "Cancelled";
  items: CartItem[];
  image: string; // Preview image
  userId?: string;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  shippingAddress: {
    street: string;
    city: string;
    zipCode: string;
    country: string;
  };
  paymentMethod: string;
  notes?: string;
  coupon?: string;
  subtotal: number;
  shippingFee: number;
  discount: number;
}

export interface CheckoutFormData {
  name: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  zipCode: string;
  country: string;
  paymentMethod: string;
  notes?: string;
  coupon?: string;
}

export type Page = "home" | "product" | "cart" | "wishlist" | "checkout" | "tracking" | "profile" | "login" | "signup" | "forgot-password" | "admin";
