import React from "react";
import { 
  BarChart3, 
  ShoppingBag, 
  Users, 
  Plus, 
  Eye, 
  UserCog, 
  Truck, 
  LogOut, 
  Search, 
  Bell, 
  ArrowUpRight, 
  Clock, 
  CheckCircle2, 
  AlertCircle 
} from "lucide-react";
import { motion } from "motion/react";

interface StatItem {
  label: string;
  value: string;
  change: string;
  icon: React.ElementType;
  color: string;
}

const stats: StatItem[] = [
  { label: "Total Sales", value: "$42,500.00", change: "+12.5%", icon: BarChart3, color: "text-blue-500" },
  { label: "Total Orders", value: "2,430", change: "+5.2%", icon: ShoppingBag, color: "text-purple-500" },
  { label: "Customer Activity", value: "12.8k", change: "+8.1%", icon: Users, color: "text-green-500" },
];

const Navbar = () => (
  <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-4 bg-white/70 backdrop-blur-xl border-bottom border-slate-200/60">
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center">
        <span className="text-white font-display font-semibold text-lg">C</span>
      </div>
      <span className="font-display font-semibold text-xl tracking-tight">Chronos</span>
    </div>
    
    <div className="flex items-center gap-6">
      <div className="hidden md:flex relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input 
          type="text" 
          placeholder="Search products..." 
          className="pl-10 pr-4 py-2 bg-slate-100/50 rounded-full text-sm border-transparent focus:bg-white focus:border-slate-200 outline-none transition-all w-64"
        />
      </div>
      
      <button className="relative p-2 text-slate-500 hover:text-brand-primary transition-colors">
        <Bell className="w-5 h-5" />
        <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
      </button>

      <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-medium text-slate-900 leading-none">hue.n.vibes@gmail.com</p>
          <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider font-semibold">Store Manager</p>
        </div>
        <button className="p-2 text-slate-400 hover:text-rose-500 transition-colors">
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </div>
  </nav>
);

const Header = () => (
  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
    <div>
      <div className="flex items-center gap-2 mb-1">
        <h1 className="text-3xl font-display font-semibold tracking-tight">Dashboard Overview</h1>
        <div className="flex items-center gap-1.5 px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-100">
          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
          <span className="text-[11px] font-bold uppercase tracking-wider">Connected</span>
        </div>
      </div>
      <p className="text-slate-500 text-sm">Monitor your fashion empire's performance in real-time.</p>
    </div>
    
    <div className="flex items-center gap-2">
      <button className="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
        Export Report
      </button>
      <button className="px-4 py-2 text-sm font-medium text-white bg-brand-primary rounded-lg hover:opacity-90 transition-opacity">
        Live View
      </button>
    </div>
  </div>
);

const SummaryCards = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
    {stats.map((stat, i) => (
      <motion.div 
        key={stat.label}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.1 }}
        className="glass-panel p-6 rounded-2xl group hover:border-slate-300 transition-all cursor-default"
      >
        <div className="flex items-start justify-between mb-4">
          <div className={`p-2.5 rounded-xl bg-slate-50 group-hover:scale-110 transition-transform ${stat.color}`}>
            <stat.icon className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">
            {stat.change}
          </span>
        </div>
        <h3 className="text-slate-500 text-sm font-medium mb-1">{stat.label}</h3>
        <p className="text-2xl font-display font-semibold tracking-tight">{stat.value}</p>
      </motion.div>
    ))}
  </div>
);

