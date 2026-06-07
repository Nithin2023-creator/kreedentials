import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, Target, Activity, Zap } from 'lucide-react';

function Counter({ end, duration = 2 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const animateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / (duration * 1000), 1);
      
      // Easing function for smooth deceleration
      const easeOutQuart = 1 - Math.pow(1 - percentage, 4);
      
      setCount(Math.floor(end * easeOutQuart));

      if (percentage < 1) {
        requestAnimationFrame(animateCount);
      }
    };

    requestAnimationFrame(animateCount);
  }, [end, duration, isInView]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
}

export function Metrics() {
  const metrics = [
    { node: 'SYS_NODE_1', value: 1200, suffix: '+', label: 'ACTIVE_OPERATIVES', icon: Users },
    { node: 'SYS_NODE_2', value: 50, suffix: '+', label: 'ELITE_COMMANDERS', icon: Target },
    { node: 'SYS_NODE_3', value: 15000, suffix: '+', label: 'SESSIONS_LOGGED', icon: Activity },
    { node: 'SYS_NODE_4', value: 98, suffix: '%', label: 'SUCCESS_PROBABILITY', icon: Zap },
  ];

  const positionClasses = [
    "xl:absolute xl:top-[10%] 2xl:top-[15%] xl:left-[2%] 2xl:left-[5%]",
    "xl:absolute xl:top-[20%] 2xl:top-[25%] xl:right-[2%] 2xl:right-[5%]",
    "xl:absolute xl:bottom-[15%] 2xl:bottom-[20%] xl:left-[5%] 2xl:left-[10%]",
    "xl:absolute xl:bottom-[10%] 2xl:bottom-[15%] xl:right-[5%] 2xl:right-[10%]"
  ];

  return (
    <section className="pt-12 pb-0 relative overflow-hidden bg-dark-950 border-y border-white/5">
      
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(#C1FF00 1px, transparent 1px), linear-gradient(90deg, #C1FF00 1px, transparent 1px)",
          backgroundSize: "80px 80px"
        }}
      />

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 xl:px-8 relative z-10 xl:min-h-[850px] flex flex-col justify-center">
        
        {/* Center Typography - Normal flow on mobile, Absolute centered on Desktop */}
        <div className="xl:absolute xl:inset-0 flex flex-col items-center justify-center pointer-events-none z-0 pb-16 xl:pb-0">
          
          {/* Badge */}
          <div className="border border-primary-500/30 rounded-full px-4 py-1.5 flex items-center gap-3 mb-10 bg-[#0a0a0a]/50 backdrop-blur-sm pointer-events-auto">
            <div className="w-2 h-2 rounded-full bg-primary-500 shadow-[0_0_8px_rgba(193,255,0,0.8)] animate-pulse" />
            <span className="text-[10px] md:text-xs font-mono font-black text-primary-500 uppercase tracking-[0.2em]">
              LIVE_DATA_STREAM
            </span>
          </div>

          {/* Typography Stack */}
          <div className="relative text-center flex flex-col items-center justify-center mb-8 w-full">
            <h2 className="text-4xl sm:text-5xl md:text-7xl xl:text-8xl 2xl:text-[110px] font-black italic uppercase text-white leading-none tracking-tighter z-10 relative">
              QUANTIFIABLE
            </h2>
            <h2 className="text-4xl sm:text-5xl md:text-7xl xl:text-8xl 2xl:text-[110px] font-black italic uppercase text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.4)] md:[-webkit-text-stroke:2px_rgba(255,255,255,0.15)] leading-none tracking-tighter mt-2 md:mt-4 z-0 relative">
              DOMINANCE
            </h2>
          </div>

          <p className="text-gray-400 font-sans text-sm md:text-lg max-w-2xl mx-auto text-center leading-relaxed px-4">
            Our neural network processes millions of data points to<br className="hidden md:block" /> ensure every session pushes you closer to your absolute peak.
          </p>
        </div>

        {/* Cards Wrapper - Normal flow grid on mobile, Absolute scatter on Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 xl:block w-full">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.node}
                className={`${positionClasses[index]} w-full lg:w-auto z-10 pointer-events-auto`}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <motion.div
                  animate={{ y: [0, index % 2 === 0 ? -12 : -20, 0] }}
                  transition={{ duration: 4 + index, repeat: Infinity, ease: "easeInOut" }}
                  className="bg-[#050505]/60 backdrop-blur-md border border-white/5 p-5 md:p-6 hover:border-primary-500/30 transition-colors group relative overflow-hidden min-w-full sm:min-w-[240px] shadow-2xl"
                >
                  {/* Top Header */}
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-8 h-8 rounded-md bg-[#0c1000] border border-[#3b4d00] flex items-center justify-center group-hover:border-primary-500/50 transition-colors">
                      <Icon className="text-primary-500" size={16} strokeWidth={2} />
                    </div>
                    <div className="text-[9px] font-mono font-bold text-white/30 uppercase tracking-[0.2em] mt-1">
                      {metric.node}
                    </div>
                  </div>

                  {/* Big Number */}
                  <div className="text-4xl md:text-5xl font-black italic text-white mb-3 tracking-tighter">
                    <Counter end={metric.value} />
                    <span className="text-primary-500 ml-1">{metric.suffix}</span>
                  </div>

                  {/* Accent Line */}
                  <div className="h-[1px] w-full bg-white/5 my-3 group-hover:bg-primary-500/20 transition-colors" />

                  {/* Label */}
                  <div className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-[0.2em] text-right">
                    {metric.label}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
