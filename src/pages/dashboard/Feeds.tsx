import { RefreshCw, Bell, Mail } from 'lucide-react';

export function Feeds() {
  const filters = [
    { label: "ALL FEEDS", active: true },
    { label: "ATTENDANCE ALERTS" },
    { label: "ASSESSMENTS" },
    { label: "EVENT REMINDERS" },
    { label: "COACH MESSAGES" },
  ];

  return (
    <div className="p-8 md:p-12 max-w-[1600px] mx-auto">
      
      {/* Header */}
      <div className="flex justify-between items-end mb-16 relative">
        <div>
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse shadow-[0_0_8px_rgba(193,255,0,0.8)]"></span>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-500">UPLINK_NODE: ACTIVE</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter text-white flex gap-4">
            NOTIFICATIONS <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}>CONTROL</span>
          </h1>
        </div>
        <button className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all">
          <RefreshCw size={20} />
        </button>
      </div>

      {/* Control Bar: Filters & Mark Read */}
      <div className="bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-6 mb-12 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6">
        
        {/* Filter Pills */}
        <div className="flex flex-wrap gap-3">
          {filters.map((filter, idx) => (
            <button
              key={idx}
              type="button"
              className={`px-6 py-3.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                filter.active 
                  ? 'bg-primary-500 text-black shadow-[0_0_20px_rgba(193,255,0,0.15)]' 
                  : 'bg-[#111] hover:bg-white/5 border border-white/5 hover:border-white/10 text-white/40 hover:text-white'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Mark All Read Button */}
        <button className="flex items-center gap-3 px-6 py-3.5 border border-primary-500/30 rounded-xl text-[9px] font-black uppercase tracking-widest text-[#C1FF00] hover:bg-primary-500/5 transition-all">
          MARK ALL READ
          <div className="text-primary-500">
            <Mail size={12} />
          </div>
        </button>

      </div>

      {/* Main Notification Stream Card */}
      <div className="bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-12 min-h-[450px] flex items-center justify-center">
        <div className="text-center">
          <Bell size={36} className="text-white/15 mx-auto mb-4" />
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20">
            SATELLITE STREAM CLEAR. NO ACTIVE ALERTS FOR THIS CATEGORY.
          </p>
        </div>
      </div>

    </div>
  );
}
