import React from "react";
import { 
  TrendingUp, 
  ShoppingBag, 
  Layers, 
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle2
} from "lucide-react";
import { useEcommerce } from "../../context/EcommerceContext";

export default function DashboardView({ onNavigate }: { onNavigate?: (page: any) => void }) {
  const { allOrders, products } = useEcommerce();

  const stats = [
    { label: "Total Revenue", value: `$${allOrders.reduce((sum, o) => sum + o.total, 0).toLocaleString()}`, icon: DollarSign, trend: "+12.4%", color: "text-emerald-500", bg: "bg-emerald-50" },
    { label: "Total Orders", value: allOrders.length, icon: ShoppingBag, trend: "+8.2%", color: "text-blue-500", bg: "bg-blue-50" },
    { label: "Inventory Items", value: products.length, icon: Layers, trend: "+2.1%", color: "text-violet-500", bg: "bg-violet-50" },
    { label: "Avg. Order Value", value: `$${(allOrders.length ? allOrders.reduce((sum, o) => sum + o.total, 0) / allOrders.length : 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}`, icon: TrendingUp, trend: "-1.4%", color: "text-amber-500", bg: "bg-amber-50" },
  ];

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-medium text-slate-900 tracking-tight">Executive Dashboard</h1>
          <p className="text-slate-400 font-light mt-1">Real-time pulse of your luxury heritage collection.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white px-4 py-2 rounded-xl border border-slate-100 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600">Site Live</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-black/5 transition-all group">
             <div className="flex items-start justify-between mb-8">
               <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
                 <stat.icon className="w-6 h-6" />
               </div>
               <div className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest ${stat.trend.startsWith('+') ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {stat.trend.startsWith('+') ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {stat.trend}
               </div>
             </div>
             <div>
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
               <h3 className="text-3xl font-display font-bold text-slate-900 tracking-tight">{stat.value}</h3>
             </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-10 rounded-[42px] border border-slate-100">
           <div className="flex items-center justify-between mb-10">
              <h3 className="text-xl font-display font-medium text-slate-900 tracking-tight">Recent Acquisitions</h3>
              <button 
                onClick={() => onNavigate?.("orders")}
                className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-black"
              >
                View All Activity
              </button>
           </div>
           <div className="space-y-6">
              {allOrders.slice(0, 5).map((order) => (
                <div 
                  key={order.id} 
                  onClick={() => onNavigate?.("orders")}
                  className="flex items-center gap-6 p-4 rounded-3xl hover:bg-slate-50 transition-colors group cursor-pointer"
                >
                   <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-50 shrink-0 shadow-inner">
                      <img src={order.image} alt="Watch" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                   </div>
                   <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                         <h4 className="font-bold text-slate-900 tracking-tight">{order.customerName}</h4>
                         <span className="text-sm font-bold text-slate-900">${order.total.toLocaleString()}</span>
                      </div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">{order.id} • {order.date}</p>
                      <div className="flex items-center gap-2">
                         <span className={`w-1.5 h-1.5 rounded-full ${order.status === 'Delivered' ? 'bg-emerald-400' : 'bg-blue-400'}`}></span>
                         <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-slate-600">{order.status}</span>
                      </div>
                   </div>
                </div>
              ))}
           </div>
        </div>

        <div className="space-y-8">
           <div className="bg-[#050505] p-10 rounded-[42px] text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
              <h3 className="text-xl font-display font-medium mb-8 relative z-10">Inventory Health</h3>
              <div className="space-y-6 relative z-10">
                 {(() => {
                   const lowStockCount = products.filter(p => p.stock > 0 && p.stock <= 5).length;
                   const soldOutCount = products.filter(p => p.stock === 0).length;
                   const totalStock = products.reduce((acc, p) => acc + (p.stock || 0), 0);
                   const maxCapacity = products.length * 100; // Arbitrary 100 per product max
                   const capacityPercent = maxCapacity > 0 ? Math.min(100, Math.round((totalStock / maxCapacity) * 100)) : 0;

                   return (
                     <>
                       <div>
                          <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-white/40 mb-3">
                             <span>Stock Levels</span>
                             <span>{capacityPercent}% Capacity</span>
                          </div>
                          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                             <div className="h-full bg-white rounded-full transition-all duration-1000" style={{ width: `${capacityPercent}%` }}></div>
                          </div>
                       </div>
                       <div className="grid grid-cols-2 gap-4 pt-4">
                          <div className="p-5 rounded-3xl bg-white/5 border border-white/10">
                             <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Low Stock</p>
                             <p className="text-2xl font-display font-bold">{String(lowStockCount).padStart(2, '0')}</p>
                          </div>
                          <div className="p-5 rounded-3xl bg-white/5 border border-white/10">
                             <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Sold Out</p>
                             <p className={`text-2xl font-display font-bold ${soldOutCount > 0 ? 'text-rose-400' : 'text-white/20'}`}>{String(soldOutCount).padStart(2, '0')}</p>
                          </div>
                       </div>
                     </>
                   );
                 })()}
              </div>
           </div>

           <div className="bg-white p-10 rounded-[42px] border border-slate-100 shadow-sm">
              <h3 className="text-xl font-display font-medium text-slate-900 mb-8 tracking-tight">Active Categories</h3>
              <div className="space-y-4">
                 {products.reduce((acc, p) => {
                    const found = acc.find(a => a.name === p.category);
                    if (found) found.count++;
                    else acc.push({ name: p.category, count: 1 });
                    return acc;
                 }, [] as { name: string, count: number }[]).slice(0, 4).map((cat, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
                       <span className="text-[10px] font-bold uppercase tracking-widest text-slate-900">{cat.name}</span>
                       <span className="text-[10px] font-bold text-slate-400 bg-white px-3 py-1 rounded-full border border-slate-100">{cat.count} Items</span>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
