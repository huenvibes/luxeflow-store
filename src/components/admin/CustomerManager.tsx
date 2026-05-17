import React, { useState, useMemo } from "react";
import { 
  Search, 
  User, 
  Mail, 
  Phone, 
  ShoppingBag, 
  Calendar,
  ChevronRight,
  Filter
} from "lucide-react";
import { useEcommerce } from "../../context/EcommerceContext";
import { Order } from "../../types";

export default function CustomerManager() {
  const { allOrders } = useEcommerce();
  const [searchTerm, setSearchTerm] = useState("");

  const customers = useMemo(() => {
    const customerMap = new Map<string, {
      id: string;
      name: string;
      email: string;
      phone?: string;
      orderCount: number;
      totalSpent: number;
      lastOrderDate: string;
      lastOrderTotal: number;
    }>();

    allOrders.forEach(order => {
      const email = order.customerEmail.toLowerCase();
      const existing = customerMap.get(email);

      if (existing) {
        existing.orderCount += 1;
        existing.totalSpent += order.total;
        // Simple string comparison for dates works if they are formatted consistently (YYYY-MM-DD or similar)
        if (order.date > existing.lastOrderDate) {
          existing.lastOrderDate = order.date;
          existing.lastOrderTotal = order.total;
        }
      } else {
        customerMap.set(email, {
          id: order.userId || email,
          name: order.customerName || "Anonymous",
          email: order.customerEmail,
          phone: order.customerPhone,
          orderCount: 1,
          totalSpent: order.total,
          lastOrderDate: order.date,
          lastOrderTotal: order.total
        });
      }
    });

    return Array.from(customerMap.values());
  }, [allOrders]);

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display font-medium text-slate-900 tracking-tight">Customer Directory</h1>
        <p className="text-slate-400 font-light mt-1">Manage your heritage house relationships and collector profiles.</p>
      </div>

      <div className="flex items-center gap-4 py-2">
         <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
            <input 
              type="text" 
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white border border-slate-100 rounded-2xl text-xs outline-none focus:ring-2 ring-black/5"
            />
         </div>
         <button className="flex items-center gap-2 px-6 py-4 bg-white border border-slate-100 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-black transition-all">
            <Filter className="w-3 h-3" />
            Filter Collectors
         </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredCustomers.map((customer) => (
          <div key={customer.email} className="bg-white p-8 rounded-[42px] border border-slate-100 hover:shadow-xl hover:shadow-black/5 transition-all group">
             <div className="flex items-center gap-5 mb-8">
                <div className="w-16 h-16 rounded-[24px] bg-slate-50 flex items-center justify-center border border-slate-100 group-hover:bg-black group-hover:text-white transition-all duration-300">
                   <User className="w-6 h-6" />
                </div>
                <div>
                   <h3 className="font-display font-bold text-slate-900 tracking-tight">{customer.name}</h3>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">{customer.email}</p>
                </div>
             </div>

             <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                   <div className="p-4 rounded-3xl bg-slate-50 border border-slate-100">
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Acquisitions</p>
                      <p className="text-xl font-display font-bold text-slate-900">{customer.orderCount}</p>
                   </div>
                   <div className="p-4 rounded-3xl bg-slate-50 border border-slate-100">
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Value</p>
                      <p className="text-xl font-display font-bold text-slate-900">${customer.totalSpent.toLocaleString()}</p>
                   </div>
                </div>

                <div className="p-5 rounded-3xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                   <div className="flex items-center gap-3">
                      <Calendar className="w-4 h-4 text-slate-300" />
                      <div>
                         <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Last Activity</p>
                         <p className="text-[10px] font-bold text-slate-900">{customer.lastOrderDate}</p>
                      </div>
                   </div>
                   <span className="text-[10px] font-bold text-slate-900">${customer.lastOrderTotal.toLocaleString()}</span>
                </div>

                <div className="pt-4">
                   <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Recent Acquisition References</p>
                   <div className="flex flex-wrap gap-2">
                      {allOrders
                        .filter(o => o.customerEmail.toLowerCase() === customer.email.toLowerCase())
                        .slice(0, 3)
                        .map(o => (
                          <span key={o.id} className="px-3 py-1 bg-slate-50 border border-slate-100 rounded-lg text-[8px] font-mono font-bold text-slate-600">
                             {o.id}
                          </span>
                        ))
                      }
                   </div>
                </div>
             </div>

             <button 
                className="w-full mt-8 flex items-center justify-center gap-2 py-4 bg-white border border-slate-100 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-black hover:border-black transition-all"
             >
                View collector profile
                <ChevronRight className="w-3 h-3" />
             </button>
          </div>
        ))}
      </div>

      {filteredCustomers.length === 0 && (
         <div className="text-center py-32 space-y-4">
            <User className="w-12 h-12 text-slate-100 mx-auto" />
            <p className="text-slate-400 font-light italic">No heritage collectors found matching your search.</p>
         </div>
      )}
    </div>
  );
}
