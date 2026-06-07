import { RefreshCw, Shirt } from 'lucide-react';

export function Gear() {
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
            APPAREL <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}>CONTROL</span>
          </h1>
        </div>
        <button className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all">
          <RefreshCw size={20} />
        </button>
      </div>

      {/* Main Container */}
      <div className="bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-8 md:p-12 min-h-[500px]">
        <div className="flex items-center gap-4 mb-12">
          <div className="text-primary-500">
            <Shirt size={20} strokeWidth={2.5} />
          </div>
          <h2 className="text-xl font-black italic uppercase tracking-tight text-white">KREEDENTIALS APPAREL MANAGEMENT</h2>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Column: Kit Registration */}
          <div className="space-y-8">
            <h3 className="text-sm font-black uppercase tracking-[0.1em] text-white">KIT REGISTRATION</h3>
            
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="block text-[8px] font-bold uppercase tracking-widest text-white/30 ml-1">JERSEY SIZE</label>
                <select className="w-full bg-[#111] border border-white/5 rounded-xl px-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors appearance-none cursor-pointer">
                  <option value="S">S</option>
                  <option value="M" selected>M</option>
                  <option value="L">L</option>
                  <option value="XL">XL</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-[8px] font-bold uppercase tracking-widest text-white/30 ml-1">SHORTS SIZE</label>
                <select className="w-full bg-[#111] border border-white/5 rounded-xl px-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors appearance-none cursor-pointer">
                  <option value="S">S</option>
                  <option value="M" selected>M</option>
                  <option value="L">L</option>
                  <option value="XL">XL</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-[8px] font-bold uppercase tracking-widest text-white/30 ml-1">SOCKS SPECIFICATION</label>
                <input 
                  type="text" 
                  value="FREE SIZE" 
                  disabled 
                  className="w-full bg-[#111] border border-white/5 rounded-xl px-4 py-4 text-white/40 text-sm cursor-not-allowed select-none"
                />
              </div>

              <div className="pt-4">
                <button 
                  type="button"
                  className="w-full bg-[#C1FF00] hover:bg-white text-black font-black uppercase tracking-widest py-5 rounded-xl transition-all shadow-[0_0_20px_rgba(193,255,0,0.2)]"
                >
                  REQUEST NEW APPAREL DISPATCH
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Dispatch Status */}
          <div className="flex flex-col justify-start border-t lg:border-t-0 lg:border-l border-white/5 pt-12 lg:pt-0 lg:pl-16">
            <h3 className="text-sm font-black uppercase tracking-[0.1em] text-white mb-16">DISPATCH STATUS</h3>
            
            <div className="flex-1 flex items-center justify-center pb-24">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20">
                NO DISPATCHES REGISTERED
              </p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
