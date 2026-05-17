import React, { createContext, useContext, useState, useEffect, useMemo } from "react";
import { 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  deleteDoc, 
  collection, 
  onSnapshot, 
  query, 
  where, 
  orderBy, 
  serverTimestamp,
  getDocs,
  writeBatch,
  getDocFromServer
} from "firebase/firestore";
import { db } from "../lib/firebase";
import { Product, CartItem, UserProfile, Order, CheckoutFormData } from "../types";
import { PRODUCTS as initialProducts } from "../constants";

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: null,
      email: null,
      emailVerified: null,
      isAnonymous: null,
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

interface EcommerceContextType {
  products: Product[];
  categories: string[];
  cart: CartItem[];
  wishlist: string[];
  toasts: { id: number; message: string; type: "success" | "error" }[];
  isInitialLoading: boolean;
  allOrders: Order[];
  addToCart: (product: Product) => Promise<void>;
  removeFromCart: (id: string) => Promise<void>;
  updateQuantity: (id: string, delta: number) => Promise<void>;
  toggleWishlist: (id: string) => Promise<void>;
  addToast: (message: string, type?: "success" | "error") => void;
  clearCart: () => Promise<void>;
  placeOrder: (formData: CheckoutFormData) => Promise<string>;
  updateProduct: (id: string, updates: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  createProduct: (product: Partial<Product>) => Promise<void>;
  updateOrderStatus: (orderId: string, status: Order['status']) => Promise<void>;
  createCategory: (name: string) => Promise<void>;
  deleteCategory: (name: string) => Promise<void>;
  fetchOrder: (orderId: string) => Promise<Order | null>;
  fetchAllOrders: () => Promise<void>;
  cartTotal: number;
  cartCount: number;
}

const EcommerceContext = createContext<EcommerceContextType | undefined>(undefined);

export const EcommerceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>(["All"]);
  const [cart, setCart] = useState<CartItem[]>(() => {
    const localCart = localStorage.getItem("guest_cart");
    return localCart ? JSON.parse(localCart) : [];
  });
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const localWish = localStorage.getItem("guest_wishlist");
    return localWish ? JSON.parse(localWish) : [];
  });
  const [toasts, setToasts] = useState<{ id: number; message: string; type: "success" | "error" }[]>([]);
  const [allOrders, setAllOrders] = useState<Order[]>([]);
  const [isInitialLoading, setIsInitialLoading] = useState(true);

  const fetchOrder = async (orderId: string) => {
    try {
      const orderRef = doc(db, "orders", orderId);
      const snap = await getDoc(orderRef);
      if (snap.exists()) {
        const order = { id: snap.id, ...snap.data() } as Order;
        setAllOrders(prev => {
          const exists = prev.find(o => o.id === order.id);
          if (exists) return prev.map(o => o.id === order.id ? order : o);
          return [...prev, order];
        });
        return order;
      }
      return null;
    } catch (error) {
      console.error("Failed to fetch order:", error);
      return null;
    }
  };

  const fetchAllOrders = async () => {
    try {
      const snap = await getDocs(query(collection(db, "orders"), orderBy("createdAt", "desc")));
      const orders = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Order));
      setAllOrders(orders);
    } catch (error) {
      console.error("Failed to fetch all orders:", error);
    }
  };

  const addToast = (message: string, type: "success" | "error" = "success") => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  // Persist cart/wishlist to localStorage
  useEffect(() => {
    localStorage.setItem("guest_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("guest_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // 1. Initial Connection Test & Data Seeding
  useEffect(() => {
    async function init() {
      try {
        // Test connection
        await getDocFromServer(doc(db, 'test', 'connection')).catch(() => {});
        
        // Load Products
        onSnapshot(collection(db, "products"), (snap) => {
          if (!snap.empty) {
            setProducts(snap.docs.map(d => ({ id: d.id, ...d.data() } as Product)));
          } else {
            initSeed();
          }
        });

        async function initSeed() {
            const batch = writeBatch(db);
            initialProducts.forEach(p => {
              const ref = doc(collection(db, "products"));
              batch.set(ref, { 
                ...p, 
                id: ref.id,
                brand: "Chronos Heritage",
                stock: 50,
                createdAt: serverTimestamp() 
              });
            });
            await batch.commit();
        }

        // Load Categories
        const catSnap = await getDocs(collection(db, "categories"));
        if (catSnap.empty) {
          const uniqueCats = Array.from(new Set(initialProducts.map(p => p.category)));
          const batch = writeBatch(db);
          uniqueCats.forEach(cat => {
            const ref = doc(collection(db, "categories"));
            batch.set(ref, { name: cat, createdAt: serverTimestamp() });
          });
          await batch.commit();
          setCategories(["All", ...uniqueCats]);
        } else {
          setCategories(["All", ...catSnap.docs.map(d => d.data().name)]);
        }

      } catch (error) {
        console.error("Initialization error:", error);
      } finally {
        setIsInitialLoading(false);
      }
    }
    init();
  }, []);

  const addToCart = async (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, {
        id: product.id,
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1
      }];
    });
    addToast(`${product.name} added to your bag.`);
  };

  const removeFromCart = async (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
    addToast("Removed from bag.");
  };

  const updateQuantity = async (id: string, delta: number) => {
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const toggleWishlist = async (id: string) => {
    setWishlist(prev => {
      if (prev.includes(id)) {
        addToast("Removed from wishlist.");
        return prev.filter(p => p !== id);
      }
      addToast("Added to wishlist.");
      return [...prev, id];
    });
  };

  const clearCart = async () => {
    setCart([]);
  };

  const placeOrder = async (formData: CheckoutFormData) => {
    if (cart.length === 0) throw new Error("Invalid order state");
    
    const orderId = `#CH-${Math.floor(1000 + Math.random() * 9000)}`;
    const path = `orders/${orderId}`;
    
    try {
      const batch = writeBatch(db);
      
      const subtotal = cartTotal;
      const shippingFee = subtotal > 1000 ? 0 : 50;
      const discount = formData.coupon === "LUXURY" ? subtotal * 0.1 : 0;
      const total = subtotal + shippingFee - discount;

      for (const item of cart) {
        const prodRef = doc(db, "products", item.id);
        const prodSnap = await getDoc(prodRef);
        if (prodSnap.exists()) {
           const currentStock = prodSnap.data().stock || 0;
           const newStock = Math.max(0, currentStock - item.quantity);
           batch.update(prodRef, { 
             stock: newStock,
             inStock: newStock > 0
           });
        }
      }

      const orderRef = doc(db, "orders", orderId);
      const orderData: Order = {
        id: orderId,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        subtotal,
        shippingFee,
        discount,
        total,
        status: "Pending",
        items: cart,
        image: cart[0].image,
        userId: "guest",
        customerName: formData.name,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        shippingAddress: {
          street: formData.street,
          city: formData.city,
          zipCode: formData.zipCode,
          country: formData.country,
        },
        paymentMethod: formData.paymentMethod,
        notes: formData.notes,
        coupon: formData.coupon
      };

      batch.set(orderRef, {
        ...orderData,
        createdAt: serverTimestamp()
      });

      await batch.commit();
      setCart([]);
      addToast("Order placed successfully. Thank you for your trust.");
      return orderId;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
      throw error;
    }
  };

  const createProduct = async (prod: Partial<Product>) => {
    try {
      const ref = doc(collection(db, "products"));
      await setDoc(ref, { 
        ...prod, 
        id: ref.id, 
        rating: 5.0, 
        reviews: 0, 
        createdAt: serverTimestamp() 
      });
      addToast("Product created successfully.");
    } catch (error) {
       addToast("Failed to create product.", "error");
    }
  };

  const updateProduct = async (id: string, updates: Partial<Product>) => {
    try {
      await updateDoc(doc(db, "products", id), updates);
      addToast("Product updated.");
    } catch (error) {
       addToast("Failed to update product.", "error");
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      await deleteDoc(doc(db, "products", id));
      addToast("Product deleted.");
    } catch (error) {
       addToast("Failed to delete product.", "error");
    }
  };

  const updateOrderStatus = async (orderId: string, status: Order['status']) => {
    try {
      await updateDoc(doc(db, "orders", orderId), { status });
      addToast(`Order ${orderId} marked as ${status}`);
    } catch (error) {
      addToast("Failed to update order status.", "error");
    }
  };

  const createCategory = async (name: string) => {
    try {
      await setDoc(doc(collection(db, "categories")), { name, createdAt: serverTimestamp() });
      addToast("Category added.");
      const snap = await getDocs(collection(db, "categories"));
      setCategories(["All", ...snap.docs.map(d => d.data().name)]);
    } catch (error) {
      addToast("Failed to add category.", "error");
    }
  };

  const deleteCategory = async (name: string) => {
    try {
      const snap = await getDocs(query(collection(db, "categories"), where("name", "==", name)));
      if (!snap.empty) {
        await deleteDoc(snap.docs[0].ref);
        addToast("Category removed.");
        setCategories(prev => prev.filter(c => c !== name));
      }
    } catch (error) {
      addToast("Failed to remove category.", "error");
    }
  };

  const cartTotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);
  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  return (
    <EcommerceContext.Provider value={{
      products, categories, cart, wishlist, toasts, isInitialLoading,
      allOrders, fetchOrder, fetchAllOrders,
      addToCart, removeFromCart, updateQuantity, toggleWishlist, addToast, clearCart, placeOrder,
      createProduct, updateProduct, deleteProduct, updateOrderStatus, createCategory, deleteCategory,
      cartTotal, cartCount
    }}>
      {children}
    </EcommerceContext.Provider>
  );
};

export const useEcommerce = () => {
  const context = useContext(EcommerceContext);
  if (context === undefined) {
    throw new Error("useEcommerce must be used within an EcommerceProvider");
  }
  return context;
};
