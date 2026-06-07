import { RefreshCw, Target, Award, Activity, Home, Trophy } from 'lucide-react';

export function Training() {
  const categories = [
    { icon: Target, label: "Goals (0/0)", type: "GOAL", sub: "OBJECTIVES" },
    { icon: Award, label: "Skills (0/0)", type: "SKILL", sub: "SKILL WORK" },
    { icon: Activity, label: "Fitness (0/0)", type: "FITNESS", sub: "CONDITIONING" },
    { icon: Home, label: "Homework (0/0)", type: "HOME", sub: "ASSIGNMENTS" },
  ];

  const filters = [
    { label: "ALL TASKS", active: true },
    { label: "WEEKLY GOALS" },
    { label: "SKILL DRILLS" },
    { label: "FITNESS DRILLS" },
    { label: "HOME ASSIGNMENTS" },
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
            TRAINING <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}>CONTROL</span>
          </h1>
        </div>
        <button className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all">
          <RefreshCw size={20} />
        </button>
      </div>

      {/* Top Card: Weekly Drill Index */}
      <div className="bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-8 md:p-10 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div>
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="text-[10px] font-bold font-mono text-primary-500">// WEEKLY_DRILL_INDEX</span>
          </div>
          <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white flex gap-3 mb-4">
            TRAINING <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}>DIRECTIVES</span>
          </h2>
          <p className="text-[11px] text-white/40 max-w-xl leading-relaxed">
            Complete assigned drills, goals, and home assignments deployed by your coach to level up your K3 performance tier.
          </p>
        </div>

        {/* Completion Circular Progress */}
        <div className="bg-[#111] border border-white/5 rounded-2xl p-6 flex items-center gap-6 shrink-0 min-w-[280px]">
          <div className="relative w-16 h-16 flex items-center justify-center">
            {/* SVG Progress Circle */}
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="32" cy="32" r="28" fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="4" />
              <circle cx="32" cy="32" r="28" fill="transparent" stroke="#C1FF00" strokeWidth="4" strokeDasharray={175} strokeDashoffset={175} strokeLinecap="round" />
            </svg>
            <span className="absolute text-sm font-black text-white">0%</span>
          </div>
          <div>
            <p className="text-[7px] font-bold uppercase tracking-[0.2em] text-white/30 mb-1">COMPLETION LOG</p>
            <h4 className="text-sm font-black uppercase text-white mb-0.5">0 / 0 DRILLS</h4>
            <p className="text-[9px] font-black uppercase tracking-widest text-primary-500">STATUS: CALIBRATING</p>
          </div>
        </div>
      </div>

      {/* Categories Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {categories.map((cat, idx) => (
          <div key={idx} className="bg-[#0A0A0A] border border-white/5 rounded-2xl p-6 relative overflow-hidden">
            <div className="flex justify-between items-start mb-6">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-white/30">
                <cat.icon size={18} />
              </div>
              <span className="text-[7px] font-black uppercase tracking-[0.2em] text-primary-500">{cat.type}</span>
            </div>
            <p className="text-[7px] font-bold uppercase tracking-[0.2em] text-white/20 mb-1">{cat.sub}</p>
            <h4 className="text-lg font-black uppercase text-white">{cat.label}</h4>
          </div>
        ))}
      </div>

      {/* Filter Row */}
      <div className="flex flex-wrap gap-3 mb-8">
        {filters.map((filter, idx) => (
          <button
            key={idx}
            type="button"
            className={`px-6 py-3.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
              filter.active 
                ? 'bg-primary-500 text-black shadow-[0_0_20px_rgba(193,255,0,0.15)]' 
                : 'bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 text-white/40 hover:text-white'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Bottom Section: Task Board Placeholder */}
      <div className="bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-12 min-h-[400px] flex items-center justify-center">
        <div className="text-center">
          <Trophy size={40} className="text-white/10 mx-auto mb-4" />
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20">
            Awaiting task deployment from supervisor channel
          </p>
        </div>
      </div>

    </div>
  );
}
