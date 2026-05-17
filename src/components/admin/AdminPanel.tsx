import React, { useState, useEffect } from "react";
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Layers, 
  Users, 
  LogOut, 
  Search, 
  Plus, 
  Filter, 
  MoreHorizontal,
  ChevronRight,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useEcommerce } from "../../context/EcommerceContext";
import DashboardView from "./DashboardView";
import ProductManager from "./ProductManager";
import OrderManager from "./OrderManager";
import CategoryManager from "./CategoryManager";
import CustomerManager from "./CustomerManager";

type AdminSubPage = "dashboard" | "products" | "orders" | "categories" | "users";

export default function AdminPanel() {
  const [activeSubPage, setActiveSubPage] = useState<AdminSubPage>("dashboard");
  const { fetchAllOrders } = useEcommerce();
  const isTempAdmin = localStorage.getItem("adminSession") === "active";

  useEffect(() => {
    if (isTempAdmin) {
      fetchAllOrders();
    }
  }, [isTempAdmin, fetchAllOrders]);

  if (!isTempAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center space-y-4">
          <AlertCircle className="w-12 h-12 text-rose-500 mx-auto" />
          <h1 className="text-2xl font-display font-medium">Access Denied</h1>
          <p className="text-slate-400">You do not have permission to view this page.</p>
          <button onClick={() => window.location.href = "/"} className="px-6 py-2 bg-black text-white rounded-xl text-xs font-bold uppercase tracking-widest">Return Home</button>
        </div>
      </div>
    );
  }

  const handleSignOut = () => {
    localStorage.removeItem("adminSession");
    window.location.href = "/";
  };

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "products", label: "Products", icon: Package },
    { id: "orders", label: "Orders", icon: ShoppingBag },
    { id: "categories", label: "Categories", icon: Layers },
    { id: "users", label: "Customers", icon: Users },
  ];

  const adminName = "System Admin";
  const adminAvatar = `https://ui-avatars.com/api/?name=Admin&background=000&color=fff`;

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex font-sans">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-slate-100 flex flex-col fixed h-full z-30">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-black rounded-2xl flex items-center justify-center shadow-xl shadow-black/10">
              <span className="text-white font-display font-bold text-xl">C</span>
            </div>
            <div>
              <h2 className="font-display font-bold text-slate-900 tracking-tight">Chronos Admin</h2>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Heritage Suite</p>
            </div>
          </div>

          <nav className="space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSubPage(item.id as AdminSubPage)}
                className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all ${
                  activeSubPage === item.id 
                  ? "bg-black text-white shadow-xl shadow-black/10" 
                  : "text-slate-400 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                <item.icon className={`w-4 h-4 ${activeSubPage === item.id ? "text-white" : "text-slate-400"}`} />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-8 border-t border-slate-50">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-100 ring-2 ring-slate-50">
              <img src={adminAvatar} alt="Admin" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-slate-900 truncate">{adminName}</p>
              <p className="text-[10px] text-slate-400 truncate">Administrator</p>
            </div>
          </div>
          <button 
            onClick={handleSignOut}
            className="w-full flex items-center justify-center gap-2 py-4 bg-rose-50 text-rose-500 rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-rose-100 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-72 min-h-screen">
        {/* Header */}
        <header className="h-20 bg-white/80 backdrop-blur-xl border-b border-slate-100 flex items-center justify-between px-10 sticky top-0 z-20">
          <div className="flex items-center gap-4 text-slate-400">
             <span className="text-[10px] font-bold uppercase tracking-widest">Admin</span>
             <ChevronRight className="w-3 h-3" />
             <span className="text-[10px] font-bold uppercase tracking-widest text-slate-900">{activeSubPage}</span>
          </div>

          <div className="flex items-center gap-6">
             <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-300 group-focus-within:text-slate-900 transition-colors" />
                <input 
                  type="text" 
                  placeholder="Global search..." 
                  className="bg-slate-50 border-none rounded-xl pl-10 pr-4 py-2.5 text-xs outline-none w-64 focus:ring-2 ring-black/5 transition-all"
                />
             </div>
             <button className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-400 hover:text-slate-900 transition-colors">
                <AlertCircle className="w-4 h-4" />
                <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
             </button>
          </div>
        </header>

        <div className="p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSubPage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {activeSubPage === "dashboard" && <DashboardView onNavigate={setActiveSubPage} />}
              {activeSubPage === "products" && <ProductManager />}
              {activeSubPage === "orders" && <OrderManager />}
              {activeSubPage === "categories" && <CategoryManager />}
              {activeSubPage === "users" && <CustomerManager />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
