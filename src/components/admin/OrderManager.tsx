import React, { useState } from "react";
import { 
  Search, 
  Filter, 
  ChevronRight, 
  MoreHorizontal, 
  Eye, 
  CreditCard, 
  Truck, 
  CheckCircle2, 
  XCircle,
  Package,
  ShoppingBag,
  ArrowUpRight,
  Clock,
  User,
  Mail,
  Calendar,
  Hash
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useEcommerce } from "../../context/EcommerceContext";
import { Order } from "../../types";

export default function OrderManager() {
  const { allOrders, updateOrderStatus } = useEcommerce();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = allOrders.filter(o => 
    o.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
    o.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    o.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'Delivered': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'Cancelled': return 'bg-rose-50 text-rose-600 border-rose-100';
      case 'Shipped': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'Processing': return 'bg-amber-50 text-amber-600 border-amber-100';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  const statusOptions: Order['status'][] = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display font-medium text-slate-900 tracking-tight">Order Fulfilment</h1>
        <p className="text-slate-400 font-light mt-1">Manage client acquisitions and heritage logistics.</p>
      </div>

      <div className="flex items-center gap-4 py-2">
         <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
            <input 
              type="text" 
              placeholder="Search by ID, customer, or status..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white border border-slate-100 rounded-2xl text-xs outline-none focus:ring-2 ring-black/5"
            />
         </div>
         {["All", "Processing", "Shipped", "Delivered"].map(f => (
            <button key={f} className="px-5 py-4 bg-white border border-slate-100 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-black transition-all">
               {f}
            </button>
         ))}
      </div>

      <div className="bg-white rounded-[42px] border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
           <thead>
              <tr className="border-b border-slate-50">
                 <th className="px-10 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">Order Ref</th>
                 <th className="px-10 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">Customer</th>
                 <th className="px-10 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">Date</th>
                 <th className="px-10 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">Valuation</th>
                 <th className="px-10 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">Status</th>
                 <th className="px-10 py-6 text-right pr-12 text-[10px] font-bold uppercase tracking-widest text-slate-400">Details</th>
              </tr>
           </thead>
           <tbody className="divide-y divide-slate-50">
              {filteredOrders.map((o) => (
                <tr key={o.id} className="group hover:bg-slate-50/50 transition-colors">
                   <td className="px-10 py-6">
                      <p className="font-bold text-slate-900 tracking-tight">{o.id}</p>
                   </td>
                   <td className="px-10 py-6">
                      <div>
                         <p className="text-xs font-bold text-slate-900">{o.customerName || 'Anonymous'}</p>
                         <p className="text-[10px] text-slate-400 mt-0.5">{o.customerEmail}</p>
                      </div>
                   </td>
                   <td className="px-10 py-6">
                      <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">{o.date}</span>
                   </td>
                   <td className="px-10 py-6">
                      <span className="text-sm font-bold text-slate-900 font-mono">${o.total.toLocaleString()}</span>
                   </td>
                   <td className="px-10 py-6">
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border ${getStatusColor(o.status)}`}>
                         <div className={`w-1 h-1 rounded-full ${o.status === 'Delivered' ? 'bg-emerald-500' : 'bg-blue-500'}`}></div>
                         <span className="text-[9px] font-bold uppercase tracking-widest">{o.status}</span>
                      </div>
                   </td>
                   <td className="px-10 py-6 text-right pr-12">
                      <button onClick={() => setSelectedOrder(o)} className="p-3 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-black hover:shadow-sm transition-all group-hover:bg-black group-hover:text-white">
                         <Eye className="w-4 h-4" />
                      </button>
                   </td>
                </tr>
              ))}
           </tbody>
        </table>
        {filteredOrders.length === 0 && (
           <div className="text-center py-32 space-y-4">
              <ShoppingBag className="w-12 h-12 text-slate-100 mx-auto" />
              <p className="text-slate-400 font-light italic">No heritage acquisitions found matching your criteria.</p>
           </div>
        )}
      </div>

      {/* Order Detail Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrder(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
               initial={{ opacity: 0, scale: 0.9, y: 20 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.9, y: 20 }}
               className="relative w-full max-w-4xl bg-[#FDFDFD] rounded-[48px] overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
            >
               {/* Left Column: Summary */}
               <div className="w-full md:w-80 bg-slate-50 border-r border-slate-100 p-10 space-y-10">
                  <div className="space-y-4">
                     <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center shadow-xl shadow-black/10">
                        <ShoppingBag className="w-6 h-6 text-white" />
                     </div>
                     <div>
                        <h2 className="text-xl font-display font-bold text-slate-900 tracking-tight">{selectedOrder.id}</h2>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Heritage Acquisition</p>
                     </div>
                  </div>

                  <div className="space-y-6">
                     <div className="space-y-3">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Order Status</p>
                        <select 
                          value={selectedOrder.status}
                          onChange={(e) => updateOrderStatus(selectedOrder.id, e.target.value as Order['status'])}
                          className="w-full px-5 py-3.5 bg-white border border-slate-100 rounded-2xl text-[10px] font-bold uppercase tracking-widest outline-none focus:ring-2 ring-black/5"
                        >
                           {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                     </div>

                     <div className="p-6 rounded-3xl bg-white border border-slate-100 shadow-sm space-y-3">
                        <div>
                           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Subtotal</p>
                           <p className="text-lg font-display font-bold text-slate-900">${selectedOrder.subtotal?.toLocaleString() || selectedOrder.total.toLocaleString()}</p>
                        </div>
                        {selectedOrder.discount > 0 && (
                           <div className="flex justify-between text-emerald-600">
                              <span className="text-[9px] font-bold uppercase tracking-widest">Discount</span>
                              <span className="text-[9px] font-bold">-${selectedOrder.discount.toLocaleString()}</span>
                           </div>
                        )}
                        <div className="pt-3 border-t border-slate-50 flex justify-between items-end">
                           <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total</span>
                           <span className="text-xl font-display font-bold text-slate-900">${selectedOrder.total.toLocaleString()}</span>
                        </div>
                     </div>
                  </div>

                  <div className="space-y-4 pt-10 border-t border-slate-100">
                     <div className="flex items-center gap-3 text-slate-600">
                        <User className="w-4 h-4 text-slate-300" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">{selectedOrder.customerName}</span>
                     </div>
                     <div className="flex items-center gap-3 text-slate-600">
                        <Mail className="w-4 h-4 text-slate-300" />
                        <span className="text-[10px] font-bold uppercase tracking-widest truncate">{selectedOrder.customerEmail}</span>
                     </div>
                     {selectedOrder.customerPhone && (
                        <div className="flex items-center gap-3 text-slate-600">
                           <Clock className="w-4 h-4 text-slate-300" />
                           <span className="text-[10px] font-bold uppercase tracking-widest">{selectedOrder.customerPhone}</span>
                        </div>
                     )}
                     <div className="flex items-center gap-3 text-slate-600">
                        <Calendar className="w-4 h-4 text-slate-300" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">{selectedOrder.date}</span>
                     </div>
                     {selectedOrder.shippingAddress && (
                        <div className="pt-4 space-y-2 border-t border-slate-50 mt-4">
                           <p className="text-[9px] font-bold text-slate-300 uppercase tracking-[0.2em]">Shipping Logistics</p>
                           <p className="text-[10px] text-slate-500 font-medium leading-relaxed">
                              {selectedOrder.shippingAddress.street}<br/>
                              {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.zipCode}<br/>
                              {selectedOrder.shippingAddress.country}
                           </p>
                        </div>
                     )}
                  </div>
               </div>

               {/* Right Column: Items */}
               <div className="flex-1 p-12 overflow-y-auto custom-scrollbar bg-white">
                  <div className="flex items-center justify-between mb-10">
                     <h3 className="text-lg font-display font-medium text-slate-900 tracking-tight">Acquisition Manifest</h3>
                     <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{selectedOrder.items.length} Distinct References</span>
                  </div>

                  <div className="space-y-6">
                     {selectedOrder.items.map((item, i) => (
                        <div key={i} className="flex items-center gap-6 p-5 rounded-3xl bg-slate-50/50 border border-slate-100 hover:bg-slate-50 transition-colors">
                           <div className="w-20 h-20 rounded-2xl overflow-hidden bg-white shadow-sm shrink-0">
                              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                           </div>
                           <div className="flex-1">
                              <div className="flex justify-between mb-1">
                                 <h4 className="font-bold text-slate-900 tracking-tight">{item.name}</h4>
                                 <span className="text-sm font-bold text-slate-900">${item.price.toLocaleString()}</span>
                              </div>
                              <div className="flex items-center justify-between mt-2">
                                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Qty: {item.quantity}</p>
                                 <p className="text-[10px] font-bold text-slate-900 uppercase tracking-widest">Subtotal: ${(item.price * item.quantity).toLocaleString()}</p>
                              </div>
                           </div>
                        </div>
                     ))}
                  </div>

                  <div className="mt-12 p-8 rounded-[32px] bg-slate-900 text-white flex items-center justify-between">
                     <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                           <CreditCard className="w-6 h-6" />
                        </div>
                        <div>
                           <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Payment Method</p>
                           <p className="text-xs font-bold font-sans uppercase tracking-widest">{selectedOrder.paymentMethod || 'Heritage Wire'}</p>
                        </div>
                     </div>
                     <ArrowUpRight className="w-6 h-6 text-white/20" />
                  </div>

                  {selectedOrder.notes && (
                    <div className="mt-8 p-8 rounded-[32px] bg-slate-50 border border-slate-100">
                       <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Collector Notes</p>
                       <p className="text-xs text-slate-600 italic font-light leading-relaxed">"{selectedOrder.notes}"</p>
                    </div>
                  )}
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