const ActivityLog = () => {
  const logs = [
    { time: "09:42:15", event: "NEW_ORDER", msg: "Order #8429 received via Stripe", status: "success" },
    { time: "09:41:02", event: "SYNC_INV", msg: "Inventory updated: 'Midnight Chronos'", status: "info" },
    { time: "09:38:55", event: "USER_AUTH", msg: "Admin session authenticated from 192.168.1.1", status: "success" },
    { time: "09:35:12", event: "WEBHOOK", msg: "Event: customer.subscription.created", status: "info" },
    { time: "09:32:00", event: "ERR_REF", msg: "Failed API request: /v1/products/lookup", status: "error" },
    { time: "09:30:45", event: "SYS_HEALTH", msg: "Node backend reports 100% uptime", status: "success" },
  ];

  return (
    <div className="terminal-panel h-full min-h-[400px] flex flex-col">
      <div className="px-4 py-3 border-b border-white/5 bg-white/5 flex items-center justify-between">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-rose-500/50"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50"></div>
        </div>
        <span className="text-[10px] text-white/40 uppercase tracking-widest font-mono">Real-time Activity Stream</span>
      </div>
      <div className="p-5 font-mono overflow-y-auto space-y-2 flex-1 scrollbar-hide">
        {logs.map((log, i) => (
          <div key={i} className="flex gap-4 group">
            <span className="text-white/20 whitespace-nowrap">{log.time}</span>
            <span className={`${
              log.status === 'success' ? 'text-emerald-400' : 
              log.status === 'error' ? 'text-rose-400' : 'text-blue-400'
            } font-bold opacity-80 uppercase tracking-tighter`}>[{log.event}]</span>
            <span className="text-white/70 group-hover:text-white transition-colors">{log.msg}</span>
          </div>
        ))}
        <div className="flex gap-2 items-center">
          <span className="text-emerald-400 animate-pulse">_</span>
          <span className="text-white/20 text-[10px] uppercase tracking-widest">Awaiting events...</span>
        </div>
      </div>
    </div>
  );
};

