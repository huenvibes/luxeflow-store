import React, { useState } from "react";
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
  Truck,
  Menu,
  X
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Types
interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  image: string;
  category: string;
  inStock: boolean;
  accent: string;
}

const PRODUCTS: Product[] = [
  { 
    id: "1", 
    name: "Silver Chronograph v2", 
    price: 299, 
    rating: 4.9, 
    image: "/src/assets/images/watch_silver_chronograph_1778995268936.png", 
    category: "Chronograph", 
    inStock: true,
    accent: "trending"
  },
  { 
    id: "2", 
    name: "Midnight Stealth", 
    price: 349, 
    rating: 4.8, 
    image: "/src/assets/images/watch_midnight_black_1778995287078.png", 
    category: "Minimalist", 
    inStock: true,
    accent: "best-seller"
  },
  { 
    id: "3", 
    name: "Rose Gold Luxe", 
    price: 420, 
    rating: 5.0, 
    image: "/src/assets/images/watch_rose_gold_luxe_1778995302542.png", 
    category: "Limited Edition", 
    inStock: true,
    accent: "limited"
  },
  { 
    id: "4", 
    name: "Ocean Diver", 
    price: 550, 
    rating: 4.9, 
    image: "/src/assets/images/watch_ocean_diver_1778996414567.png", 
    category: "Sport", 
    inStock: true,
    accent: "trending"
  },
  { 
    id: "5", 
    name: "Titanium Skeleton", 
    price: 1200, 
    rating: 5.0, 
    image: "/src/assets/images/watch_titanium_skeleton_1778996430962.png", 
    category: "Mechanical", 
    inStock: true,
    accent: "new-arrival"
  },
  { 
    id: "6", 
    name: "Emerald Executive", 
    price: 890, 
    rating: 4.8, 
    image: "/src/assets/images/watch_emerald_executive_1778996448509.png", 
    category: "Luxury", 
    inStock: true,
    accent: "best-seller"
  },
  { 
    id: "7", 
    name: "Ceramic White", 
    price: 450, 
    rating: 4.7, 
    image: "/src/assets/images/watch_ceramic_white_1778996464158.png", 
    category: "Minimalist", 
    inStock: true,
    accent: "new-arrival"
  },
  { 
    id: "8", 
    name: "Arctic Quartz", 
    price: 215, 
    rating: 4.7, 
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800&q=80", 
    category: "Quartz", 
    inStock: true,
    accent: "trending"
  },
];

const CATEGORIES = ["All", "Chronograph", "Minimalist", "Sport", "Mechanical", "Luxury", "Limited Edition"];

