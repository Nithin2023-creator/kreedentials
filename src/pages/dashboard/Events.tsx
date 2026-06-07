import { RefreshCw, Search, Trophy, Info } from 'lucide-react';

export function Events() {
  const filters = [
    { label: "ALL EVENTS", active: true },
    { label: "TOURNAMENTS" },
    { label: "CAMPS" },
    { label: "CLINICS" },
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
            EVENTS <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}>CONTROL</span>
          </h1>
        </div>
        <button className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all">
          <RefreshCw size={20} />
        </button>
      </div>

      {/* Control Bar: Search & Filters */}
      <div className="bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-6 mb-12 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        
        {/* Search Input */}
        <div className="relative w-full lg:max-w-md">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
          <input 
            type="text" 
            placeholder="Search campaigns, camps, or locations..."
            className="w-full bg-[#111] border border-white/5 rounded-xl pl-12 pr-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors placeholder:text-white/20"
          />
        </div>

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

      </div>

      {/* Main Grid: Directory & Console */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Available Events Directory */}
        <div>
          <h4 className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/20 mb-6">AVAILABLE_EVENTS_DIRECTORY</h4>
          <div className="bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-12 min-h-[400px] flex items-center justify-center">
            <div className="text-center">
              <Trophy size={32} className="text-white/10 mx-auto mb-4" />
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20">
                NO UPCOMING CAMPAIGNS MATCHING YOUR CRITERIA.
              </p>
            </div>
          </div>
        </div>

        {/* Live Campaign Console */}
        <div>
          <h4 className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/20 mb-6">LIVE_CAMPAIGN_CONSOLE</h4>
          <div className="bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-12 min-h-[400px] flex items-center justify-center">
            <div className="text-center max-w-sm">
              <Info size={32} className="text-white/10 mx-auto mb-4" />
              <h4 className="text-xs font-black uppercase text-white mb-2">SELECT AN EVENT</h4>
              <p className="text-[10px] text-white/30 leading-relaxed uppercase tracking-wider">
                Select any upcoming tournament, performance camp, or biomechanics clinic to view details, admission slots, and live alerts.
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