const QuickActions = () => {
  const actions = [
    { title: "Add Product", desc: "Upload new collection items", icon: Plus, bg: "bg-brand-primary text-white" },
    { title: "View Orders", desc: "Process and fulfill shipments", icon: Eye, bg: "bg-white text-slate-900 border border-slate-200" },
    { title: "Manage Users", desc: "Adjust permissions & roles", icon: UserCog, bg: "bg-white text-slate-900 border border-slate-200" },
    { title: "Track Delivery", desc: "Real-time logistics status", icon: Truck, bg: "bg-white text-slate-900 border border-slate-200" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {actions.map((action, i) => (
        <button 
          key={action.title}
          className={`group relative overflow-hidden flex flex-col items-start p-5 rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] ${action.bg}`}
        >
          <div className={`p-2 rounded-xl mb-3 ${action.bg === 'bg-brand-primary text-white' ? 'bg-white/20' : 'bg-slate-50'}`}>
            <action.icon className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-semibold mb-1">{action.title}</h4>
          <p className={`text-xs ${action.bg === 'bg-brand-primary text-white' ? 'text-white/70' : 'text-slate-500'}`}>{action.desc}</p>
        </button>
      ))}
    </div>
  );
};

const RecentOrders = () => (
  <div className="glass-panel rounded-2xl overflow-hidden mb-6">
    <div className="p-5 border-b border-slate-100 flex items-center justify-between">
      <h3 className="font-semibold text-slate-900">Recent Orders</h3>
      <button className="text-xs font-bold text-slate-400 hover:text-brand-primary transition-colors flex items-center gap-1 uppercase tracking-wider">
        View All <ArrowUpRight className="w-3 h-3" />
      </button>
    </div>
    <div className="divide-y divide-slate-100">
      {[1, 2, 3].map((order) => (
        <div key={order} className="p-4 flex items-center justify-between group hover:bg-slate-50/50 transition-colors">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-100 overflow-hidden flex items-center justify-center">
               <img 
                 src={`https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&q=80&fit=crop`} 
                 alt="Product"
                 className="w-full h-full object-cover"
               />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-900 leading-tight">Silver Chronograph v2</p>
              <p className="text-[11px] text-slate-500 flex items-center gap-1.5 mt-1">
                <span className="font-mono text-slate-400">#ORD-2849</span>
                <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                <span>2 mins ago</span>
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-slate-900">$299.00</p>
            <div className="flex items-center justify-end gap-1 text-[10px] font-bold text-emerald-500 uppercase tracking-tighter">
              <CheckCircle2 className="w-2.5 h-2.5" />
              <span>Paid</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const UserProfile = () => (
  <div className="glass-panel p-6 rounded-2xl mb-6 bg-gradient-to-br from-indigo-50/50 to-white">
    <div className="flex items-center gap-4 mb-6">
      <div className="relative">
        <div className="w-16 h-16 rounded-2xl bg-slate-200 overflow-hidden border-2 border-white shadow-sm">
          <img 
            src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=128&h=128&q=80&fit=crop" 
            alt="User"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-2 border-white"></div>
      </div>
      <div>
        <h2 className="text-lg font-display font-semibold tracking-tight">Johnathan Chronos</h2>
        <p className="text-sm text-slate-500">Founder & Creative Director</p>
      </div>
    </div>
    
    <div className="grid grid-cols-2 gap-4">
      <div className="p-3 rounded-xl bg-white border border-slate-100 shadow-sm">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Profits</p>
        <p className="text-lg font-display font-semibold">$12,408</p>
      </div>
      <div className="p-3 rounded-xl bg-white border border-slate-100 shadow-sm">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Satisfaction</p>
        <p className="text-lg font-display font-semibold">98.2%</p>
      </div>
    </div>
  </div>
);

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-8 py-8">
        <Header />
        <SummaryCards />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (8 units) */}
          <div className="lg:col-span-12 xl:col-span-8">
            <QuickActions />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-6">
                <UserProfile />
                <div className="glass-panel p-5 rounded-2xl overflow-hidden">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-slate-900">Platform Health</h3>
                    <div className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full text-[10px] font-bold uppercase tracking-wider">Operational</div>
                  </div>
                  <div className="space-y-4">
                    {['Server Latency', 'Database Load', 'Cloudinary Sync'].map((item, i) => (
                      <div key={item}>
                        <div className="flex justify-between text-xs mb-1.5">
                          <span className="text-slate-500">{item}</span>
                          <span className="font-medium text-slate-400">{80 + i * 5}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${80 + i * 5}%` }}
                            transition={{ duration: 1, delay: i * 0.2 }}
                            className="h-full bg-slate-800 rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div>
                <RecentOrders />
                <div className="glass-panel p-5 rounded-2xl">
                   <div className="flex items-center justify-between mb-5">
                      <h3 className="font-semibold text-slate-900">Top Categories</h3>
                      <BarChart3 className="w-4 h-4 text-slate-400" />
                   </div>
                   <div className="space-y-4">
                      {[
                        { label: 'Watches', val: 65, color: 'bg-indigo-500' },
                        { label: 'Shoes', val: 25, color: 'bg-purple-500' },
                        { label: 'Accessories', val: 10, color: 'bg-slate-400' }
                      ].map((item) => (
                        <div key={item.label} className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full ${item.color}`} />
                          <span className="text-sm text-slate-600 flex-1">{item.label}</span>
                          <span className="text-sm font-semibold">{item.val}%</span>
                        </div>
                      ))}
                   </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (4 units) */}
          <div className="lg:col-span-12 xl:col-span-4 h-full sticky top-[104px]">
             <ActivityLog />
             <div className="mt-8 glass-panel p-6 rounded-2xl bg-dark-slate-900 border-none relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-3xl rounded-full translate-x-12 -translate-y-12 group-hover:bg-purple-500/20 transition-all"></div>
                <h4 className="font-display font-semibold text-lg mb-2 relative z-10">Pro Plan Active</h4>
                <p className="text-sm text-slate-500 mb-4 relative z-10">Advanced analytics and multi-store support enabled.</p>
                <button className="w-full py-3 bg-slate-900 text-white rounded-xl text-sm font-medium hover:bg-black transition-colors relative z-10 shadow-lg shadow-slate-900/10">
                   Billing History
                </button>
             </div>
          </div>
        </div>
      </main>

      <footer className="max-w-7xl mx-auto px-8 py-12 border-t border-slate-200 mt-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-slate-400 text-sm">
            <span>© 2026 Chronos Fashion Group</span>
            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
            <a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a>
            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
            <a href="#" className="hover:text-brand-primary transition-colors">Terms of Service</a>
          </div>
          <div className="flex items-center gap-4">
             <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white overflow-hidden ring-1 ring-slate-100">
                    <img src={`https://i.pravatar.cc/100?u=${i}`} alt="Avatar" />
                  </div>
                ))}
             </div>
             <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest pl-2">+12 users online</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
