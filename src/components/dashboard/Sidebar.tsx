import { 
  Target, 
  User, 
  Activity, 
  Heart, 
  Sliders, 
  Shirt, 
  Medal, 
  Calendar, 
  Radio, 
  LogOut,
  ChevronRight
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

export function Sidebar() {
  const menuItems = [
    { icon: Target, label: "OVERVIEW HUD", path: "/dashboard" },
    { icon: User, label: "PHYSICAL PROFILE", path: "/dashboard/profile" },
    { icon: Activity, label: "PERFORMANCE ANALYTICS", path: "/dashboard/analytics" },
    { icon: Heart, label: "BMI & COMPOSITION", path: "/dashboard/bmi" },
    { icon: Sliders, label: "TRAINING DIRECTIVES", path: "/dashboard/training" },
    { icon: Shirt, label: "GEAR DISPATCH", path: "/dashboard/gear" },
    { icon: Medal, label: "CABINET & BADGES", path: "/dashboard/badges" },
    { icon: Calendar, label: "CAMPAIGNS & EVENTS", path: "/dashboard/campaigns" },
    { icon: Radio, label: "SATELLITE FEEDS", path: "/dashboard/feeds" },
  ];

  return (
    <aside className="w-72 bg-[#050505] border-r border-white/5 h-screen flex flex-col py-6">
      {/* Brand */}
      <div className="px-8 mb-10 flex items-center gap-2">
        <img src="/logo.png" alt="KREEDENTIALS" className="h-6 w-auto object-contain" />
        <div className="w-1.5 h-1.5 bg-primary-500 rounded-full shadow-[0_0_8px_rgba(193,255,0,0.8)]"></div>
      </div>

      {/* User Card */}
      <div className="px-6 mb-8">
        <div className="bg-[#0A0A0A] border border-white/5 rounded-2xl p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-[#1A1A1A] flex items-center justify-center font-black text-primary-500 text-sm relative">
            NI
            <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-primary-500 rounded-full border-2 border-[#0A0A0A]"></div>
          </div>
          <div>
            <h3 className="text-white font-bold text-sm tracking-wide">Nithin</h3>
            <p className="text-[8px] font-black uppercase tracking-widest text-primary-500/70 mt-0.5">UPLINK PENDING</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-4 space-y-1">
        {menuItems.map((item, idx) => (
          <NavLink
            key={idx}
            to={item.path}
            end={item.path === "/dashboard"}
            className={({ isActive }) => `
              flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all group
              ${isActive 
                ? 'bg-primary-500 text-black font-black shadow-[0_0_20px_rgba(193,255,0,0.15)]' 
                : 'text-white/40 hover:text-white hover:bg-white/5 font-bold'
              }
            `}
          >
            {({ isActive }) => (
              <>
                <item.icon size={18} className={isActive ? 'text-black' : 'text-white/40 group-hover:text-white transition-colors'} />
                <span className="text-[10px] uppercase tracking-[0.2em]">{item.label}</span>
                {isActive && <ChevronRight size={14} className="ml-auto" />}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-6 mt-8">
        <button className="flex items-center gap-4 px-4 py-3 text-white/30 hover:text-white transition-colors w-full">
          <LogOut size={16} />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">SIGN OUT SYSTEM</span>
        </button>
      </div>
    </aside>
  );
}
