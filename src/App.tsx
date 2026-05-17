/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import EcommerceApp from "./components/EcommerceApp";
import AdminPanel from "./components/admin/AdminPanel";
import { EcommerceProvider, useEcommerce } from "./context/EcommerceContext";
import { ShieldAlert, ArrowLeft, Lock, User } from "lucide-react";

const AdminLoginPage = ({ onLogin }: { onLogin: () => void }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "admin" && password === "admin") {
      onLogin();
    } else {
      setError("Invalid administrative credentials.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="max-w-md w-full bg-white rounded-[40px] p-12 shadow-2xl shadow-slate-200/60 border border-slate-100">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-black rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-black/20">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-display font-semibold text-slate-900">Admin Terminal</h2>
          <p className="text-slate-400 font-light mt-2">Enter your encryption keys to proceed</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">Designation</label>
            <div className="relative">
              <User className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-14 pr-6 py-4 bg-slate-50 border-none rounded-2xl text-sm outline-none focus:ring-2 ring-black/5 transition-all"
                placeholder="Manager ID"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">Access Key</label>
            <div className="relative">
              <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-14 pr-6 py-4 bg-slate-50 border-none rounded-2xl text-sm outline-none focus:ring-2 ring-black/5 transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          {error && (
            <p className="text-rose-500 text-[10px] font-bold uppercase tracking-widest text-center">{error}</p>
          )}

          <button 
            type="submit"
            className="w-full py-4 bg-black text-white rounded-2xl text-xs font-bold uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-black/10 active:scale-[0.98]"
          >
            Authenticate Session
          </button>
        </form>

        <button 
          onClick={() => {
            window.history.pushState({}, "", "/");
            window.dispatchEvent(new PopStateEvent("popstate"));
          }}
          className="w-full mt-6 py-4 text-slate-400 text-[10px] font-bold uppercase tracking-widest hover:text-black transition-colors"
        >
          Cancel & Exit
        </button>
      </div>
    </div>
  );
};

const AppContent = () => {
  const { isInitialLoading } = useEcommerce();
  const [path, setPath] = useState(window.location.pathname);
  const [tempAdmin, setTempAdmin] = useState(localStorage.getItem("adminSession") === "active");

  useEffect(() => {
    const handlePathChange = () => setPath(window.location.pathname);
    window.addEventListener("popstate", handlePathChange);
    return () => window.removeEventListener("popstate", handlePathChange);
  }, []);

  const handleAdminLogin = () => {
    localStorage.setItem("adminSession", "active");
    setTempAdmin(true);
  };

  // Sync logout from AdminPanel if it has its own logout
  useEffect(() => {
    const checkSession = () => {
      const session = localStorage.getItem("adminSession") === "active";
      if (session !== tempAdmin) setTempAdmin(session);
    };
    const interval = setInterval(checkSession, 1000);
    return () => clearInterval(interval);
  }, [tempAdmin]);

  if (isInitialLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-12 h-12 border-4 border-slate-100 border-t-black rounded-full animate-spin"></div>
      </div>
    );
  }

  if (path === "/admin") {
    if (!tempAdmin) {
      return <AdminLoginPage onLogin={handleAdminLogin} />;
    }
    return <AdminPanel />;
  }

  return <EcommerceApp />;
};

export default function App() {
  return (
    <EcommerceProvider>
      <AppContent />
    </EcommerceProvider>
  );
}
