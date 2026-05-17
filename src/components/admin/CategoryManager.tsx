import React, { useState } from "react";
import { 
  Plus, 
  Trash2, 
  Layers, 
  Tag, 
  ChevronRight,
  Package,
  ArrowRight
} from "lucide-react";
import { useEcommerce } from "../../context/EcommerceContext";

export default function CategoryManager() {
  const { categories, products, createCategory, deleteCategory } = useEcommerce();
  const [newCategory, setNewCategory] = useState("");

  const getProductCount = (category: string) => {
    return products.filter(p => p.category === category).length;
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategory.trim()) return;
    await createCategory(newCategory);
    setNewCategory("");
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-3xl font-display font-medium text-slate-900 tracking-tight">Taxonomy Structure</h1>
        <p className="text-slate-400 font-light mt-1">Organize the heritage collection into curated movements.</p>
      </div>

      <div className="bg-white p-10 rounded-[42px] border border-slate-100 shadow-sm">
         <h3 className="text-lg font-display font-medium text-slate-900 mb-8 tracking-tight">Define New Collection</h3>
         <form onSubmit={handleAdd} className="flex gap-4">
            <div className="relative flex-1">
               <Tag className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
               <input 
                 type="text" 
                 placeholder="e.g. Avant-Garde, Minimalist, Grand Complication..."
                 value={newCategory}
                 onChange={(e) => setNewCategory(e.target.value)}
                 className="w-full pl-14 pr-6 py-4 bg-slate-50 border-none rounded-2xl text-xs outline-none focus:ring-2 ring-black/5"
               />
            </div>
            <button 
              type="submit" 
              className="px-8 py-4 bg-black text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest shadow-xl shadow-black/10 hover:bg-slate-800 transition-all flex items-center gap-2"
            >
               <Plus className="w-4 h-4" />
               Expand Taxonomy
            </button>
         </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         {categories.filter(c => c !== "All").map((cat, i) => (
            <div key={i} className="group bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-black/5 transition-all flex items-center justify-between">
               <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100 group-hover:bg-black group-hover:text-white transition-colors">
                     <Layers className="w-6 h-6" />
                  </div>
                  <div>
                     <h4 className="font-bold text-slate-900 tracking-tight">{cat}</h4>
                     <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">{getProductCount(cat)} Active Models</p>
                  </div>
               </div>
               
               <div className="flex items-center gap-2">
                  <button onClick={() => deleteCategory(cat)} className="p-3 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all">
                     <Trash2 className="w-4 h-4" />
                  </button>
                  <div className="w-10 h-10 flex items-center justify-center text-slate-200">
                     <ChevronRight className="w-5 h-5" />
                  </div>
               </div>
            </div>
         ))}
      </div>

      <div className="bg-[#FAF9F6] p-10 rounded-[42px] border border-amber-100/30 flex items-center justify-between">
         <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-amber-100/30 rounded-3xl flex items-center justify-center">
               <Package className="w-8 h-8 text-amber-600" />
            </div>
            <div>
               <h4 className="font-display font-medium text-slate-900">Catalogue Integrity</h4>
               <p className="text-xs text-slate-500 max-w-md mt-1">Removing a category will not delete the associated products but will leave them unclassifed in the archives.</p>
            </div>
         </div>
      </div>
    </div>
  );
}
