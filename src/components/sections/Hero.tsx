import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Play, Activity, Target, Zap } from 'lucide-react';

export function Hero() {
  const { scrollY } = useScroll();
  const backgroundScale = useTransform(scrollY, [0, 1000], [1, 1.2]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-44 pb-16 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        {/* Gym Background Image */}
        <motion.div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-35 mix-blend-luminosity grayscale"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')",
            scale: backgroundScale
          }}
        />

        {/* Dark Gradients for blending */}
        <div className="absolute top-0 inset-x-0 h-48 bg-gradient-to-b from-dark-950 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-950/70 via-transparent to-dark-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-950/60 via-transparent to-dark-950/60" />


      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col items-center">

        {/* Main Headline */}
        <div className="hero-title mb-10 select-none text-center flex flex-col items-center justify-center">
          {/* BEYOND container */}
          <div className="overflow-hidden mb-2 px-4 -mx-4">
            <h1 className="text-[16vw] md:text-[13vw] leading-[0.9] font-black tracking-[-0.05em] font-sans italic uppercase text-white drop-shadow-[0_15px_40px_rgba(0,0,0,0.6)] pr-[0.05em] bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/70">
              <span className="inline-block">
                BEYOND
              </span>
            </h1>
          </div>

          {/* LIMITS container */}
          <div className="overflow-hidden px-4 -mx-4">
            <h1 className="text-[16vw] md:text-[13vw] leading-[0.9] font-black tracking-[-0.05em] font-sans italic uppercase text-transparent liquid-glow-text pr-[0.05em]">
              <span className="inline-block">
                LIMITS
              </span>
            </h1>
          </div>
        </div>

        {/* Subheadline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.65 }}
          className="hero-tagline text-center mb-12 max-w-3xl"
        >
          <p className="text-xl md:text-2xl text-gray-400 font-sans leading-relaxed font-light">
            Engineered for the <strong className="text-white font-semibold">1%</strong>. A high-performance ecosystem where <br className="hidden md:block" />
            <span className="text-primary-500 font-semibold italic">biometrics</span> meet <strong className="text-white font-semibold">absolute discipline</strong>.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1], delay: 0.85 }}
          className="hero-cta flex flex-col sm:flex-row gap-6 items-center justify-center"
        >
          {/* Primary Button */}
          <button className="bg-primary-500 hover:bg-primary-400 text-dark-950 font-bold uppercase tracking-[0.15em] text-sm px-10 py-5 rounded transition-all transform hover:-translate-y-1 flex items-center gap-3 min-w-[280px] justify-center h-20 shadow-[0_0_20px_rgba(193,255,0,0.15)] hover:shadow-[0_0_30px_rgba(193,255,0,0.3)]">
            INITIALIZE PROTOCOL
            <ArrowUpRight size={20} className="stroke-[2.5]" />
          </button>

          {/* Secondary Button */}
          <button className="bg-dark-900/60 backdrop-blur-md border border-white/10 hover:border-primary-500/50 hover:bg-dark-800 text-white font-bold tracking-[0.15em] text-xs px-8 py-5 rounded transition-all flex items-center gap-4 min-w-[280px] justify-center h-20 group">
            <div className="w-10 h-10 rounded-full border border-white/30 group-hover:border-primary-500 flex items-center justify-center transition-colors">
              <Play size={16} className="fill-white group-hover:fill-primary-500 group-hover:text-primary-500 transition-colors ml-1" />
            </div>
            <div className="flex flex-col items-start text-left">
              <span className="text-[10px] text-gray-400 uppercase tracking-widest font-mono">THE FILM</span>
              <span className="uppercase text-sm">KIII_ORIGINS.MP4</span>
            </div>
          </button>
        </motion.div>

        {/* Floating Icons */}
        {/* Top Right: Zap */}
        <motion.div
          animate={{ y: [-5, 5, -5] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="hidden lg:flex absolute top-[10%] right-[10%] w-16 h-16 rounded-2xl bg-primary-500/10 backdrop-blur-md border border-primary-500/40 items-center justify-center shadow-[0_0_20px_rgba(193,255,0,0.15)]"
        >
          <Zap size={24} strokeWidth={1.5} className="text-primary-500" />
        </motion.div>

        {/* Middle Left: Activity */}
        <motion.div
          animate={{ y: [-8, 8, -8] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="hidden lg:flex absolute top-[30%] left-[8%] w-16 h-16 rounded-2xl bg-primary-500/10 backdrop-blur-md border border-primary-500/40 items-center justify-center shadow-[0_0_20px_rgba(193,255,0,0.15)]"
        >
          <Activity size={24} strokeWidth={1.5} className="text-primary-500" />
        </motion.div>

        {/* Bottom Right: Target */}
        <motion.div
          animate={{ y: [5, -5, 5] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="hidden lg:flex absolute bottom-[40%] right-[12%] w-16 h-16 rounded-2xl bg-primary-500/10 backdrop-blur-md border border-primary-500/40 items-center justify-center shadow-[0_0_20px_rgba(193,255,0,0.15)]"
        >
          <Target size={24} strokeWidth={1.5} className="text-primary-500" />
        </motion.div>

      </div>
    </section>
  );
}
