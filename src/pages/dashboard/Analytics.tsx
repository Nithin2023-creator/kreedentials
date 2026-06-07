import { RefreshCw, Trophy, MessageSquare } from 'lucide-react';

export function Analytics() {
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
            PERFORMANCE <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}>CONTROL</span>
          </h1>
        </div>
        <button className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all">
          <RefreshCw size={20} />
        </button>
      </div>

      {/* Top Card: Stats Compilation */}
      <div className="bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-8 md:p-12 mb-12">
        <div className="flex items-center gap-4 mb-10">
          <div className="text-primary-500">
            <Trophy size={20} strokeWidth={2.5} />
          </div>
          <h2 className="text-xl font-black italic uppercase tracking-tight text-white">STATS COMPILATION</h2>
        </div>

        {/* 4 Column Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-[#111] border border-white/5 rounded-2xl p-8 text-center flex flex-col items-center justify-center">
            <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/30 mb-4">CURRENT AVG SCORE</p>
            <p className="text-3xl font-black italic uppercase tracking-tight text-primary-500 shadow-primary-500/20 drop-shadow-[0_0_15px_rgba(193,255,0,0.3)]">PENDING</p>
          </div>
          <div className="bg-[#111] border border-white/5 rounded-2xl p-8 text-center flex flex-col items-center justify-center">
            <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/30 mb-4">BASELINE AVG SCORE</p>
            <p className="text-3xl font-black italic uppercase tracking-tight text-white/20">PENDING</p>
          </div>
          <div className="bg-[#111] border border-white/5 rounded-2xl p-8 text-center flex flex-col items-center justify-center">
            <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/30 mb-4">GROWTH SLOPE</p>
            <p className="text-3xl font-black italic uppercase tracking-tight text-[#C1FF00] shadow-primary-500/20 drop-shadow-[0_0_15px_rgba(193,255,0,0.3)]">CALIBRATING</p>
          </div>
          <div className="bg-[#111] border border-white/5 rounded-2xl p-8 text-center flex flex-col items-center justify-center">
            <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/30 mb-4">TOTAL LOGS</p>
            <p className="text-3xl font-black italic uppercase tracking-tight text-white">0 Syncs</p>
          </div>
        </div>

        {/* Status Bar */}
        <div className="w-full border border-dashed border-white/10 rounded-xl p-8 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
            AWAITING ASSESSMENT SYNCHRONIZATION FROM ASSIGNED COACH.
          </p>
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Graph Placeholder */}
        <div className="bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-8 min-h-[400px] flex items-center justify-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20">
            NO ASSESSMENT GRAPH DATA AVAILABLE YET
          </p>
        </div>

        {/* Instructor Evaluation Feedback */}
        <div className="bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-8 md:p-12">
          <div className="flex items-center gap-4 mb-10">
            <div className="text-primary-500">
              <MessageSquare size={20} strokeWidth={2.5} />
            </div>
            <h2 className="text-xl font-black italic uppercase tracking-tight text-white">INSTRUCTOR EVALUATION FEEDBACK</h2>
          </div>

          <div className="bg-[#111] border border-white/5 rounded-2xl p-8 md:p-10 mb-8">
            <p className="text-sm md:text-base text-white/40 italic text-center leading-relaxed">
              "Awaiting final performance feedback from your assigned coach specialist."
            </p>
          </div>

          <div>
            <p className="text-[7px] font-bold uppercase tracking-[0.2em] text-white/30 mb-2">OFFICIAL EVALUATION RECORD</p>
            <p className="text-[10px] text-white/40 leading-relaxed">
              Evaluation reports compile core and skill attributes to calculate customized physical progression metrics and tactical adjustments.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
