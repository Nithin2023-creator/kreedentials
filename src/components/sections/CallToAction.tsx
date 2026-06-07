import { motion } from 'framer-motion';
import { Target, Zap, Activity, ArrowRightCircle } from 'lucide-react';

export function CallToAction() {
  return (
    <section className="py-16 md:py-24 lg:py-32 px-4 sm:px-6 lg:px-12 relative overflow-hidden bg-[#050505] flex justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-[1200px] 2xl:max-w-[1400px] mx-auto rounded-[2rem] md:rounded-[4rem] overflow-hidden py-16 md:py-32 lg:py-40 px-6 sm:px-10 lg:px-16 text-center bg-[#0A0A0A] border border-white/5 shadow-2xl"
      >
        {/* Background Stack */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
            className="absolute inset-0 w-full h-full object-cover opacity-[0.15] grayscale contrast-150 scale-110" 
            alt="CTA Background" 
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] md:w-[80%] md:h-[80%] bg-primary-500/10 blur-[120px] rounded-full pointer-events-none" />
          <div 
            className="absolute inset-0 opacity-[0.03] pointer-events-none" 
            style={{
              backgroundImage: "linear-gradient(#C1FF00 1px, transparent 1px), linear-gradient(90deg, #C1FF00 1px, transparent 1px)",
              backgroundSize: "40px 40px"
            }} 
          />
          <motion.div 
            animate={{ top: ["-10%", "110%"] }} 
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }} 
            className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary-500/20 to-transparent z-10" 
          />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 md:gap-3 px-4 md:px-6 py-2 rounded-full bg-primary-500 text-black mb-8 md:mb-12 shadow-[0_0_20px_rgba(193,255,0,0.3)]"
          >
            <Zap size={14} fill="currentColor" className="animate-pulse w-3 h-3 md:w-4 md:h-4" />
            <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.25em]">System Status: Limited Slots</span>
          </motion.div>

          <div className="overflow-hidden mb-8 md:mb-10">
            <motion.h2 
              initial={{ y: 100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-4xl sm:text-6xl md:text-[8rem] lg:text-[10rem] font-black text-white tracking-tighter leading-[0.8] italic uppercase"
            >
              ASCEND TO <br />
              <span className="text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.4)] md:[-webkit-text-stroke:2px_rgba(255,255,255,0.2)] opacity-80">
                EXCELLENCE.
              </span>
            </motion.h2>
          </div>

          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-white/50 text-base sm:text-lg md:text-2xl mb-12 md:mb-16 font-medium max-w-2xl mx-auto leading-relaxed"
          >
            Join an elite collective of high-performers. No gimmicks, just raw data and relentless progress.
          </motion.p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
            <motion.button 
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(193,255,0,0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto group relative px-8 py-5 md:px-14 md:py-7 bg-primary-500 text-black rounded-sm font-black uppercase tracking-widest text-[10px] md:text-xs flex items-center justify-center gap-3 overflow-hidden transition-all"
            >
              <span className="relative z-10 flex items-center gap-2 md:gap-3">
                Initialize Application <ArrowRightCircle size={20} className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </motion.button>

            <motion.button 
              whileHover={{ backgroundColor: "rgba(255,255,255,0.05)" }}
              className="w-full sm:w-auto px-8 py-5 md:px-14 md:py-7 border border-white/10 text-white rounded-sm font-black uppercase tracking-widest text-[10px] md:text-xs flex items-center justify-center gap-2 md:gap-3 transition-all"
            >
              View Protocols <Activity size={18} className="w-4 h-4 md:w-5 md:h-5 text-primary-500" />
            </motion.button>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-12 md:mt-20 flex flex-col sm:flex-row flex-wrap justify-center gap-4 sm:gap-8 md:gap-16 opacity-100 sm:opacity-30 grayscale-0 sm:grayscale sm:hover:grayscale-0 transition-all duration-500"
          >
            <div className="flex items-center justify-center gap-2 text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-white">
              <Target size={16} className="text-primary-500 w-3 h-3 md:w-4 md:h-4" /> Secure Protocol
            </div>
            <div className="flex items-center justify-center gap-2 text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-white">
              <Activity size={16} className="text-primary-500 w-3 h-3 md:w-4 md:h-4" /> Data Driven
            </div>
            <div className="flex items-center justify-center gap-2 text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-white">
              <Zap size={16} className="text-primary-500 w-3 h-3 md:w-4 md:h-4" /> Peak Performance
            </div>
          </motion.div>
        </div>

        {/* Frame Corners */}
        <div className="absolute top-4 left-4 md:top-12 md:left-12 w-6 h-6 md:w-8 md:h-8 border-t-2 border-l-2 border-primary-500/30" />
        <div className="absolute top-4 right-4 md:top-12 md:right-12 w-6 h-6 md:w-8 md:h-8 border-t-2 border-r-2 border-primary-500/30" />
        <div className="absolute bottom-4 left-4 md:bottom-12 md:left-12 w-6 h-6 md:w-8 md:h-8 border-b-2 border-l-2 border-primary-500/30" />
        <div className="absolute bottom-4 right-4 md:bottom-12 md:right-12 w-6 h-6 md:w-8 md:h-8 border-b-2 border-r-2 border-primary-500/30" />
      </motion.div>
    </section>
  );
}
