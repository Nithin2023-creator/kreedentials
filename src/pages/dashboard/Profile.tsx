import { RefreshCw, User, Camera } from 'lucide-react';

export function Profile() {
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
            PROFILE <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}>CONTROL</span>
          </h1>
        </div>
        <button className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all">
          <RefreshCw size={20} />
        </button>
      </div>

      {/* Main Container */}
      <div className="bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-8 md:p-12 mb-12">
        <div className="flex items-center gap-4 mb-12">
          <div className="text-primary-500">
            <User size={20} strokeWidth={2.5} />
          </div>
          <h2 className="text-xl font-black italic uppercase tracking-tight text-white">PHYSICAL & BIOMETRIC CALIBRATION</h2>
        </div>

        <form className="space-y-12">
          
          {/* Avatar URL Section */}
          <section>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-500 mb-4">PLAYER AVATAR URL</h3>
            <div className="bg-[#111] border border-white/5 rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="w-20 h-20 rounded-xl bg-white/5 border border-dashed border-white/10 flex items-center justify-center shrink-0">
                <Camera size={24} className="text-white/20" />
              </div>
              <div className="flex-1 w-full space-y-2">
                <label className="text-[8px] font-bold uppercase tracking-widest text-white/30 ml-1">AVATAR IMAGE LINK</label>
                <input 
                  type="text" 
                  placeholder="https://images.unsplash.com/... or raw image URL"
                  className="w-full bg-[#0A0A0A] border border-white/5 rounded-xl px-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors placeholder:text-white/20"
                />
              </div>
            </div>
          </section>

          {/* Personal Details Section */}
          <section>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-500 mb-4">PERSONAL DETAILS</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="block text-[8px] font-bold uppercase tracking-widest text-white/30 ml-1">FULL NAME</label>
                <input 
                  type="text" 
                  defaultValue="Nithin"
                  className="w-full bg-[#111] border border-white/5 rounded-xl px-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors placeholder:text-white/20"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[8px] font-bold uppercase tracking-widest text-white/30 ml-1">DATE OF BIRTH</label>
                <input 
                  type="text" 
                  defaultValue="dd/mm/yyyy"
                  className="w-full bg-[#111] border border-white/5 rounded-xl px-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors placeholder:text-white/20"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[8px] font-bold uppercase tracking-widest text-white/30 ml-1">GENDER</label>
                <select className="w-full bg-[#111] border border-white/5 rounded-xl px-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors appearance-none cursor-pointer">
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </section>

          {/* Metrics & Parameters Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Physical Metrics */}
            <section>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-500 mb-4">PHYSICAL METRICS</h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-[8px] font-bold uppercase tracking-widest text-white/30 ml-1">HEIGHT (CM)</label>
                  <input 
                    type="number" 
                    className="w-full bg-[#111] border border-white/5 rounded-xl px-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-[8px] font-bold uppercase tracking-widest text-white/30 ml-1">WEIGHT (KG)</label>
                  <input 
                    type="number" 
                    className="w-full bg-[#111] border border-white/5 rounded-xl px-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-[8px] font-bold uppercase tracking-widest text-white/30 ml-1">CHEST SIZE</label>
                  <input 
                    type="text" 
                    className="w-full bg-[#111] border border-white/5 rounded-xl px-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-[8px] font-bold uppercase tracking-widest text-white/30 ml-1">WAIST SIZE</label>
                  <input 
                    type="text" 
                    className="w-full bg-[#111] border border-white/5 rounded-xl px-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors"
                  />
                </div>
              </div>
            </section>

            {/* Sport Parameters */}
            <section>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-500 mb-4">SPORT PARAMETERS</h3>
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <label className="block text-[8px] font-bold uppercase tracking-widest text-white/30 ml-1">ASSIGNED SPORT</label>
                  <input 
                    type="text" 
                    defaultValue="Football"
                    className="w-full bg-[#111] border border-white/5 rounded-xl px-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-[8px] font-bold uppercase tracking-widest text-white/30 ml-1">PLAYING POSITION</label>
                  <input 
                    type="text" 
                    defaultValue="Forward"
                    className="w-full bg-[#111] border border-white/5 rounded-xl px-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-[8px] font-bold uppercase tracking-widest text-white/30 ml-1">MEDICAL NOTES (INJURIES/ALLERGIES)</label>
                <input 
                  type="text" 
                  className="w-full bg-[#111] border border-white/5 rounded-xl px-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors"
                />
              </div>
            </section>
          </div>

          {/* Assignments (Read-Only) */}
          <section>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-500 mb-4">ACTIVE ACADEMY & SQUAD BATCH ASSIGNMENTS (READ-ONLY)</h3>
            <div className="bg-primary-500/5 border border-primary-500/20 rounded-2xl p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <p className="text-[7px] font-bold uppercase tracking-[0.2em] text-white/30 mb-2">ACADEMY LOCATION</p>
                <h4 className="text-xl font-bold text-white mb-1">Awaiting Assignment</h4>
                <p className="text-[10px] text-white/40">No center coordinates established</p>
              </div>
              <div>
                <p className="text-[7px] font-bold uppercase tracking-[0.2em] text-white/30 mb-2">ASSIGNED BATCH SQUAD</p>
                <h4 className="text-xl font-bold text-primary-500 mb-1">Awaiting Batch Sync</h4>
                <p className="text-[10px] text-white/40">No timings calculated yet</p>
              </div>
            </div>
          </section>

          {/* Parent Info */}
          <section>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-500 mb-4">PARENT / GUARDIAN INFORMATION</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-[8px] font-bold uppercase tracking-widest text-white/30 ml-1">PARENT NAME</label>
                <input 
                  type="text" 
                  className="w-full bg-[#111] border border-white/5 rounded-xl px-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[8px] font-bold uppercase tracking-widest text-white/30 ml-1">PARENT PHONE CHANNEL</label>
                <input 
                  type="tel" 
                  className="w-full bg-[#111] border border-white/5 rounded-xl px-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors"
                />
              </div>
            </div>
          </section>

          {/* Action Button */}
          <div className="pt-8 border-t border-white/5">
            <button 
              type="button"
              className="w-full bg-[#C1FF00] hover:bg-white text-black font-black uppercase tracking-widest py-5 rounded-xl transition-all shadow-[0_0_20px_rgba(193,255,0,0.2)] hover:shadow-[0_0_30px_rgba(193,255,0,0.4)]"
            >
              CALIBRATE PROFILE BIOMETRICS
            </button>
          </div>

        </form>
      </div>

    </div>
  );
}
