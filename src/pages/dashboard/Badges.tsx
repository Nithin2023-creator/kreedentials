import { RefreshCw, Trophy, Flame, Zap, Crown, Shirt, Lock, Award } from 'lucide-react';

export function Badges() {
  const levels = [
    { num: 1, label: "KREATE", sub: "ACTIVE_TIER", active: true },
    { num: 2, label: "KOMMIT", sub: "LOCKED", active: false },
    { num: 3, label: "KONQUER", sub: "LOCKED", active: false },
  ];

  const badges = [
    { 
      icon: Flame, 
      color: "text-orange-500",
      bg: "bg-orange-500/10",
      label: "DISCIPLINE MASTER", 
      desc: "Achieve perfect attendance streak of 5+ sessions.", 
      reqLabel: "REQUIREMENT:",
      reqVal: "STREAK 0 / 5" 
    },
    { 
      icon: Zap, 
      color: "text-yellow-400",
      bg: "bg-yellow-400/10",
      label: "BIOMETRIC LEAP", 
      desc: "Reach overall performance average score above 80%.", 
      reqLabel: "REQUIREMENT:",
      reqVal: "AVG SCORE 0 / 80%" 
    },
    { 
      icon: Crown, 
      color: "text-amber-500",
      bg: "bg-amber-500/10",
      label: "VANGUARD SPIRIT", 
      desc: "Achieved promotion out of standard Kreate tier.", 
      reqLabel: "REQUIREMENT:",
      reqVal: "LEVEL > KREATE" 
    },
    { 
      icon: Shirt, 
      color: "text-blue-400",
      bg: "bg-blue-400/10",
      label: "TACTICAL GEAR", 
      desc: "Successfully dispatched a performance apparel kit.", 
      reqLabel: "REQUIREMENT:",
      reqVal: "APPAREL ISSUED" 
    },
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
            ACHIEVEMENTS <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}>CONTROL</span>
          </h1>
        </div>
        <button className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all">
          <RefreshCw size={20} />
        </button>
      </div>

      {/* Level Progression Card */}
      <div className="bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-8 md:p-12 mb-12">
        <div className="inline-flex items-center gap-2 mb-8">
          <span className="text-[10px] font-bold font-mono text-primary-500">// LEVEL_PROGRESSION_MAP</span>
        </div>
        <h2 className="text-xl font-black italic uppercase tracking-tight text-white mb-16">LEVEL PROGRESSION</h2>

        {/* Timeline Map */}
        <div className="relative flex flex-col md:flex-row items-center justify-between gap-12 md:gap-6 px-12">
          {/* Horizontal Line behind items */}
          <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-white/5 -translate-y-1/2 hidden md:block z-0" />
          
          {levels.map((lvl, idx) => (
            <div key={idx} className="flex flex-col items-center text-center z-10 relative flex-1">
              {/* Circle Index */}
              <div className={`w-14 h-14 rounded-full flex items-center justify-center font-black text-sm transition-all mb-6 ${
                lvl.active 
                  ? 'bg-black border-2 border-primary-500 text-primary-500 shadow-[0_0_20px_rgba(193,255,0,0.3)]' 
                  : 'bg-black border-2 border-white/5 text-white/20'
              }`}>
                {lvl.num}
              </div>

              {/* Labels */}
              <h4 className={`text-md font-black italic uppercase tracking-tight mb-1 ${
                lvl.active ? 'text-primary-500' : 'text-white/20'
              }`}>
                {lvl.label}
              </h4>
              <p className={`text-[8px] font-mono uppercase tracking-widest ${
                lvl.active ? 'text-primary-500/70' : 'text-white/10'
              }`}>
                {lvl.sub}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Earned Badges Card */}
      <div className="bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-8 md:p-12 mb-12">
        <div className="flex items-center gap-4 mb-12">
          <div className="text-primary-500">
            <Trophy size={20} strokeWidth={2.5} />
          </div>
          <h2 className="text-xl font-black italic uppercase tracking-tight text-white">EARNED BADGES</h2>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((badge, idx) => (
            <div key={idx} className="bg-[#111]/40 border border-white/5 rounded-2xl p-6 relative overflow-hidden group hover:border-white/10 transition-colors opacity-40">
              {/* Lock Icon Top Right */}
              <div className="absolute top-4 right-4 text-white/20">
                <Lock size={12} />
              </div>

              {/* Badge Icon */}
              <div className={`w-12 h-12 rounded-xl ${badge.bg} flex items-center justify-center ${badge.color} mb-6`}>
                <badge.icon size={20} strokeWidth={2.5} />
              </div>

              {/* Text */}
              <h4 className="text-xs font-black uppercase tracking-wider text-white mb-2">{badge.label}</h4>
              <p className="text-[10px] text-white/40 leading-relaxed mb-6">{badge.desc}</p>

              {/* Requirement Footer */}
              <div className="pt-4 border-t border-white/5 flex justify-between items-center text-[7px] font-bold uppercase tracking-widest">
                <span className="text-white/20">{badge.reqLabel}</span>
                <span className="text-white/40">{badge.reqVal}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Third Row: Certificates & Campaigns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Certificates Cabinet */}
        <div className="bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-8 md:p-12 flex flex-col justify-between min-h-[350px]">
          <div>
            <div className="flex items-center gap-4 mb-10">
              <div className="text-primary-500">
                <Award size={20} strokeWidth={2.5} />
              </div>
              <h2 className="text-xl font-black italic uppercase tracking-tight text-white">CERTIFICATES CABINET</h2>
            </div>

            <div className="bg-[#111] border border-white/5 rounded-2xl p-6 flex justify-between items-center">
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-white mb-1">Level Progression Certificate</h4>
                <p className="text-[9px] font-mono text-white/40">Tier level: Kreate // Status: Verified</p>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 border border-[#C1FF00]/40 rounded-xl text-[9px] font-black uppercase tracking-widest text-[#C1FF00] hover:bg-[#C1FF00]/10 transition-colors">
                VIEW
                <span className="text-xs">↓</span>
              </button>
            </div>
          </div>

          <div className="mt-8">
            <p className="text-[7px] font-bold uppercase tracking-[0.2em] text-white/30 mb-2">OFFICIAL CREDENTIAL VERIFICATION</p>
            <p className="text-[10px] text-white/40 leading-relaxed">
              Certificates are issued and certified securely by the K3 Township Athlete Board.
            </p>
          </div>
        </div>

        {/* Tournament Campaigns */}
        <div className="bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-8 md:p-12 min-h-[350px]">
          <div className="flex items-center gap-4 mb-10">
            <div className="text-primary-500">
              <Trophy size={20} strokeWidth={2.5} />
            </div>
            <h2 className="text-xl font-black italic uppercase tracking-tight text-white">TOURNAMENT CAMPAIGNS</h2>
          </div>

          <div className="space-y-4">
            <div className="bg-[#111] border border-white/5 rounded-2xl p-6">
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-xs font-black uppercase tracking-wider text-white">National Youth Athletics Cup</h4>
                <span className="px-3 py-1 bg-white/5 border border-white/5 rounded-full text-[8px] text-white/40">June 15, 2026</span>
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[7px] font-bold uppercase tracking-[0.2em] text-white/20 mb-1">ROLE:</p>
                  <p className="text-[10px] font-black uppercase text-white/80">Participant</p>
                </div>
                <div className="text-right">
                  <p className="text-[7px] font-bold uppercase tracking-[0.2em] text-white/20 mb-1">OUTCOME:</p>
                  <p className="text-[10px] font-black uppercase text-[#C1FF00]">Awaiting deployment</p>
                </div>
              </div>
            </div>

            <div className="bg-[#111] border border-white/5 rounded-2xl p-6">
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-xs font-black uppercase tracking-wider text-white">K3 Township Inter-Squad Match</h4>
                <span className="px-3 py-1 bg-white/5 border border-white/5 rounded-full text-[8px] text-white/40">March 24, 2026</span>
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[7px] font-bold uppercase tracking-[0.2em] text-white/20 mb-1">ROLE:</p>
                  <p className="text-[10px] font-black uppercase text-white/80">Core Striker</p>
                </div>
                <div className="text-right">
                  <p className="text-[7px] font-bold uppercase tracking-[0.2em] text-white/20 mb-1">OUTCOME:</p>
                  <p className="text-[10px] font-black uppercase text-[#C1FF00]">Won (MVP Award)</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
