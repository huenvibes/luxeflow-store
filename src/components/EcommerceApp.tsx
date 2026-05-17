import React, { useState, useEffect, useMemo } from "react";
import { 
  Search, 
  Heart, 
  ShoppingBag, 
  Bell, 
  User, 
  Star, 
  ChevronRight, 
  Filter, 
  Clock, 
  Package, 
  CreditCard,
  ArrowUpRight,
  Menu,
  X,
  ChevronLeft,
  Minus,
  Plus,
  Truck,
  ShieldCheck,
  RefreshCcw,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Facebook,
  Twitter,
  Instagram,
  ArrowRight,
  Eye,
  EyeOff,
  LogOut,
  LayoutDashboard,
  Mail,
  Lock,
  Github
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useEcommerce } from "../context/EcommerceContext";
import { Product, Page, CartItem, Order, CheckoutFormData } from "../types";

// --- Helper Components ---

const Badge = ({ children, variant = "default" }: { children: React.ReactNode, variant?: "default" | "outline" | "primary" }) => (
  <span className={`px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full ${
    variant === "primary" ? "bg-black text-white" : 
    variant === "outline" ? "bg-white border border-slate-200 text-slate-800" :
    "bg-slate-100 text-slate-600"
  }`}>
    {children}
  </span>
);

const SectionHeader = ({ title, subtitle, onSeeAll }: { title: string, subtitle?: string, onSeeAll?: () => void }) => (
  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 px-6 sm:px-0">
    <div>
      <h2 className="text-3xl sm:text-4xl font-display font-medium tracking-tight text-slate-900">{title}</h2>
      {subtitle && <p className="text-slate-500 mt-2 text-sm">{subtitle}</p>}
    </div>
    {onSeeAll && (
      <button onClick={onSeeAll} className="group flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-black transition-colors uppercase tracking-[0.1em]">
        Explore More <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
      </button>
    )}
  </div>
);

