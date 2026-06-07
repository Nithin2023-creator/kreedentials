import { RefreshCw, Shield, Calendar } from 'lucide-react';

export function Overview() {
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
            OVERVIEW <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}>CONTROL</span>
          </h1>
        </div>
        <button className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all">
          <RefreshCw size={20} />
        </button>
      </div>

      {/* Top Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {/* Stat 1 */}
        <div className="bg-[#0A0A0A] border border-white/5 rounded-2xl p-6">
          <h4 className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/30 mb-4">KREEDENTIALS ID</h4>
          <p className="text-2xl font-black italic uppercase tracking-tight text-primary-500">GENERATING...</p>
        </div>
        
        {/* Stat 2 */}
        <div className="bg-[#0A0A0A] border border-white/5 rounded-2xl p-6">
          <h4 className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/30 mb-4">CURRENT LEVEL</h4>
          <div className="flex items-center gap-3">
            <p className="text-2xl font-black italic uppercase tracking-tight text-white">KREATE</p>
            <span className="px-2 py-0.5 rounded border border-primary-500/30 bg-primary-500/10 text-[8px] font-black tracking-widest text-primary-500">LEVEL_01</span>
          </div>
        </div>

        {/* Stat 3 */}
        <div className="bg-[#0A0A0A] border border-white/5 rounded-2xl p-6">
          <h4 className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/30 mb-4">ATTENDANCE PERFORMANCE</h4>
          <p className="text-3xl font-black uppercase tracking-tighter text-white mb-1">100%</p>
          <p className="text-[9px] font-mono text-white/30">From 0 logged sessions</p>
        </div>

        {/* Stat 4 */}
        <div className="bg-[#0A0A0A] border border-white/5 rounded-2xl p-6">
          <h4 className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/30 mb-4">LATEST PERFORMANCE SCORE</h4>
          <p className="text-2xl font-black italic uppercase tracking-tight text-primary-500 mb-1">PENDING</p>
          <p className="text-[9px] font-mono text-white/30">Awaiting baseline assessment</p>
        </div>
      </div>

      {/* Middle Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-12">
        
        {/* Secure ID Card Container */}
        <div className="bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-8 relative overflow-hidden">
          <div className="flex items-center gap-2 mb-8 relative z-10">
            <div className="w-4 h-4 rounded-full border border-primary-500/30 flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-primary-500 rounded-full"></div>
            </div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white">KREEDENTIALS SECURE ID CARD</h3>
          </div>

          {/* The Physical Card UI */}
          <div className="bg-[#111] border border-white/10 rounded-2xl p-6 relative overflow-hidden shadow-2xl aspect-[1.6/1]">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none"></div>
            
            {/* Top Row: Chip & Logo */}
            <div className="flex justify-between items-start mb-8 relative z-10">
              <div className="w-12 h-9 rounded bg-gradient-to-br from-yellow-400/80 to-yellow-600/80 border border-yellow-300/30 flex items-center justify-center opacity-80">
                <div className="grid grid-cols-3 grid-rows-3 gap-[1px] w-[60%] h-[60%]">
                  {[...Array(9)].map((_, i) => <div key={i} className="border border-black/20"></div>)}
                </div>
              </div>
              <div className="text-right">
                <img src="/logo.png" alt="K3" className="h-4 w-auto opacity-50 mb-1 ml-auto" />
                <p className="text-[6px] font-bold uppercase tracking-[0.3em] text-white/20">K3 NETWORK SECURE</p>
              </div>
            </div>

            {/* Profile Row */}
            <div className="flex items-center gap-4 mb-10 relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-[#1A1A1A] border border-primary-500/30 flex items-center justify-center font-black text-primary-500 text-xl shadow-[0_0_15px_rgba(193,255,0,0.1)] relative">
                NI
                <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-primary-500 rounded-full border-2 border-[#111]"></div>
              </div>
              <div>
                <h2 className="text-xl font-bold tracking-tight text-white mb-0.5">NITHIN</h2>
                <p className="text-[9px] font-black uppercase tracking-widest text-primary-500">UPLINK PENDING</p>
                <div className="mt-2 opacity-30 flex gap-0.5">
                  {[...Array(30)].map((_, i) => (
                    <div key={i} className="bg-white h-3" style={{ width: Math.random() > 0.5 ? '2px' : '1px' }}></div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Row */}
            <div className="flex justify-between items-end border-t border-white/10 pt-4 relative z-10">
              <div>
                <p className="text-[6px] font-bold uppercase tracking-widest text-white/30 mb-1">ACCOUNT_LNK</p>
                <p className="text-[9px] font-bold text-white/70">Awaiting Hub Sync</p>
              </div>
              <div>
                <p className="text-[6px] font-bold uppercase tracking-widest text-white/30 mb-1">SPORT / POSITION</p>
                <p className="text-[9px] font-bold text-white/70">Football / Forward</p>
              </div>
              <div className="text-right">
                <p className="text-[6px] font-bold uppercase tracking-widest text-white/30 mb-1">LEVEL_TIER</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-primary-500">KREATE</p>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Briefing Card */}
        <div className="bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-8">
          <div className="flex items-center gap-2 mb-10">
            <div className="w-4 h-4 rounded-full bg-primary-500/10 flex items-center justify-center text-primary-500">
              <RefreshCw size={10} className="transform rotate-45" />
            </div>
            <h3 className="text-[10px] font-black italic uppercase tracking-[0.2em] text-white">TECHNICAL BRIEFING DETAILS</h3>
          </div>

          <div className="grid grid-cols-2 gap-y-10 gap-x-6 border-b border-white/5 pb-10 mb-8">
            <div>
              <p className="text-[7px] font-bold uppercase tracking-[0.2em] text-white/30 mb-3">TARGET SPORT</p>
              <h4 className="text-xl font-black uppercase tracking-tight text-white mb-1">FOOTBALL</h4>
              <p className="text-[10px] text-white/40">Position: Forward</p>
            </div>
            <div>
              <p className="text-[7px] font-bold uppercase tracking-[0.2em] text-white/30 mb-3">ACADEMY CENTER</p>
              <h4 className="text-xl font-black uppercase tracking-tight text-white mb-1">NONE ASSIGNED</h4>
              <p className="text-[10px] text-white/40">Loc: No center coordinates established</p>
            </div>
          </div>

          <div>
            <p className="text-[7px] font-bold uppercase tracking-[0.2em] text-white/30 mb-4">ASSIGNED SQUAD COACH</p>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/20">
                <Shield size={16} />
              </div>
              <div>
                <h4 className="text-sm font-black uppercase tracking-widest text-white mb-1">NO COACH ASSIGNED</h4>
                <p className="text-[10px] text-white/40">Elite Progression Specialist // Status: Active</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Third Row: Schedules & Notes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
        {/* Upcoming Schedules Container */}
        <div className="bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-8">
          <div className="flex items-center gap-2 mb-8">
            <div className="text-primary-500">
              <Calendar size={14} />
            </div>
            <h3 className="text-[10px] font-black italic uppercase tracking-[0.2em] text-white">UPCOMING SCHEDULES</h3>
          </div>
          
          <div className="space-y-4">
            <div className="bg-[#111] border border-white/5 rounded-xl p-6">
              <p className="text-[7px] font-bold uppercase tracking-[0.2em] text-white/30 mb-2">NEXT TRAINING SESSION</p>
              <h4 className="text-lg font-bold text-white mb-1">No Training Session Scheduled</h4>
              <p className="text-[10px] text-white/40">@ Awaiting Hub assignment</p>
            </div>
            <div className="bg-[#111] border border-white/5 rounded-xl p-6">
              <p className="text-[7px] font-bold uppercase tracking-[0.2em] text-white/30 mb-2">REGISTERED EVENT / CAMPAIGN</p>
              <p className="text-[10px] text-white/40 italic">Awaiting Campaign Registration</p>
            </div>
          </div>
        </div>

        {/* Latest Session Plan / Notes */}
        <div className="bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-8 flex flex-col justify-end">
          <div className="mb-4">
            <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-primary-500 mb-2">LATEST SESSION PLAN / NOTES</p>
            <p className="text-white/40 italic text-sm">"Maintain attendance streaks to unlock higher levels."</p>
          </div>
        </div>
      </div>

      {/* Fourth Row: Attendance Center */}
      <div className="bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-8 mb-12">
        <div className="flex items-center gap-2 mb-8">
          <div className="text-primary-500">
            <Calendar size={14} />
          </div>
          <h3 className="text-[10px] font-black italic uppercase tracking-[0.2em] text-white">ATTENDANCE CENTER</h3>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-[#111] border border-white/5 rounded-xl p-8 text-center flex flex-col items-center justify-center">
            <p className="text-4xl font-black text-primary-500 mb-2">0</p>
            <p className="text-[6px] font-bold uppercase tracking-[0.2em] text-white/30">SESSIONS COMPLETED</p>
          </div>
          <div className="bg-[#111] border border-white/5 rounded-xl p-8 text-center flex flex-col items-center justify-center">
            <p className="text-4xl font-black text-[#FF3366] mb-2">0</p>
            <p className="text-[6px] font-bold uppercase tracking-[0.2em] text-white/30">SESSIONS MISSED</p>
          </div>
          <div className="bg-[#111] border border-white/5 rounded-xl p-8 text-center flex flex-col items-center justify-center">
            <p className="text-4xl font-black text-[#FFCC00] mb-2">0</p>
            <p className="text-[6px] font-bold uppercase tracking-[0.2em] text-white/30">CURRENT STREAK</p>
          </div>
        </div>

        {/* Calendar & Log Stream */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
          
          {/* Calendar Widget */}
          <div className="bg-[#111] border border-white/5 rounded-2xl p-6 md:p-8">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-2 text-primary-500">
                <Calendar size={14} />
                <h4 className="text-[10px] font-black uppercase tracking-widest text-white">JUNE 2026</h4>
              </div>
              <div className="flex gap-2">
                <button className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/30 hover:text-white hover:bg-white/10 transition-colors">
                  <span className="text-xs">&lt;</span>
                </button>
                <button className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/30 hover:text-white hover:bg-white/10 transition-colors">
                  <span className="text-xs">&gt;</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2 text-center mb-4">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                <div key={i} className="text-[8px] font-bold text-white/20 uppercase">{day}</div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-2">
              {[...Array(30)].map((_, i) => (
                <div key={i} className="aspect-square bg-white/[0.02] border border-white/5 rounded-md flex items-center justify-center text-[10px] text-white/50 hover:bg-white/10 hover:text-white transition-colors cursor-pointer">
                  {i + 1}
                </div>
              ))}
            </div>
          </div>

          {/* Log Stream */}
          <div className="relative">
            <h4 className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/20 mb-8">RAW_ATTENDANCE_LOG_STREAM</h4>
            <div className="h-full flex items-center justify-center pb-20">
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/20 text-center">
                NO SESSIONS LOGGED IN RETRIEVAL SATELLITE
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
