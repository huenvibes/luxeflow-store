import React, { useState } from "react";
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Edit3, 
  Trash2, 
  Image as ImageIcon,
  Check,
  X,
  Package,
  ChevronRight,
  TrendingUp,
  Tag,
  Star,
  Layers,
  Archive
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useEcommerce } from "../../context/EcommerceContext";
import { Product } from "../../types";

export default function ProductManager() {
  const { products, categories, createProduct, updateProduct, deleteProduct } = useEcommerce();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  
  const [formData, setFormData] = useState<Partial<Product>>({
    name: "",
    brand: "Chronos Heritage",
    price: 0,
    discountPrice: 0,
    category: categories[1] || "Classic",
    description: "",
    image: "",
    gallery: [],
    stock: 50,
    inStock: true,
    isNew: true,
    isFeatured: false,
    isBestSeller: false,
    isLimitedEdition: false,
    tags: [],
    accent: "bg-slate-900",
    specs: {
      Case: "41mm Titanium",
      Movement: "Self-winding Calibre",
      Water: "100m"
    }
  });

  const [tagInput, setTagInput] = useState("");

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.brand?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalData = {
      ...formData,
      tags: tagInput.split(",").map(t => t.trim()).filter(t => t),
      inStock: (formData.stock || 0) > 0 && formData.inStock
    };
    
    if (editingId) {
      await updateProduct(editingId, finalData);
      setEditingId(null);
    } else {
      await createProduct(finalData);
      setIsAdding(false);
    }
    setFormData({
      name: "", brand: "Chronos Heritage", price: 0, discountPrice: 0, category: categories[1] || "Classic", 
      description: "", image: "", gallery: [], stock: 50, inStock: true, isNew: true, isFeatured: false, 
      isBestSeller: false, isLimitedEdition: false, tags: [], accent: "bg-slate-900", specs: { Case: "41mm Titanium", Movement: "Self-winding Calibre", Water: "100m" }
    });
    setTagInput("");
  };

  const handleEdit = (p: Product) => {
    setFormData(p);
    setTagInput(p.tags?.join(", ") || "");
    setEditingId(p.id);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
           <h1 className="text-3xl font-display font-medium text-slate-900 tracking-tight">Catalog Management</h1>
           <p className="text-slate-400 font-light mt-1">Refine and expand the Chronos heritage collection.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="flex items-center justify-center gap-3 px-8 py-4 bg-black text-white rounded-2xl text-xs font-bold uppercase tracking-widest shadow-xl shadow-black/10 hover:bg-slate-800 transition-all"
        >
          <Plus className="w-4 h-4" />
          Introduce New Masterpiece
        </button>
      </div>

      <div className="flex items-center gap-4 py-2">
         <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
            <input 
              type="text" 
              placeholder="Search by model or collection..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white border border-slate-100 rounded-2xl text-xs outline-none focus:ring-2 ring-black/5"
            />
         </div>
         <button className="p-4 bg-white border border-slate-100 rounded-2xl text-slate-400 hover:text-black transition-colors">
            <Filter className="w-4 h-4" />
         </button>
      </div>

      <div className="bg-white rounded-[42px] border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
           <thead>
              <tr className="border-b border-slate-50">
                 <th className="px-10 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">Model</th>
                 <th className="px-10 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">Stock</th>
                 <th className="px-10 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">Status</th>
                 <th className="px-10 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">Valuation</th>
                 <th className="px-10 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">Discount</th>
                 <th className="px-10 py-6 text-right pr-12 text-[10px] font-bold uppercase tracking-widest text-slate-400">Actions</th>
              </tr>
           </thead>
           <tbody className="divide-y divide-slate-50">
              {filteredProducts.map((p) => (
                <tr key={p.id} className="group hover:bg-slate-50/50 transition-colors">
                   <td className="px-10 py-6">
                      <div className="flex items-center gap-5">
                         <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-50 shadow-inner">
                            <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                         </div>
                         <div>
                            <p className="font-bold text-slate-900 tracking-tight">{p.name}</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">{p.brand}</p>
                         </div>
                      </div>
                   </td>
                   <td className="px-10 py-6">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-900 font-mono">{p.stock || 0}</span>
                        <span className="text-[9px] text-slate-400 font-bold uppercase">Units</span>
                      </div>
                   </td>
                   <td className="px-10 py-6">
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border ${p.inStock && p.stock > 0 ? 'bg-emerald-50 border-emerald-100 text-emerald-600' : 'bg-rose-50 border-rose-100 text-rose-600'}`}>
                         <div className={`w-1 h-1 rounded-full ${p.inStock && p.stock > 0 ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
                         <span className="text-[9px] font-bold uppercase tracking-widest">{p.inStock && p.stock > 0 ? 'Available' : 'Reserved'}</span>
                      </div>
                   </td>
                   <td className="px-10 py-6">
                      <span className="text-sm font-bold text-slate-900 font-mono">${p.price.toLocaleString()}</span>
                   </td>
                   <td className="px-10 py-6">
                      <span className="text-sm font-bold text-slate-400 font-mono">{p.discountPrice ? `$${p.discountPrice.toLocaleString()}` : '—'}</span>
                   </td>
                   <td className="px-10 py-6 text-right pr-12">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => handleEdit(p)} className="p-3 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-black hover:shadow-sm transition-all">
                           <Edit3 className="w-4 h-4" />
                        </button>
                        <button onClick={() => deleteProduct(p.id)} className="p-3 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-rose-500 hover:shadow-sm transition-all">
                           <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                   </td>
                </tr>
              ))}
           </tbody>
        </table>
      </div>

      {/* Add/Edit Modal Overlay */}
      <AnimatePresence>
        {(isAdding || editingId) && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => { setIsAdding(false); setEditingId(null); }}
               className="absolute inset-0 bg-black/60 backdrop-blur-sm"
             />
             <motion.div 
               initial={{ opacity: 0, scale: 0.9, y: 20 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.9, y: 20 }}
               className="relative w-full max-w-4xl bg-white rounded-[42px] overflow-hidden shadow-2xl"
             >
                <div className="p-10 border-b border-slate-100 flex items-center justify-between">
                   <div>
                      <h2 className="text-2xl font-display font-medium">{editingId ? 'Refine Masterpiece' : 'Introduction Form'}</h2>
                      <p className="text-xs text-slate-400 font-light mt-1">Specify heritage details for the product collection.</p>
                   </div>
                   <button onClick={() => { setIsAdding(false); setEditingId(null); }} className="p-3 hover:bg-slate-50 rounded-full transition-colors text-slate-400 hover:text-black">
                      <X className="w-6 h-6" />
                   </button>
                </div>

                <form onSubmit={handleSubmit} className="p-10 space-y-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <div className="space-y-2">
                         <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">Model Designation</label>
                         <input 
                            required
                            type="text" 
                            className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl text-sm outline-none focus:ring-2 ring-black/5"
                            placeholder="e.g. Royal Oak 41mm"
                            value={formData.name || ""}
                            onChange={e => setFormData({...formData, name: e.target.value})}
                         />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">Brand / Manufacture</label>
                         <input 
                            required
                            type="text" 
                            className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl text-sm outline-none focus:ring-2 ring-black/5"
                            placeholder="e.g. Audemars Piguet"
                            value={formData.brand || ""}
                            onChange={e => setFormData({...formData, brand: e.target.value})}
                         />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">Market Valuation (USD)</label>
                         <input 
                            required
                            type="number" 
                            className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl text-sm outline-none focus:ring-2 ring-black/5"
                            placeholder="e.g. 52000"
                            value={formData.price || ""}
                            onChange={e => setFormData({...formData, price: Number(e.target.value)})}
                         />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">Discount Valuation (Optional)</label>
                         <input 
                            type="number" 
                            className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl text-sm outline-none focus:ring-2 ring-black/5"
                            placeholder="e.g. 48000"
                            value={formData.discountPrice || ""}
                            onChange={e => setFormData({...formData, discountPrice: Number(e.target.value)})}
                         />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">Inventory Count</label>
                         <input 
                            required
                            type="number" 
                            className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl text-sm outline-none focus:ring-2 ring-black/5"
                            placeholder="e.g. 50"
                            value={formData.stock || ""}
                            onChange={e => setFormData({...formData, stock: Number(e.target.value)})}
                         />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">Collection Category</label>
                         <select 
                            className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl text-sm outline-none focus:ring-2 ring-black/5 appearance-none"
                            value={formData.category}
                            onChange={e => setFormData({...formData, category: e.target.value})}
                         >
                            {categories.filter(c => c !== "All").map(c => (
                               <option key={c} value={c}>{c}</option>
                            ))}
                         </select>
                      </div>
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                         <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">Display Visual (URL)</label>
                         <div className="relative">
                            <ImageIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                            <input 
                               required
                               type="text" 
                               className="w-full pl-14 pr-6 py-4 bg-slate-50 border-none rounded-2xl text-sm outline-none focus:ring-2 ring-black/5"
                               placeholder="https://..."
                               value={formData.image || ""}
                               onChange={e => setFormData({...formData, image: e.target.value})}
                            />
                         </div>
                      </div>

                      <div className="space-y-2">
                         <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">Search Tags (comma separated)</label>
                         <input 
                            type="text" 
                            className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl text-sm outline-none focus:ring-2 ring-black/5"
                            placeholder="steel, automatic, blue dial"
                            value={tagInput}
                            onChange={e => setTagInput(e.target.value)}
                         />
                      </div>
                   </div>

                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">Gallery Assets (JSON array of URLs)</label>
                      <div className="relative">
                         <ImageIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                         <input 
                            type="text" 
                            className="w-full pl-14 pr-6 py-4 bg-slate-50 border-none rounded-2xl text-sm outline-none focus:ring-2 ring-black/5"
                            placeholder='["https://...", "https://..."]'
                            value={JSON.stringify(formData.gallery || [])}
                            onChange={e => { try { setFormData({...formData, gallery: JSON.parse(e.target.value)}); } catch(err) {} }}
                         />
                      </div>
                   </div>

                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">Heritage Description</label>
                      <textarea 
                         required
                         rows={4}
                         className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl text-sm outline-none focus:ring-2 ring-black/5 resize-none"
                         placeholder="Describe the architectural and movement significance..."
                         value={formData.description || ""}
                         onChange={e => setFormData({...formData, description: e.target.value})}
                      />
                   </div>

                   <div className="flex flex-wrap gap-8 items-center bg-slate-50 p-8 rounded-[32px] border border-slate-100">
                        <label className="flex items-center gap-3 cursor-pointer group">
                           <input 
                              type="checkbox" 
                              className="hidden" 
                              checked={formData.inStock} 
                              onChange={e => setFormData({...formData, inStock: e.target.checked})} 
                           />
                           <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${formData.inStock ? 'bg-black border-black' : 'border-slate-300 group-hover:border-slate-400'}`}>
                              {formData.inStock && <Check className="w-4 h-4 text-white" />}
                           </div>
                           <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600">Available</span>
                        </label>

                        <label className="flex items-center gap-3 cursor-pointer group">
                           <input 
                              type="checkbox" 
                              className="hidden" 
                              checked={formData.isNew} 
                              onChange={e => setFormData({...formData, isNew: e.target.checked})} 
                           />
                           <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${formData.isNew ? 'bg-black border-black' : 'border-slate-300 group-hover:border-slate-400'}`}>
                              {formData.isNew && <Check className="w-4 h-4 text-white" />}
                           </div>
                           <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600">New Arrival</span>
                        </label>

                        <label className="flex items-center gap-3 cursor-pointer group">
                           <input 
                              type="checkbox" 
                              className="hidden" 
                              checked={formData.isFeatured} 
                              onChange={e => setFormData({...formData, isFeatured: e.target.checked})} 
                           />
                           <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${formData.isFeatured ? 'bg-black border-black' : 'border-slate-300 group-hover:border-slate-400'}`}>
                              {formData.isFeatured && <Check className="w-4 h-4 text-white" />}
                           </div>
                           <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600">Featured</span>
                        </label>

                        <label className="flex items-center gap-3 cursor-pointer group">
                           <input 
                              type="checkbox" 
                              className="hidden" 
                              checked={formData.isBestSeller} 
                              onChange={e => setFormData({...formData, isBestSeller: e.target.checked})} 
                           />
                           <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${formData.isBestSeller ? 'bg-black border-black' : 'border-slate-300 group-hover:border-slate-400'}`}>
                              {formData.isBestSeller && <Check className="w-4 h-4 text-white" />}
                           </div>
                           <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600">Best Seller</span>
                        </label>

                        <label className="flex items-center gap-3 cursor-pointer group">
                           <input 
                              type="checkbox" 
                              className="hidden" 
                              checked={formData.isLimitedEdition} 
                              onChange={e => setFormData({...formData, isLimitedEdition: e.target.checked})} 
                           />
                           <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${formData.isLimitedEdition ? 'bg-black border-black' : 'border-slate-300 group-hover:border-slate-400'}`}>
                              {formData.isLimitedEdition && <Check className="w-4 h-4 text-white" />}
                           </div>
                           <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600">Limited Edition</span>
                        </label>
                   </div>

                   <div className="pt-4">
                      <button 
                        type="submit" 
                        className="w-full py-6 bg-black text-white rounded-3xl font-bold text-sm uppercase tracking-widest shadow-2xl shadow-black/20 hover:bg-slate-800 transition-all"
                      >
                         {editingId ? 'Seal Product Refinement' : 'Integrate Into Collection'}
                      </button>
                   </div>
                </form>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
