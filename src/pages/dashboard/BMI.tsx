import { RefreshCw, Scale, Ruler, TrendingUp, Info } from 'lucide-react';

export function BMI() {
  const compositionMetrics = [
    { label: "BODY MASS INDEX", value: "--", unit: "kg/m²", status: "PENDING INPUT" },
    { label: "CLASSIFICATION", value: "--", unit: "", status: "AWAITING CALC" },
    { label: "IDEAL WEIGHT RANGE", value: "--", unit: "kg", status: "REQUIRES DATA" },
    { label: "BODY FAT EST.", value: "--", unit: "%", status: "COACH SYNC" },
  ];

  const categories = [
    { label: "UNDERWEIGHT", range: "< 18.5", color: "bg-blue-400", width: "w-1/4" },
    { label: "NORMAL", range: "18.5 – 24.9", color: "bg-primary-500", width: "w-1/4" },
    { label: "OVERWEIGHT", range: "25 – 29.9", color: "bg-yellow-500", width: "w-1/4" },
    { label: "OBESE", range: "≥ 30", color: "bg-red-500", width: "w-1/4" },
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
            BIOMETRICS <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}>CONTROL</span>
          </h1>
        </div>
        <button className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all">
          <RefreshCw size={20} />
        </button>
      </div>

      {/* Top Card: BMI Input Module */}
      <div className="bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-8 md:p-12 mb-12">
        <div className="inline-flex items-center gap-2 mb-4">
          <Scale size={16} className="text-primary-500" />
          <span className="text-[10px] font-bold font-mono text-primary-500">// BODY_COMPOSITION_ENGINE</span>
        </div>
        <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white flex gap-3 mb-4">
          BMI <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}>CALCULATOR</span>
        </h2>
        <p className="text-[11px] text-white/40 max-w-xl leading-relaxed mb-12">
          Enter your current physical metrics below to compute your Body Mass Index and receive a real-time health classification from the K3 biometric engine.
        </p>

        {/* Input Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="space-y-2">
            <label className="block text-[8px] font-bold uppercase tracking-widest text-white/30 ml-1">HEIGHT (CM)</label>
            <div className="relative">
              <Ruler size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
              <input
                type="number"
                placeholder="e.g. 175"
                className="w-full bg-[#111] border border-white/5 rounded-xl pl-12 pr-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors placeholder:text-white/20"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-[8px] font-bold uppercase tracking-widest text-white/30 ml-1">WEIGHT (KG)</label>
            <div className="relative">
              <Scale size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
              <input
                type="number"
                placeholder="e.g. 68"
                className="w-full bg-[#111] border border-white/5 rounded-xl pl-12 pr-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors placeholder:text-white/20"
              />
            </div>
          </div>

          <div className="flex items-end">
            <button className="w-full bg-[#C1FF00] hover:bg-white text-black font-black uppercase tracking-widest py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(193,255,0,0.2)] text-sm">
              COMPUTE INDEX
            </button>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {compositionMetrics.map((metric, idx) => (
          <div key={idx} className="bg-[#0A0A0A] border border-white/5 rounded-2xl p-6 relative overflow-hidden">
            <p className="text-[7px] font-bold uppercase tracking-[0.2em] text-white/20 mb-4">{metric.label}</p>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-3xl font-black text-white">{metric.value}</span>
              {metric.unit && <span className="text-xs text-white/20 font-bold uppercase">{metric.unit}</span>}
            </div>
            <p className="text-[8px] font-black uppercase tracking-widest text-primary-500/60">{metric.status}</p>
          </div>
        ))}
      </div>

      {/* Classification Gauge */}
      <div className="bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-8 md:p-12">
        <div className="flex items-center gap-4 mb-10">
          <div className="text-primary-500">
            <TrendingUp size={20} strokeWidth={2.5} />
          </div>
          <h2 className="text-xl font-black italic uppercase tracking-tight text-white">HEALTH CLASSIFICATION GAUGE</h2>
        </div>

        {/* Gauge Bar */}
        <div className="flex rounded-xl overflow-hidden h-4 mb-8">
          {categories.map((cat, idx) => (
            <div key={idx} className={`${cat.color} ${cat.width} opacity-30`}></div>
          ))}
        </div>

        {/* Category Labels */}
        <div className="grid grid-cols-4 gap-4 mb-12">
          {categories.map((cat, idx) => (
            <div key={idx} className="text-center">
              <h4 className="text-[9px] font-black uppercase tracking-wider text-white/60 mb-1">{cat.label}</h4>
              <p className="text-[8px] font-mono text-white/30">{cat.range}</p>
            </div>
          ))}
        </div>

        {/* Info Footer */}
        <div className="flex items-start gap-3 bg-[#111] border border-white/5 rounded-2xl p-5">
          <Info size={14} className="text-primary-500/50 mt-0.5 shrink-0" />
          <p className="text-[10px] text-white/30 leading-relaxed">
            BMI values are computed using the standard WHO formula. For athlete-specific readings, your assigned coach may override this classification based on sport-specific body composition analysis. Data synced from your Physical Profile will auto-populate these fields.
          </p>
        </div>
      </div>

    </div>
  );
}