const Stars = ({ rating }: { rating: number }) => (
  <div className="flex items-center gap-0.5">
    {[...Array(5)].map((_, i) => (
      <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(rating) ? "fill-amber-400 text-amber-400" : "text-slate-200"}`} />
    ))}
  </div>
);

// --- Main Application Component ---

export default function EcommerceApp() {
  const { 
    products, categories, cart, wishlist, cartTotal, cartCount, isInitialLoading,
    addToCart, removeFromCart, updateQuantity, toggleWishlist, 
    toasts, addToast, clearCart, placeOrder 
  } = useEcommerce();

  const [activePage, setActivePage] = useState<Page>("home");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const [lastOrderId, setLastOrderId] = useState<string | null>(null);

  const viewProduct = (product: Product) => {
    setSelectedProduct(product);
    setActivePage("product");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // --- Sub-pages ---

  const ToastContainer = () => (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-3 pointer-events-none">
       <AnimatePresence>
          {toasts.map(t => (
            <motion.div 
              key={t.id}
              initial={{ opacity: 0, x: 20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className={`pointer-events-auto flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl backdrop-blur-xl border ${
                t.type === 'success' ? "bg-white/90 border-emerald-100 text-slate-900" : "bg-rose-50/90 border-rose-100 text-rose-600"
              }`}
            >
               {t.type === 'success' ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <AlertCircle className="w-5 h-5 text-rose-500" />}
               <span className="text-xs font-bold uppercase tracking-widest">{t.message}</span>
            </motion.div>
          ))}
       </AnimatePresence>
    </div>
  );
  const HomePage = () => (
    <div className="space-y-24">
      {/* Hero */}
      <section className="px-4 sm:px-6">
        <div className="max-w-[1500px] mx-auto relative h-[500px] sm:h-[650px] rounded-[40px] overflow-hidden bg-slate-900">
          <img 
            src="/src/assets/images/chronos_hero_banner_1778995248489.png" 
            alt="Hero" 
            className="absolute inset-0 w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          <div className="absolute inset-0 flex flex-col justify-end p-8 sm:p-20 text-white max-w-3xl">
             <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8 }}
             >
                <div className="flex items-center gap-3 mb-6">
                   <div className="w-px h-6 bg-white/40"></div>
                   <span className="text-xs font-bold uppercase tracking-[0.3em]">Exclusive Edition 2026</span>
                </div>
                <h1 className="text-5xl sm:text-7xl font-display font-medium leading-[0.95] tracking-tight mb-8">
                  The Essence of <br/><span className="text-white/40 italic font-light">Eternity.</span>
                </h1>
                <p className="text-white/60 text-lg mb-10 max-w-md font-light leading-relaxed">
                  Discover the Heritage Series. Engineered with grade-5 titanium and sapphire glass for a life of exploration.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button onClick={() => setActiveCategory("Limited Edition")} className="px-10 py-5 bg-white text-slate-900 rounded-2xl font-bold text-sm uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-black/20">
                    Explore Now
                  </button>
                  <button className="px-10 py-5 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-2xl font-bold text-sm uppercase tracking-widest hover:bg-white/20 transition-all">
                    Our Story
                  </button>
                </div>
             </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Grid */}
      <section className="max-w-7xl mx-auto px-6">
        <SectionHeader title="Curated Picks" subtitle="Hand-selected by our master watchmakers for this season." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.slice(0, 3).map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onView={viewProduct} 
              onToggleWishlist={toggleWishlist} 
              onAddToCart={addToCart} 
              isWishlisted={wishlist.includes(product.id)} 
            />
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="px-6">
        <div className="max-w-7xl mx-auto rounded-[32px] bg-[#0A0A0A] p-12 sm:p-20 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-500/10 to-transparent"></div>
          <div className="space-y-8 flex-1 text-center md:text-left z-10">
            <span className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.4em]">Membership Perk</span>
            <h2 className="text-4xl sm:text-5xl font-display text-white leading-tight">Join the Circle. <br/>Save 15% on First Order.</h2>
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center md:justify-start">
              <input type="email" placeholder="Your aesthetic email..." className="w-full sm:w-80 px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-white/30 transition-all" />
              <button onClick={() => addToast("Subscribed to the newsletter.", "success")} className="px-8 py-4 bg-white text-slate-900 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-slate-100 transition-all">Subscribe</button>
            </div>
          </div>
          <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-gradient-to-br from-white/10 to-transparent flex items-center justify-center backdrop-blur-3xl border border-white/5 relative">
            <ShoppingBag className="w-16 h-16 text-white/20" />
            <div className="absolute inset-0 animate-pulse bg-blue-500/5 blur-[60px] rounded-full"></div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="max-w-7xl mx-auto px-6">
        <SectionHeader title="The New Vanguard" subtitle="Innovative materials meet traditional movements." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
           {(activeCategory === "All" ? products : products.filter(p => p.category === activeCategory)).map(p => (
             <ProductCard 
               key={p.id} 
               product={p} 
               onView={viewProduct} 
               onToggleWishlist={toggleWishlist} 
               onAddToCart={addToCart} 
               isWishlisted={wishlist.includes(p.id)} 
             />
           ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-xs font-bold text-brand-primary uppercase tracking-widest mb-4">What Our Collectors Say</p>
            <h2 className="text-4xl font-display font-medium">A Community of Precision</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Julian Voss", text: "The Midnight Stealth is even more stunning in person. Precise, weighty, and perfectly understated.", role: "Creative Director" },
              { name: "Elena Ricci", text: "Exceptional service. The personal concierge helped me find the perfect gift for my husband.", role: "Architect" },
              { name: "Marcus Thorne", text: "Finally a watch store that understands minimalist luxury. The Titanium Skeleton is a work of art.", role: "Tech Founder" }
            ].map((t, i) => (
              <div key={i} className="bg-white p-10 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl transition-all">
                <div className="flex items-center gap-1 mb-6 text-amber-400">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <p className="text-slate-600 italic mb-8 leading-relaxed">"{t.text}"</p>
                <div>
                  <p className="font-bold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-400 font-medium">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );

// --- Shared Components ---

interface ProductCardProps {
  product: Product;
  onView: (p: Product) => void;
  onToggleWishlist: (id: string) => void;
  onAddToCart: (p: Product) => void;
  isWishlisted: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onView, onToggleWishlist, onAddToCart, isWishlisted }) => (
  <motion.div 
    layout
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="group"
  >
    <div 
      onClick={() => onView(product)}
      className="relative aspect-[3/4] rounded-[32px] overflow-hidden bg-[#F5F5F7] mb-6 cursor-pointer"
    >
      <img 
        src={product.image} 
        alt={product.name} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
      />
      <div className="absolute top-4 left-4 flex flex-col gap-2">
         {product.isNew && <Badge variant="primary">New Arrival</Badge>}
         {product.isFeatured && <Badge variant="outline">Featured</Badge>}
         {product.isBestSeller && <Badge variant="outline">Best Seller</Badge>}
         {product.isLimitedEdition && <Badge variant="outline">Limited Edition</Badge>}
         {product.stock <= 5 && product.stock > 0 && <Badge variant="outline">Only {product.stock} left</Badge>}
         {product.stock === 0 && <Badge variant="outline">Sold Out</Badge>}
      </div>
      <button 
        onClick={(e) => { e.stopPropagation(); onToggleWishlist(product.id); }}
        className={`absolute top-4 right-4 p-2.5 rounded-full transition-all ${
          isWishlisted ? "bg-rose-50 text-rose-500" : "bg-white/80 backdrop-blur-md text-slate-400 hover:text-rose-500"
        }`}
      >
        <Heart className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`} />
      </button>
      <div className="absolute inset-x-4 bottom-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
         <button 
           disabled={product.stock === 0}
           onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
           className="w-full py-4 bg-black text-white rounded-2xl text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-2xl hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
         >
            <ShoppingBag className="w-4 h-4" />
            {product.stock === 0 ? "Sold Out" : "Add to Bag"}
         </button>
      </div>
    </div>
    <div>
      <div className="flex items-center justify-between mb-1">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{product.category}</p>
        <div className="flex items-center gap-1">
          <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
          <span className="text-[10px] font-bold text-slate-600">{product.rating}</span>
        </div>
      </div>
      <h3 onClick={() => onView(product)} className="font-display font-medium text-lg text-slate-900 group-hover:text-brand-primary transition-colors cursor-pointer mb-2">{product.name}</h3>
      <p className="text-xl font-display font-semibold tracking-tight text-slate-900">${product.price.toLocaleString()}</p>
    </div>
  </motion.div>
);

  const ProductDetailsPage = () => {
    if (!selectedProduct) return null;
    const [activeImg, setActiveImg] = useState(selectedProduct.image);

    return (
      <div className="max-w-7xl mx-auto px-6 py-12">
        <button onClick={() => setActivePage("home")} className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-black transition-colors mb-12 uppercase tracking-widest">
           <ChevronLeft className="w-4 h-4" /> Back to Collection
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Gallery */}
          <div className="space-y-6">
            <div className="aspect-square rounded-[40px] overflow-hidden bg-slate-50 border border-slate-100">
              <img src={activeImg} alt={selectedProduct.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex gap-4">
              {selectedProduct.gallery.map((img, i) => (
                <button 
                  key={i} 
                  onClick={() => setActiveImg(img)}
                  className={`w-24 h-24 rounded-2xl overflow-hidden border-2 transition-all ${activeImg === img ? "border-black scale-105" : "border-transparent opacity-60 hover:opacity-100"}`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="space-y-10">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <Badge variant="primary">{selectedProduct.category}</Badge>
                {selectedProduct.brand && <Badge variant="outline">{selectedProduct.brand}</Badge>}
                {selectedProduct.isNew && <Badge variant="outline">New Arrival</Badge>}
                {selectedProduct.isFeatured && <Badge variant="outline">Featured</Badge>}
                {selectedProduct.isBestSeller && <Badge variant="outline">Best Seller</Badge>}
                {selectedProduct.isLimitedEdition && <Badge variant="outline">Limited Edition</Badge>}
                {selectedProduct.stock === 0 && <Badge variant="outline">Sold Out</Badge>}
              </div>
              <h1 className="text-4xl sm:text-5xl font-display font-medium text-slate-900 mb-4 tracking-tight leading-tight">{selectedProduct.name}</h1>
              <div className="flex items-center gap-4">
                <p className="text-3xl font-display font-semibold text-slate-900">${selectedProduct.price.toLocaleString()}</p>
                <div className="w-px h-6 bg-slate-200"></div>
                <div className="flex items-center gap-2">
                  <Stars rating={selectedProduct.rating} />
                  <span className="text-sm font-bold text-slate-400">({selectedProduct.reviews} collector reviews)</span>
                </div>
              </div>
            </div>

            <p className="text-slate-600 text-lg leading-relaxed font-light">
              {selectedProduct.description}
            </p>

            <div className="grid grid-cols-2 gap-6 py-8 border-y border-slate-100">
               {Object.entries(selectedProduct.specs).map(([k, v]) => (
                 <div key={k}>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{k}</p>
                   <p className="text-sm font-semibold text-slate-900">{v}</p>
                 </div>
               ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                disabled={selectedProduct.stock === 0}
                onClick={() => addToCart(selectedProduct)}
                className="flex-1 py-5 bg-black text-white rounded-2xl font-bold text-sm uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-black/10 active:scale-95 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingBag className="w-5 h-5" />
                {selectedProduct.stock === 0 ? "Sold Out" : "Add to Bag"}
              </button>
              <button 
                onClick={() => toggleWishlist(selectedProduct.id)}
                className={`p-5 rounded-2xl border flex items-center justify-center transition-all ${
                  wishlist.includes(selectedProduct.id) ? "bg-rose-50 border-rose-100 text-rose-500" : "bg-white border-slate-200 text-slate-400 hover:text-rose-500"
                }`}
              >
                <Heart className={`w-6 h-6 ${wishlist.includes(selectedProduct.id) ? "fill-current" : ""}`} />
              </button>
            </div>

            <div className="space-y-4 pt-10">
               <div className="flex items-center gap-4 text-xs font-bold text-slate-500 uppercase tracking-widest">
                  <Truck className="w-4 h-4 text-emerald-500" />
                  <span>Complimentary Shipping & 30-Day Returns</span>
               </div>
               <div className="flex items-center gap-4 text-xs font-bold text-slate-500 uppercase tracking-widest">
                  <ShieldCheck className="w-4 h-4 text-blue-500" />
                  <span>2-Year International Warranty Included</span>
               </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-32">
          <SectionHeader title="You May Also Like" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
             {products.filter(p => p.id !== selectedProduct.id).slice(0, 4).map(p => (
               <ProductCard 
                 key={p.id} 
                 product={p} 
                 onView={viewProduct} 
                 onToggleWishlist={toggleWishlist} 
                 onAddToCart={addToCart} 
                 isWishlisted={wishlist.includes(p.id)} 
               />
             ))}
          </div>
        </div>
      </div>
    );
  };

  const CartPage = () => (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-display font-medium text-slate-900 mb-16 tracking-tight">Shopping Bag ({cartCount})</h1>
      
      {cartCount === 0 ? (
        <div className="text-center py-32 space-y-8">
          <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto">
             <ShoppingBag className="w-10 h-10 text-slate-200" />
          </div>
          <p className="text-slate-400 text-lg">Your bag is empty.</p>
          <button onClick={() => setActivePage("home")} className="px-10 py-4 bg-black text-white rounded-2xl font-bold text-xs uppercase tracking-widest">Start Shopping</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-8 space-y-10">
            {cart.map(item => (
              <div key={item.id} className="flex gap-8 group">
                <div className="w-32 h-32 rounded-3xl overflow-hidden bg-slate-50 shrink-0 cursor-pointer" onClick={() => viewProduct(item)}>
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 onClick={() => viewProduct(item)} className="font-display font-medium text-xl text-slate-900 hover:text-brand-primary transition-colors cursor-pointer mb-1">{item.name}</h4>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{item.category}</p>
                    </div>
                    <p className="text-xl font-display font-semibold text-slate-900">${(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-4 bg-slate-50 rounded-xl px-2 py-1">
                      <button onClick={() => updateQuantity(item.id, -1)} className="p-1 text-slate-400 hover:text-black"><Minus className="w-4 h-4" /></button>
                      <span className="text-sm font-bold w-6 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="p-1 text-slate-400 hover:text-black"><Plus className="w-4 h-4" /></button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-[10px] font-bold text-rose-400 hover:text-rose-600 uppercase tracking-widest transition-colors flex items-center gap-2">
                       <X className="w-3 h-3" /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4 bg-slate-50 p-10 rounded-[40px] space-y-8">
            <h3 className="text-2xl font-display font-medium text-slate-900 mb-6">Order Summary</h3>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal</span>
                <span className="font-bold text-slate-900">${cartTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Shipping</span>
                <span className="text-emerald-500 font-bold uppercase tracking-widest text-[10px]">Free</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Taxes</span>
                <span className="font-bold text-slate-900">$0.00</span>
              </div>
              <div className="pt-6 border-t border-slate-200 flex justify-between items-end">
                <span className="text-lg font-display font-medium">Total</span>
                <span className="text-3xl font-display font-semibold tracking-tight text-slate-900">${cartTotal.toLocaleString()}</span>
              </div>
            </div>
            
            <button 
              onClick={() => setActivePage("checkout")}
              className="w-full py-5 bg-black text-white rounded-2xl font-bold text-sm uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-black/10 flex items-center justify-center gap-3"
            >
               Proceed to Checkout
               <ChevronRight className="w-5 h-5" />
            </button>
            <div className="flex items-center justify-center gap-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
               <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
               Secure SSL Encrypted Payment
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const CheckoutPage = () => {
    const [formData, setFormData] = useState<CheckoutFormData>({
      name: "",
      email: "",
      phone: "",
      street: "",
      city: "",
      zipCode: "",
      country: "United States",
      paymentMethod: "Stripe",
      notes: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [couponCode, setCouponCode] = useState("");
    const [appliedCoupon, setAppliedCoupon] = useState("");

    const subtotal = cartTotal;
    const shippingFee = subtotal > 1000 ? 0 : 50;
    const discount = appliedCoupon === "LUXURY" ? subtotal * 0.1 : 0;
    const total = subtotal + shippingFee - discount;

    const handleApplyCoupon = () => {
      if (couponCode.toUpperCase() === "LUXURY") {
        setAppliedCoupon("LUXURY");
        addToast("Premium Coupon Applied: 10% Off", "success");
      } else {
        addToast("Invalid Coupon Code", "error");
      }
    };

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setIsSubmitting(true);
      try {
        const orderId = await placeOrder({ ...formData, coupon: appliedCoupon });
        setLastOrderId(orderId);
        setActivePage("tracking");
      } catch (err) {
        // Error handled in context
      } finally {
        setIsSubmitting(false);
      }
    };

    return (
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center gap-4 mb-16">
           <button onClick={() => setActivePage("cart")} className="p-3 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors">
              <ChevronLeft className="w-5 h-5" />
           </button>
           <h1 className="text-4xl font-display font-medium text-slate-900 tracking-tight">Checkout</h1>
        </div>
        
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-8 space-y-12">
            {/* Shipping Details */}
            <section className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-black text-white rounded-2xl flex items-center justify-center font-bold text-sm shadow-lg shadow-black/10">1</div>
                <h3 className="text-2xl font-display font-medium italic">Shipping & Contact</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50/50 p-8 rounded-[40px] border border-slate-100">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">Full Name</label>
                  <input 
                    required
                    type="text" 
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full px-6 py-4 bg-white border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-black/5" 
                    placeholder="Julian Voss"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">Email</label>
                  <input 
                    required
                    type="email" 
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    className="w-full px-6 py-4 bg-white border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-black/5" 
                    placeholder="julian@heritage.com"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">Phone Number</label>
                  <input 
                    required
                    type="tel" 
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-6 py-4 bg-white border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-black/5" 
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">Country</label>
                  <select 
                    value={formData.country}
                    onChange={e => setFormData({...formData, country: e.target.value})}
                    className="w-full px-6 py-4 bg-white border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-black/5 appearance-none"
                  >
                    <option>United States</option>
                    <option>Switzerland</option>
                    <option>United Kingdom</option>
                    <option>Germany</option>
                    <option>France</option>
                    <option>Japan</option>
                    <option>Singapore</option>
                  </select>
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">Street Address</label>
                  <input 
                    required
                    type="text" 
                    value={formData.street}
                    onChange={e => setFormData({...formData, street: e.target.value})}
                    className="w-full px-6 py-4 bg-white border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-black/5" 
                    placeholder="123 Heritage Lane"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">City</label>
                  <input 
                    required
                    type="text" 
                    value={formData.city}
                    onChange={e => setFormData({...formData, city: e.target.value})}
                    className="w-full px-6 py-4 bg-white border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-black/5" 
                    placeholder="New York"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">ZIP / Postal Code</label>
                  <input 
                    required
                    type="text" 
                    value={formData.zipCode}
                    onChange={e => setFormData({...formData, zipCode: e.target.value})}
                    className="w-full px-6 py-4 bg-white border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-black/5" 
                    placeholder="10001"
                  />
                </div>
              </div>
            </section>

            {/* Payment Method */}
            <section className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-black text-white rounded-2xl flex items-center justify-center font-bold text-sm shadow-lg shadow-black/10">2</div>
                <h3 className="text-2xl font-display font-medium italic">Payment Protocol</h3>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  { id: 'Stripe', label: 'Credit Card', icon: CreditCard },
                  { id: 'ApplePay', label: 'Apple Pay', icon: ShieldCheck },
                  { id: 'PayPal', label: 'PayPal', icon: RefreshCcw }
                ].map(method => (
                  <button 
                    key={method.id}
                    type="button"
                    onClick={() => setFormData({...formData, paymentMethod: method.id})}
                    className={`flex flex-col items-center gap-4 p-8 rounded-[32px] border-2 transition-all group ${
                      formData.paymentMethod === method.id 
                      ? "bg-black border-black text-white" 
                      : "bg-white border-slate-100 hover:border-slate-300 text-slate-400 hover:text-slate-900"
                    }`}
                  >
                    <method.icon className={`w-8 h-8 ${formData.paymentMethod === method.id ? "text-white" : "text-slate-200 group-hover:text-slate-400"}`} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">{method.label}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Notes */}
            <section className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">Order Notes (Optional)</label>
              <textarea 
                rows={3}
                value={formData.notes}
                onChange={e => setFormData({...formData, notes: e.target.value})}
                className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-[32px] outline-none focus:ring-2 ring-black/5 resize-none" 
                placeholder="Include any specific delivery instructions or gift messages..."
              />
            </section>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-4 space-y-8">
             <div className="bg-slate-50 p-10 rounded-[48px] space-y-8 sticky top-32">
                <h3 className="text-2xl font-display font-medium mb-6">Review Bag</h3>
                
                <div className="space-y-6 max-h-[30vh] overflow-y-auto pr-2 custom-scrollbar">
                   {cart.map(item => (
                     <div key={item.id} className="flex gap-4">
                        <div className="w-16 h-16 rounded-2xl overflow-hidden bg-white shrink-0 shadow-sm">
                           <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                           <h4 className="text-xs font-bold text-slate-900 truncate">{item.name}</h4>
                           <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mt-0.5">{item.quantity} × ${item.price.toLocaleString()}</p>
                        </div>
                     </div>
                   ))}
                </div>

                <div className="pt-8 border-t border-slate-200 space-y-6">
                   <div className="space-y-4">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2">Access Code</label>
                      <div className="flex gap-2">
                         <input 
                           type="text" 
                           placeholder="Enter Code (try LUXURY)" 
                           value={couponCode}
                           onChange={e => setCouponCode(e.target.value)}
                           className="flex-1 px-5 py-3 bg-white border border-slate-100 rounded-xl text-xs outline-none focus:border-black transition-colors"
                         />
                         <button 
                           type="button"
                           onClick={handleApplyCoupon}
                           className="px-6 py-3 bg-black text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-slate-800"
                         >
                           Apply
                         </button>
                      </div>
                   </div>

                   <div className="space-y-3 text-sm">
                      <div className="flex justify-between text-slate-500">
                        <span>Heritage Subtotal</span>
                        <span className="font-bold text-slate-900">${subtotal.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-slate-500">
                        <span>Express Courier</span>
                        {shippingFee === 0 ? (
                          <span className="text-emerald-500 font-bold uppercase tracking-widest text-[10px]">Complimentary</span>
                        ) : (
                          <span className="font-bold text-slate-900">${shippingFee.toLocaleString()}</span>
                        )}
                      </div>
                      {discount > 0 && (
                        <div className="flex justify-between text-emerald-600 italic">
                          <span>VIP Discount</span>
                          <span className="font-bold">-${discount.toLocaleString()}</span>
                        </div>
                      )}
                      <div className="pt-6 border-t border-slate-200 flex justify-between items-end">
                        <span className="text-lg font-display font-medium">Final Valuation</span>
                        <span className="text-3xl font-display font-semibold tracking-tight text-slate-900">${total.toLocaleString()}</span>
                      </div>
                   </div>
                </div>

                <button 
                  disabled={isSubmitting}
                  type="submit"
                  className="w-full py-6 bg-black text-white rounded-[24px] font-bold text-sm uppercase tracking-widest shadow-2xl shadow-black/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 disabled:opacity-50 disabled:scale-100"
                >
                   {isSubmitting ? "Processing Order..." : `Finalize Order • $${total.toLocaleString()}`}
                   {!isSubmitting && <ArrowRight className="w-5 h-5" />}
                </button>
                
                <div className="flex items-center justify-center gap-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center italic">
                   <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                   Priority Insured Transit Included
                </div>
             </div>
          </div>
        </form>
      </div>
    );
  };

  const TrackingPage = () => {
    const { allOrders, fetchOrder } = useEcommerce();
    const [isLoading, setIsLoading] = useState(false);

    const order = useMemo(() => {
      if (lastOrderId) return allOrders.find(o => o.id === lastOrderId);
      return null;
    }, [lastOrderId, allOrders]);

    useEffect(() => {
      if (lastOrderId && !order) {
        setIsLoading(true);
        fetchOrder(lastOrderId).finally(() => setIsLoading(false));
      }
    }, [lastOrderId, order, fetchOrder]);

    if (isLoading) {
      return (
        <div className="max-w-4xl mx-auto px-6 py-40 text-center space-y-8">
           <div className="w-12 h-12 border-4 border-slate-100 border-t-black rounded-full animate-spin mx-auto"></div>
           <p className="text-slate-400 uppercase tracking-widest text-xs font-bold">Locating Order...</p>
        </div>
      );
    }

    if (!order) {
      return (
        <div className="max-w-4xl mx-auto px-6 py-40 text-center space-y-8">
           <Package className="w-16 h-16 text-slate-100 mx-auto" />
           <h2 className="text-3xl font-display font-medium">No Active Dispatch Found</h2>
           <button onClick={() => setActivePage("home")} className="px-10 py-4 bg-black text-white rounded-2xl text-xs font-bold uppercase tracking-widest">Return to Boutique</button>
        </div>
      );
    }

    const statuses = ["Pending", "Processing", "Shipped", "Delivered"];
    const currentStatusIndex = statuses.indexOf(order.status);

    return (
      <div className="max-w-5xl mx-auto px-6 py-20">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Main Tracking Info */}
          <div className="flex-1 w-full space-y-12">
            <div className="bg-slate-900 text-white rounded-[56px] p-12 sm:p-20 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 blur-[120px] rounded-full -mr-40 -mt-40"></div>
              
              <div className="relative z-10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-16">
                  <div>
                    <h1 className="text-4xl sm:text-5xl font-display font-medium tracking-tight mb-2 italic">Crafting Excellence.</h1>
                    <p className="text-white/40 flex items-center gap-2">
                       Order <span className="text-white font-mono font-bold">{order.id}</span> • Confirmed on {order.date}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-2xl">
                     <div className={`w-2 h-2 rounded-full animate-pulse ${order.status === 'Cancelled' ? 'bg-rose-500' : 'bg-emerald-400'}`}></div>
                     <span className="text-xs font-bold uppercase tracking-[0.2em]">{order.status}</span>
                  </div>
                </div>

                <div className="space-y-16">
                  {/* Progress Tracker */}
                  <div className="relative">
                    <div className="absolute left-6 top-0 bottom-0 w-px bg-white/10 sm:hidden"></div>
                    <div className="hidden sm:block absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-white/10"></div>
                    
                    <div className="flex flex-col sm:flex-row justify-between relative z-10 gap-8 sm:gap-0">
                      {[
                        { label: 'Pending', icon: Clock, desc: 'Quality verification' },
                        { label: 'Processing', icon: Package, desc: 'Masterpiece preparation' },
                        { label: 'Shipped', icon: Truck, desc: 'Express global transit' },
                        { label: 'Delivered', icon: CheckCircle2, desc: 'Arrival at your suite' }
                      ].map((step, idx) => {
                        const isDone = statuses.indexOf(step.label as any) <= currentStatusIndex;
                        const isCurrent = statuses.indexOf(step.label as any) === currentStatusIndex;
                        
                        return (
                          <div key={idx} className={`flex sm:flex-col items-center gap-6 sm:gap-4 group ${isDone ? 'opacity-100' : 'opacity-30'}`}>
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 ${isDone ? 'bg-white scale-110 shadow-[0_0_30px_rgba(255,255,255,0.2)]' : 'bg-white/5 border border-white/10'}`}>
                              <step.icon className={`w-5 h-5 ${isDone ? 'text-black' : 'text-white'}`} />
                            </div>
                            <div className="sm:text-center">
                              <p className={`text-[10px] font-bold uppercase tracking-[0.2em] mb-1 transition-colors ${isCurrent ? 'text-blue-400' : 'text-white'}`}>{step.label}</p>
                              <p className="text-[9px] text-white/30 hidden sm:block font-medium">{step.desc}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 py-12 border-y border-white/5">
                    <div className="space-y-4">
                       <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Collector Info</p>
                       <div className="space-y-2">
                          <p className="text-sm font-medium">{order.customerName}</p>
                          <p className="text-xs text-white/40 leading-relaxed font-light">
                             {order.shippingAddress.street}<br/>
                             {order.shippingAddress.city}, {order.shippingAddress.zipCode}<br/>
                             {order.shippingAddress.country}
                          </p>
                       </div>
                    </div>
                    <div className="space-y-4">
                       <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Estimate & Tracking</p>
                       <div className="space-y-2">
                          <p className="text-xl font-display font-medium">May 21, 2026</p>
                          <div className="flex items-center gap-3 text-white/40 font-mono text-xs">
                             <span className="p-1.5 bg-white/5 rounded-lg border border-white/10">CH-DHL-924-X</span>
                             <button className="text-[10px] font-bold text-white hover:text-blue-400 transition-colors uppercase tracking-widest underline underline-offset-4">Copy ID</button>
                          </div>
                       </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 pt-4">
                    <button onClick={() => setActivePage("home")} className="px-10 py-5 bg-white text-black rounded-2xl font-bold text-xs uppercase tracking-widest hover:scale-105 transition-all">Boutique Entry</button>
                    <button className="px-10 py-5 bg-white/5 border border-white/10 text-white rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-white/10 transition-all">Support Desk</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Side Summary */}
          <div className="w-full lg:w-80 space-y-8">
             <div className="bg-slate-50 p-8 rounded-[40px] border border-slate-100">
                <h3 className="text-lg font-display font-medium mb-6">Valuation Summary</h3>
                <div className="space-y-6">
                   {order.items.map((item, idx) => (
                     <div key={idx} className="flex gap-4">
                        <div className="w-14 h-14 rounded-xl overflow-hidden bg-white shrink-0 shadow-sm">
                           <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                           <p className="text-[11px] font-bold text-slate-800 leading-tight">{item.name}</p>
                           <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">{item.quantity} Unit</p>
                        </div>
                     </div>
                   ))}
                </div>
                <div className="mt-8 pt-8 border-t border-slate-200">
                   <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                      <span>Total Invested</span>
                      <span className="text-slate-900">${order.total.toLocaleString()}</span>
                   </div>
                   <p className="text-[9px] text-slate-400 font-medium px-1">Payment Method: {order.paymentMethod}</p>
                </div>
             </div>
             
             <div className="px-5">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Heritage Care</p>
                <p className="text-[11px] text-slate-500 font-light leading-relaxed italic">
                   "Each timepiece leaves our atelier after 400 hours of stress testing. Your investment is protected for life."
                </p>
             </div>
          </div>
        </div>
      </div>
    );
  };

  const WishlistPage = () => (
    <div className="max-w-7xl mx-auto px-6 py-16">
       <h1 className="text-4xl font-display font-medium text-slate-900 mb-16">Your Wishlist</h1>
       {wishlist.length === 0 ? (
         <div className="text-center py-40 border-2 border-dashed border-slate-100 rounded-[40px]">
            <p className="text-slate-400 text-lg mb-8">No pieces saved yet.</p>
            <button onClick={() => setActivePage("home")} className="px-8 py-3 bg-black text-white rounded-xl font-bold text-xs uppercase tracking-widest">Explore Collection</button>
         </div>
       ) : (
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {products.filter(p => wishlist.includes(p.id)).map(p => (
              <ProductCard 
                key={p.id} 
                product={p} 
                onView={viewProduct} 
                onToggleWishlist={toggleWishlist} 
                onAddToCart={addToCart} 
                isWishlisted={wishlist.includes(p.id)} 
              />
            ))}
         </div>
       )}
    </div>
  );

  if (isInitialLoading) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center space-y-8">
        <div className="w-16 h-16 bg-black rounded-3xl flex items-center justify-center animate-pulse shadow-2xl">
          <span className="text-white font-display font-bold text-3xl">C</span>
        </div>
        <div className="flex flex-col items-center">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.5em] animate-pulse">Initializing Heritage Suite</p>
          <div className="w-32 h-0.5 bg-slate-100 mt-4 overflow-hidden rounded-full">
            <div className="w-1/2 h-full bg-black animate-infinite-slide"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-brand-primary selection:text-white overflow-x-hidden">
      {/* Search Overlay */}
      <AnimatePresence>
         {searchQuery && (
           <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0 }}
             className="fixed inset-0 z-[60] bg-white/95 backdrop-blur-3xl p-8 sm:p-20 overflow-y-auto"
           >
              <div className="max-w-3xl mx-auto">
                 <div className="flex items-center justify-between mb-12">
                   <h2 className="text-4xl font-display font-medium text-slate-900">What are you exploring?</h2>
                   <button onClick={() => setSearchQuery("")} className="p-3 text-slate-400 hover:text-black"><X className="w-8 h-8" /></button>
                 </div>
                 <div className="relative mb-12">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-300" />
                    <input 
                      autoFocus
                      type="text" 
                      placeholder="Search collection, category, or heritage..." 
                      className="w-full pl-16 pr-8 py-6 bg-slate-50 border-none rounded-[32px] text-xl font-medium outline-none focus:ring-2 ring-black/5"
                    />
                 </div>
                 <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
                    {products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 3).map(p => (
                      <div key={p.id} onClick={() => { viewProduct(p); setSearchQuery(""); }} className="group cursor-pointer">
                         <div className="aspect-square rounded-[32px] overflow-hidden bg-slate-100 mb-4">
                            <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" />
                         </div>
                         <h4 className="font-bold text-slate-900 group-hover:text-brand-primary transition-colors">{p.name}</h4>
                         <p className="text-sm text-slate-400">${p.price}</p>
                      </div>
                    ))}
                 </div>
              </div>
           </motion.div>
         )}
      </AnimatePresence>

      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-2xl border-b border-slate-100/60 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div onClick={() => setActivePage("home")} className="flex items-center gap-3 shrink-0 cursor-pointer group">
            <div className="w-10 h-10 bg-black rounded-2xl flex items-center justify-center group-hover:rotate-6 transition-transform shadow-lg shadow-black/10">
              <span className="text-white font-display font-semibold text-xl">C</span>
            </div>
            <span className="font-display font-bold text-2xl tracking-tighter hidden sm:block">CHRONOS</span>
          </div>

          <div className="hidden lg:flex items-center gap-10">
            {['Shop', 'Limited Drops', 'Heritage', 'Concierge'].map(link => (
              <a key={link} href="#" className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-black transition-colors">{link}</a>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
             <button onClick={() => setSearchQuery(" ")} className="p-2.5 text-slate-400 hover:text-black transition-colors rounded-xl hover:bg-slate-50">
               <Search className="w-5 h-5" />
             </button>
             <button onClick={() => setActivePage("wishlist")} className="relative p-2.5 text-slate-400 hover:text-rose-500 transition-colors rounded-xl hover:bg-slate-50">
               <Heart className={`w-5 h-5 ${wishlist.length > 0 ? "fill-rose-500 text-rose-500" : ""}`} />
               {wishlist.length > 0 && <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white animate-soft-pulse"></span>}
             </button>
             <button onClick={() => setActivePage("cart")} className="relative p-2.5 text-slate-400 hover:text-black transition-colors rounded-xl hover:bg-slate-50">
               <ShoppingBag className="w-5 h-5" />
               {cartCount > 0 && (
                 <span className="absolute top-1.5 right-1.5 w-5 h-5 bg-black text-white text-[9px] font-bold flex items-center justify-center rounded-full border-2 border-white">
                   {cartCount}
                 </span>
               )}
             </button>
             <div className="w-px h-6 bg-slate-100 hidden sm:block mx-1"></div>
             <div className="p-1 px-1 sm:pr-3 flex items-center gap-2 group">
                <div className="w-9 h-9 rounded-full overflow-hidden bg-slate-100 border border-slate-100 flex items-center justify-center">
                  <User className="w-4 h-4 text-slate-400" />
                </div>
             </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <motion.div
        key={activePage}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        {activePage === "home" && <HomePage />}
        {activePage === "product" && <ProductDetailsPage />}
        {activePage === "cart" && <CartPage />}
        {activePage === "wishlist" && <WishlistPage />}
        {activePage === "checkout" && <CheckoutPage />}
        {activePage === "tracking" && <TrackingPage />}
      </motion.div>

      <ToastContainer />

      {/* Footer */}
      <footer className="bg-[#050505] text-white/40 pt-40 pb-20 mt-40 rounded-t-[60px] relative overflow-hidden">
        {/* Subtle radial glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-blue-500/5 blur-[120px] rounded-full"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-20 mb-32">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-10">
                <div className="w-11 h-11 bg-white rounded-2xl flex items-center justify-center">
                   <span className="text-black font-display font-semibold text-xl">C</span>
                </div>
                <span className="font-display font-bold text-2xl tracking-tighter text-white">CHRONOS</span>
              </div>
              <p className="text-white/60 text-lg max-w-sm leading-relaxed mb-12 font-light">
                Redefining the standard of minimalist luxury. Engineered in Switzerland, designed for the global citizen.
              </p>
              <div className="flex gap-4">
                 {[Facebook, Twitter, Instagram].map((Icon, i) => (
                   <a key={i} href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/30 hover:text-white hover:border-white/30 transition-all">
                     <Icon className="w-5 h-5" />
                   </a>
                 ))}
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-8 uppercase tracking-[0.2em] text-[10px]">Collection</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#" className="hover:text-white transition-colors">Heritage Series</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Midnight Stealth</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Titanium Diver</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Limited Edition</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-8 uppercase tracking-[0.2em] text-[10px]">Atelier</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#" className="hover:text-white transition-colors">Our Craft</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Materials</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sourcing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Membership</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-8 uppercase tracking-[0.2em] text-[10px]">Concierge</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#" className="hover:text-white transition-colors">WhatsApp Assist</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Shipping Info</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Servicing</a></li>
                <li><button onClick={() => window.location.href = "/admin"} className="hover:text-white transition-colors">Admin Dashboard</button></li>
              </ul>
            </div>
          </div>

          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 py-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em]">© 2026 Chronos Group &bull; Swiss-Made Precision</p>
            <div className="flex flex-wrap justify-center gap-10 text-[10px] font-bold uppercase tracking-[0.2em]">
               <a href="#" className="hover:text-white">Privacy Policy</a>
               <a href="#" className="hover:text-white">Terms of Sale</a>
               <a href="#" className="hover:text-white">Cookie Registry</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
