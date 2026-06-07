import { motion } from 'framer-motion';
import { useRef } from 'react';
import { Activity, Users, Zap, Radio, BarChart2, Fingerprint } from 'lucide-react';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

function FeatureCardWrapper({ children, className = "", colSpan = "" }: { children: React.ReactNode, className?: string, colSpan?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    ref.current.style.setProperty("--mouse-x", `${x}px`);
    ref.current.style.setProperty("--mouse-y", `${y}px`);
  };
  
  return (
    <motion.div 
      variants={item} 
      className={`group ${colSpan}`}
    >
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        className={`bg-[#050505] border border-white/5 group-hover:border-primary-500/50 shadow-[0_0_0_rgba(193,255,0,0)] group-hover:shadow-[0_0_20px_rgba(193,255,0,0.3)] transition-all duration-500 rounded-none relative overflow-hidden flex flex-col w-full h-full ${className}`}
      >
        {/* Mouse tracking radial gradient */}
        <div 
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
          style={{
            background: "radial-gradient(circle 250px at var(--mouse-x, 0) var(--mouse-y, 0), rgba(193, 255, 0, 0.15), transparent 80%)"
          }}
        />
        
        {/* Corner Brackets on the outer edge */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white/20 group-hover:border-primary-500 transition-colors duration-500 z-20 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white/20 group-hover:border-primary-500 transition-colors duration-500 z-20 pointer-events-none" />
        
        {/* Inner Content */}
        <div className="relative z-10 flex flex-col h-full w-full">
          {children}
        </div>
      </div>
    </motion.div>
  );
}

export function Features() {
  return (
    <section id="features" className="pb-24 md:pb-32 relative">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {/* Card 1: AI-Driven Biometrics (Double width on lg) */}
          <FeatureCardWrapper colSpan="lg:col-span-2" className="p-8 md:p-12 justify-between min-h-[550px]">
            <div className="flex justify-between items-start mb-20">
              <div className="relative">
                <div className="absolute inset-0 bg-primary-500/20 blur-2xl rounded-full animate-pulse" />
                <div className="relative p-4 rounded-2xl bg-primary-500/10 border border-primary-500/30 group-hover:border-primary-500/50 transition-colors duration-500">
                  <Activity size={28} className="text-primary-500" />
                </div>
              </div>
              <div className="text-right font-mono">
                <div className="text-[10px] text-white/40 tracking-widest mb-1 uppercase">Metric_Sync</div>
                <div className="text-sm text-primary-500 font-bold">0.02ms_LATENCY</div>
              </div>
            </div>
            
            <div className="mt-auto">
              <h3 className="text-4xl md:text-6xl xl:text-7xl font-black italic uppercase text-white mb-8 leading-none break-words text-balance">
                AI-DRIVEN <br /> <span className="text-primary-500">BIOMETRICS</span>
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
                <p className="text-white/50 text-xl font-medium leading-relaxed">
                  Proprietary neural networks analyze 40+ metabolic markers in real-time, adjusting your training load instantly.
                </p>
                
                <div className="flex flex-col gap-4 p-6 rounded-xl bg-white/[0.05] border border-white/10 w-full group-hover:border-primary-500/30 transition-colors duration-500">
                  <div className="flex justify-between text-[10px] font-black text-white/40 uppercase tracking-widest">
                    <span>Neural_Load</span>
                    <span className="text-primary-500">98%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: '98%' }}
                      transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                      className="h-full bg-primary-500 rounded-full shadow-[0_0_10px_rgba(193,255,0,0.5)]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </FeatureCardWrapper>

          {/* Card 2: Elite Coaching (Single width) */}
          <FeatureCardWrapper className="p-8 md:p-12 justify-between min-h-[550px]">
            <div className="relative mb-20 w-max z-10">
              <div className="absolute inset-0 bg-primary-500/20 blur-2xl rounded-full animate-pulse" />
              <div className="relative p-4 rounded-2xl bg-primary-500/10 border border-primary-500/30 group-hover:border-primary-500/50 transition-colors duration-500">
                <Users size={28} className="text-primary-500" />
              </div>
            </div>
            
            <div className="mt-auto relative z-10">
              <h3 className="text-3xl md:text-4xl xl:text-5xl font-black italic uppercase text-white mb-8 leading-none break-words text-balance">
                ELITE <br /> COACHING
              </h3>
              <p className="text-white/50 text-xl font-medium leading-relaxed mb-12">
                Direct encrypted channel to world-class performance specialists.
              </p>
              
              <div className="flex items-center gap-4">
                <div className="flex -space-x-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-12 h-12 rounded-full border-2 border-dark-950 bg-white/10 relative" style={{ zIndex: 10 - i }} />
                  ))}
                </div>
                <div className="text-[10px] font-mono font-bold text-white/40 tracking-widest uppercase">ACTIVE_STAFF</div>
              </div>
            </div>
          </FeatureCardWrapper>

          {/* Card 3: Instant Sync (Single width) */}
          <FeatureCardWrapper className="p-8 md:p-10 flex flex-col min-h-[400px]">
            <div className="flex justify-between items-start mb-auto">
              <div className="relative">
                <div className="absolute inset-0 bg-primary-500/20 blur-2xl rounded-full animate-pulse" />
                <div className="relative p-4 rounded-2xl bg-primary-500/10 border border-primary-500/30 group-hover:border-primary-500/50 transition-colors duration-500 flex items-center justify-center">
                  <Zap className="text-primary-500" size={28} strokeWidth={2} />
                </div>
              </div>
              <Radio className="text-primary-500 mt-2" size={20} strokeWidth={2} />
            </div>
            
            <div className="mt-24">
              <h3 className="text-4xl md:text-5xl font-black italic uppercase text-white mb-6 leading-[0.9] tracking-tighter">
                INSTANT <br /> SYNC
              </h3>
              <p className="text-[#a1a1aa] font-sans text-base leading-relaxed max-w-[280px]">
                Zero-latency integration with Apple Health, Garmin, and Whoop ecosystems.
              </p>
            </div>
          </FeatureCardWrapper>

          {/* Card 4: Visual Intelligence (Double width on lg) */}
          <FeatureCardWrapper colSpan="lg:col-span-2" className="p-8 md:p-10 flex flex-col justify-between min-h-[400px]">
            <div className="flex justify-between items-start w-full relative z-10">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary-500/20 blur-2xl rounded-full animate-pulse" />
                  <div className="relative p-4 rounded-2xl bg-primary-500/10 border border-primary-500/30 group-hover:border-primary-500/50 transition-colors duration-500 flex items-center justify-center">
                    <BarChart2 className="text-primary-500" size={28} strokeWidth={2} />
                  </div>
                </div>
                <span className="text-[10px] md:text-xs text-gray-500 font-black tracking-[0.2em] uppercase">
                  DATA_VISUALIZATION_V4
                </span>
              </div>
              
              <div className="absolute right-0 top-0 opacity-100 pointer-events-none translate-x-4 -translate-y-4 md:translate-x-0 md:translate-y-0">
                <Fingerprint size={180} strokeWidth={2} className="text-[#324200] group-hover:text-primary-500/40 transition-colors duration-500" />
              </div>
            </div>
            
            <div className="mt-32 relative z-10">
              <h3 className="text-4xl md:text-5xl xl:text-6xl font-black italic uppercase text-white mb-6 leading-[0.9] tracking-tighter">
                VISUAL INTELLIGENCE
              </h3>
              <p className="text-[#a1a1aa] font-sans text-lg leading-relaxed max-w-xl">
                Interactive dashboards that transform raw biometric data into a tactical roadmap for your next session.
              </p>
            </div>
          </FeatureCardWrapper>

        </motion.div>

        {/* Protocol Transition Header */}
        <div className="mt-32 md:mt-48 text-center flex flex-col items-center justify-center">
          {/* Badge */}
          <div className="flex items-center justify-center gap-6 mb-8">
            <div className="h-[1px] w-12 md:w-20 bg-[#3b4d00]" />
            <span className="text-primary-500 font-mono text-[10px] md:text-xs tracking-[0.4em] uppercase font-black">
              OPERATIONAL_WORKFLOW
            </span>
            <div className="h-[1px] w-12 md:w-20 bg-[#3b4d00]" />
          </div>

          {/* Title */}
          <div className="flex justify-center items-center gap-2 md:gap-4 mb-8">
            <h2 className="text-6xl md:text-8xl xl:text-[100px] font-black italic uppercase text-white leading-none tracking-tighter">
              THE
            </h2>
            <h2 className="text-6xl md:text-8xl xl:text-[100px] font-black italic uppercase text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.5)] md:[-webkit-text-stroke:2px_rgba(255,255,255,0.3)] leading-none tracking-tighter">
              PROTOCOL
            </h2>
          </div>

          {/* Description */}
          <p className="text-gray-400 font-sans text-base md:text-lg max-w-2xl mx-auto">
            A linear sequence of high-performance integration designed to<br className="hidden md:block" /> optimize your physical evolution.
          </p>
        </div>

      </div>
    </section>
  );
}