const Navbar = () => (
  <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-2xl border-b border-slate-200/60 transition-all">
    <div className="max-w-[1600px] mx-auto px-8 h-20 flex items-center justify-between gap-8">
      {/* Logo */}
      <div className="flex items-center gap-3 shrink-0 group cursor-pointer">
        <div className="w-10 h-10 bg-brand-primary rounded-2xl flex items-center justify-center group-hover:rotate-6 transition-transform shadow-lg shadow-black/10">
          <span className="text-white font-display font-semibold text-xl">C</span>
        </div>
        <span className="font-display font-bold text-2xl tracking-tighter hidden sm:block">CHRONOS</span>
      </div>

      {/* Navigation Links */}
      <div className="hidden lg:flex items-center gap-8">
        {["Shop", "Collections", "Heritage", "Concierge"].map((link) => (
          <a key={link} href="#" className="text-sm font-medium text-slate-500 hover:text-brand-primary transition-colors tracking-wide">
            {link}
          </a>
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4 sm:gap-6">
        <div className="hidden md:flex relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search timepiece..." 
            className="w-64 pl-11 pr-4 py-2.5 bg-slate-100/50 rounded-2xl border-transparent focus:bg-white focus:border-slate-200 outline-none transition-all text-sm font-medium"
          />
        </div>
        
        <div className="flex items-center gap-2">
          <button className="p-2.5 text-slate-500 hover:text-brand-primary transition-colors hover:bg-slate-50 rounded-xl">
            <Heart className="w-5 h-5" />
          </button>
          <button className="relative p-2.5 text-slate-500 hover:text-brand-primary transition-colors hover:bg-slate-50 rounded-xl">
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-4 h-4 bg-brand-primary text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white font-bold">3</span>
          </button>
          <button className="p-2.5 text-slate-500 hover:text-brand-primary transition-colors hover:bg-slate-50 rounded-xl">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section className="relative px-8 mb-20">
    <div className="max-w-[1550px] mx-auto rounded-[40px] overflow-hidden bg-[#F5F5F7] h-[500px] sm:h-[650px] relative group">
      {/* Background Image with Parallax-ish feel */}
      <motion.img 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        src="/src/assets/images/chronos_hero_banner_1778995248489.png" 
        alt="Featured Product" 
        className="absolute inset-0 w-full h-full object-cover opacity-90 transition-transform duration-[3s] ease-out group-hover:scale-105"
        referrerPolicy="no-referrer"
      />
      
      {/* Refined Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent md:bg-gradient-to-r md:from-black/60 md:via-black/20 md:to-transparent"></div>
      
      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end md:justify-center p-8 sm:p-20 max-w-3xl">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-xl border border-white/20 text-white text-[11px] font-bold uppercase tracking-[0.25em] rounded-full mb-8">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
            Heritage Collection 2026
          </span>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-display font-medium text-white mb-8 leading-[0.95] tracking-tight">
            Defined by <br/> <span className="italic font-light">Elegance.</span>
          </h1>
          <p className="text-white/70 text-lg sm:text-xl mb-12 max-w-lg font-light leading-relaxed">
            The new Heritage series combines 1920s classicism with modern titanium engineering.
          </p>
          <div className="flex flex-wrap gap-5">
            <button className="group px-10 py-5 bg-white text-slate-900 rounded-[20px] font-bold text-sm uppercase tracking-widest hover:bg-slate-100 transition-all shadow-2xl shadow-black/20 active:scale-95 flex items-center gap-3">
              Explore Now
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
            <button className="px-10 py-5 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-[20px] font-bold text-sm uppercase tracking-widest hover:bg-white/20 transition-all active:scale-95">
              Personalize
            </button>
          </div>
        </motion.div>
      </div>

      {/* Visual Accents */}
      <div className="absolute top-12 right-12 hidden lg:flex items-center gap-4">
        <div className="text-right">
           <p className="text-white text-xs font-bold uppercase tracking-widest">Global Shipping</p>
           <p className="text-white/40 text-[10px]">Complimentary for orders over $1,000</p>
        </div>
        <div className="w-px h-10 bg-white/20"></div>
        <Clock className="w-6 h-6 text-white" />
      </div>
    </div>
  </section>
);

const SectionHeading = ({ children, badge }: { children: string, badge?: string }) => (
  <div className="flex flex-col mb-12 px-8">
    {badge && (
      <span className="text-[10px] font-bold text-brand-primary uppercase tracking-[0.3em] mb-3">{badge}</span>
    )}
    <div className="flex items-end justify-between gap-6">
      <h2 className="text-4xl md:text-5xl font-display font-medium tracking-tight text-slate-900">{children}</h2>
      <button className="group flex items-center gap-3 text-sm font-bold text-slate-400 hover:text-brand-primary transition-colors pb-1 border-b border-transparent hover:border-brand-primary whitespace-nowrap uppercase tracking-widest">
        View All Collection <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  </div>
);

const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
  <motion.div 
    layout
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    exit={{ opacity: 0, scale: 0.95 }}
    className="group bg-white rounded-[32px] p-2.5 transition-all duration-500 hover:bg-[#F8F8F8]"
  >
    <div className="relative aspect-[4/5] bg-white rounded-[28px] overflow-hidden mb-6 shadow-sm border border-slate-100/50">
      <img 
        src={product.image} 
        alt={product.name} 
        className="w-full h-full object-cover transition-transform duration-1000 ease-in-out group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      
      {/* Quick Action Overlay */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500"></div>
      
      {/* Badges */}
      <div className="absolute top-4 left-4 flex flex-col gap-2">
        {product.accent === 'limited' && (
          <span className="px-3 py-1 bg-brand-primary text-white text-[9px] font-bold uppercase tracking-widest rounded-full">Limited</span>
        )}
        {product.accent === 'new-arrival' && (
          <span className="px-3 py-1 bg-white border border-slate-200 text-slate-900 text-[9px] font-bold uppercase tracking-widest rounded-full">New</span>
        )}
      </div>

      <button className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-slate-400 hover:text-rose-500 transition-all opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 shadow-xl">
        <Heart className="w-4.5 h-4.5" />
      </button>

      <div className="absolute inset-x-4 bottom-4 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
        <button className="w-full py-4 bg-brand-primary text-white text-xs font-bold uppercase tracking-widest rounded-2xl flex items-center justify-center gap-3 shadow-2xl shadow-black/20 hover:scale-[1.02] active:scale-95 transition-all">
          <ShoppingBag className="w-4 h-4" />
          Quick Purchase
        </button>
      </div>
    </div>
    
    <div className="px-3 pb-4">
      <div className="flex items-center justify-between mb-2">
        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.1em]">{product.category}</p>
        <div className="flex items-center gap-1 px-2 py-0.5 bg-slate-50 rounded-lg">
          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
          <span className="text-[11px] font-bold text-slate-600">{product.rating}</span>
        </div>
      </div>
      <h3 className="text-lg font-display font-medium text-slate-900 mb-1 group-hover:text-brand-primary transition-colors tracking-tight">
        {product.name}
      </h3>
      <p className="text-xl font-display font-semibold text-slate-900 tracking-tight">${product.price.toLocaleString()}.00</p>
    </div>
  </motion.div>
);

export default function ShopDashboard() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = PRODUCTS.filter(p => 
    selectedCategory === "All" || p.category === selectedCategory
  );

  const trending = PRODUCTS.filter(p => p.accent === 'trending');
  const bestSellers = PRODUCTS.filter(p => p.accent === 'best-seller');
  const limited = PRODUCTS.filter(p => p.accent === 'limited');
  const newArrivals = PRODUCTS.filter(p => p.accent === 'new-arrival');

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-slate-900 selection:bg-brand-primary selection:text-white pb-20">
      <Navbar />
      
      <main className="max-w-[1600px] mx-auto pt-8">
        <Hero />

        {/* Global Filter Bar */}
        <div className="px-8 mb-20 flex flex-col sm:flex-row sm:items-center justify-between gap-8">
          <div className="flex items-center gap-3 overflow-x-auto pb-4 sm:pb-0 scrollbar-hide no-scrollbar">
            {CATEGORIES.map(cat => (
              <button 
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                  selectedCategory === cat 
                    ? "bg-brand-primary text-white shadow-xl shadow-black/10 scale-105" 
                    : "bg-transparent text-slate-400 hover:text-slate-900 border border-transparent hover:border-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4 shrink-0">
             <button className="flex items-center gap-3 px-6 py-3.5 bg-white border border-slate-200 rounded-2xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all uppercase tracking-widest">
                <Filter className="w-4 h-4" />
                Refine Search
             </button>
          </div>
        </div>

        {selectedCategory === "All" ? (
          <div className="space-y-32">
            {/* New Arrivals Section */}
            <section>
              <SectionHeading badge="The Latest">New Synchrony</SectionHeading>
              <div className="px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xxl:grid-cols-5 gap-10">
                {newArrivals.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
                {/* Visual filler for grid demo */}
                {newArrivals.length < 5 && bestSellers.slice(0, 5 - newArrivals.length).map(product => (
                  <ProductCard key={`f-${product.id}`} product={product} />
                ))}
              </div>
            </section>

            {/* Trending Section */}
            <section className="bg-[#FBFBFB] py-32 rounded-[60px]">
              <SectionHeading badge="Moving Fast">Trending Now</SectionHeading>
              <div className="px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xxl:grid-cols-5 gap-10">
                {trending.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
                {trending.length < 5 && newArrivals.slice(0, 5 - trending.length).map(product => (
                  <ProductCard key={`t-${product.id}`} product={product} />
                ))}
              </div>
            </section>

            {/* Limited Edition Spotlight (Full width banner style) */}
            <section className="px-8">
               <div className="rounded-[40px] bg-brand-primary p-12 lg:p-24 flex flex-col lg:flex-row items-center gap-16 overflow-hidden relative group">
                  <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-indigo-500/10 to-transparent"></div>
                  <div className="flex-1 relative z-10 text-center lg:text-left">
                     <span className="inline-block px-4 py-1.5 bg-white/10 text-white text-[10px] font-bold uppercase tracking-[0.3em] rounded-full mb-8">Exclusive Drop</span>
                     <h2 className="text-4xl md:text-6xl font-display font-medium text-white mb-8 tracking-tight italic">Rose Gold Luxe</h2>
                     <p className="text-white/60 text-lg mb-12 max-w-lg mx-auto lg:mx-0">
                        Only 50 units worldwide. Individually numbered skeleton movement with 18k rose gold finishing.
                     </p>
                     <button className="px-12 py-5 bg-white text-brand-primary rounded-2xl font-bold text-sm uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-2xl">
                        Acquire Piece
                     </button>
                  </div>
                  <div className="flex-1 relative">
                     <div className="absolute inset-0 bg-white/20 blur-[100px] rounded-full scale-150"></div>
                     <motion.img 
                        animate={{ rotate: 15 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        src="/src/assets/images/watch_rose_gold_luxe_1778995302542.png" 
                        alt="Limited Edition" 
                        className="w-full max-w-md mx-auto relative z-10 group-hover:scale-110 transition-transform duration-700"
                     />
                  </div>
               </div>
            </section>

            {/* Best Sellers Section */}
            <section>
              <SectionHeading badge="The Favorites">Best Sellers</SectionHeading>
              <div className="px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xxl:grid-cols-5 gap-10">
                {bestSellers.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
                {bestSellers.length < 5 && trending.slice(0, 5 - bestSellers.length).map(product => (
                  <ProductCard key={`b-${product.id}`} product={product} />
                ))}
              </div>
            </section>

            {/* Brand Experience Section */}
            <section className="px-8 grid grid-cols-1 md:grid-cols-3 gap-10">
               {[
                 { title: "Artisan Build", desc: "Every piece hand-assembled in Switzerland.", icon: Package },
                 { title: "Lifetime Care", desc: "Complimentary annual servicing for members.", icon: Clock },
                 { title: "Global Vault", desc: "Secured insured delivery to 142 countries.", icon: Truck }
               ].map((feature) => (
                 <div key={feature.title} className="p-12 bg-white rounded-[32px] border border-slate-100/60 shadow-sm hover:shadow-xl hover:shadow-slate-100/50 transition-all group">
                    <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-brand-primary group-hover:text-white transition-all text-slate-400">
                       <feature.icon className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-display font-semibold mb-3">{feature.title}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
                 </div>
               ))}
            </section>
          </div>
        ) : (
          /* Filtered View */
          <div className="px-8">
            <SectionHeading>{selectedCategory}</SectionHeading>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xxl:grid-cols-5 gap-10">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </AnimatePresence>
            </div>
            {filteredProducts.length === 0 && (
              <div className="text-center py-40">
                <p className="text-slate-400 text-lg font-light">No timepieces found in this category.</p>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="bg-[#050505] text-white/40 mt-40 pt-32 pb-20 rounded-t-[60px]">
        <div className="max-w-[1600px] mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-20 mb-32">
            <div className="lg:col-span-2">
               <div className="flex items-center gap-3 mb-10">
                <div className="w-11 h-11 bg-white rounded-2xl flex items-center justify-center">
                  <span className="text-black font-display font-semibold text-xl">C</span>
                </div>
                <span className="font-display font-bold text-2xl tracking-tighter text-white">CHRONOS</span>
              </div>
              <p className="text-white/60 text-lg max-w-sm leading-relaxed mb-12 font-light">
                Engineering precision, crafting legacies. Join the world's most exclusive watch collective.
              </p>
              <div className="flex gap-4">
                 {/* Social placeholders */}
                 {[1,2,3,4].map(i => (
                   <div key={i} className="w-12 h-12 rounded-full border border-white/10 hover:border-white/30 transition-colors cursor-pointer"></div>
                 ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Collections</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#" className="hover:text-white transition-colors">Heritage Series</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Modern Minimalist</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Titanium Diver</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Limited Edition</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Experience</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#" className="hover:text-white transition-colors">Our Atelier</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Membership</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Concierge</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Journal</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Support</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#" className="hover:text-white transition-colors">Servicing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Shipping</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
            <p className="text-[11px] uppercase tracking-widest">© 2026 Chronos Group SA &bull; Swiss Engineered</p>
            <div className="flex flex-wrap justify-center gap-10 text-[11px] font-bold uppercase tracking-widest">
               <a href="#" className="hover:text-white">Legal</a>
               <a href="#" className="hover:text-white">Privacy</a>
               <a href="#" className="hover:text-white">Cookies</a>
               <span className="text-emerald-400">Secure Checkout</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
