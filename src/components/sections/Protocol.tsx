import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { useRef } from 'react';
import { Fingerprint, Cpu, HeartPulse, BarChart } from 'lucide-react';

const phases = [
  {
    id: '01',
    title: 'Biometric Enrollment',
    desc: 'Initial scan of baseline metrics and structural imbalances.',
    icon: Fingerprint
  },
  {
    id: '02',
    title: 'Neural Coach Matching',
    desc: 'Algorithm pairs you with the optimal performance specialist.',
    icon: Cpu
  },
  {
    id: '03',
    title: 'Protocol Execution',
    desc: 'Commence targeted training routines with live physiological tracking.',
    icon: HeartPulse
  },
  {
    id: '04',
    title: 'Evolution Analysis',
    desc: 'Post-cycle review. Adjust variables. Repeat.',
    icon: BarChart
  }
];

function ProtocolCard({ phase, index }: { phase: any; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring for the rotation
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], ["7deg", "-7deg"]), { damping: 20, stiffness: 100 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], ["-7deg", "7deg"]), { damping: 20, stiffness: 100 });

  const isEven = index % 2 === 0;
  const Icon = phase.icon;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Values from -0.5 to 0.5
    mouseX.set((x / rect.width) - 0.5);
    mouseY.set((y / rect.height) - 0.5);
    
    ref.current.style.setProperty("--mouse-x", `${x}px`);
    ref.current.style.setProperty("--mouse-y", `${y}px`);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className={`relative flex items-center gap-8 md:gap-20 mb-32 last:mb-0 ${isEven ? 'flex-row' : 'flex-row-reverse'}`}>
      
      {/* 3D Card */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="flex-1 perspective-1000 hidden md:block"
      >
        <motion.div
          ref={ref}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d"
          }}
          className="group relative bg-[#0a0a0a] border border-white/5 p-8 md:p-12 overflow-hidden transition-all duration-500 hover:border-primary-500/30"
        >
          {/* Radial Gradient */}
          <div 
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"
            style={{
              background: "radial-gradient(circle 400px at var(--mouse-x, 0) var(--mouse-y, 0), rgba(193, 255, 0, 0.08), transparent 40%)"
            }}
          />

          {/* Inner Content translated in Z space */}
          <div style={{ transform: "translateZ(30px)" }} className="relative z-10">
            <div className="text-xs font-mono text-primary-500 font-black tracking-[0.4em] mb-4">PHASE_{phase.id}</div>
            <h3 className="text-3xl md:text-4xl font-black italic uppercase text-white mb-6 tracking-tighter">{phase.title}</h3>
            <p className="text-gray-400 font-sans text-lg max-w-md">{phase.desc}</p>
          </div>

          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white/10 group-hover:border-primary-500 transition-colors duration-500 z-20 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white/10 group-hover:border-primary-500 transition-colors duration-500 z-20 pointer-events-none" />
        </motion.div>
      </motion.div>

      {/* Mobile Card Layout (Without 3D perspective to avoid touch issues) */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="flex-1 md:hidden ml-16"
      >
        <div className="group relative bg-[#0a0a0a] border border-white/5 p-6 overflow-hidden transition-all duration-500 hover:border-primary-500/30">
          <div className="relative z-10">
            <div className="text-xs font-mono text-primary-500 font-black tracking-[0.4em] mb-3">PHASE_{phase.id}</div>
            <h3 className="text-2xl font-black italic uppercase text-white mb-4 tracking-tighter">{phase.title}</h3>
            <p className="text-gray-400 font-sans text-sm">{phase.desc}</p>
          </div>
        </div>
      </motion.div>

      {/* Central Node */}
      <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 z-10 flex flex-col items-center">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.6 }}
          className="group w-16 h-16 md:w-20 md:h-20 rounded-full bg-dark-950 border border-white/10 flex items-center justify-center relative hover:border-primary-500 transition-all duration-500 shadow-xl"
        >
          <div className="absolute inset-0 bg-primary-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
          <Icon className="text-gray-500 relative z-10 transition-colors duration-500 group-hover:text-primary-500" size={24} />
        </motion.div>
      </div>

      {/* Spacer for other side */}
      <div className="flex-1 hidden md:block" />
    </div>
  );
}

export function Protocol() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Use scroll tracking for the central line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  // Apply spring smoothing to the scroll value
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="protocol" className="relative pb-16 md:pb-24 pt-12 overflow-hidden bg-dark-950">
      
      {/* Background Grid Pattern */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(#C1FF00 1px, transparent 1px), linear-gradient(90deg, #C1FF00 1px, transparent 1px)",
          backgroundSize: "80px 80px"
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        
        <div ref={containerRef} className="relative mt-20 pb-20">
          
          {/* Central Animated Line */}
          <div className="absolute left-12 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/5 md:-translate-x-1/2">
            <motion.div 
              style={{ scaleY, transformOrigin: "top" }}
              className="w-full h-full bg-primary-500 shadow-[0_0_15px_rgba(193,255,0,0.8)]"
            />
          </div>

          <div className="relative pt-12">
            {phases.map((phase, index) => (
              <ProtocolCard key={phase.id} phase={phase} index={index} />
            ))}
          </div>
          
        </div>
        
        {/* Initialize Button */}
        <div className="mt-20 md:mt-32 flex flex-col items-center">
          <div className="w-px h-24 bg-gradient-to-b from-primary-500 to-transparent mb-12" />
          <button className="group relative px-8 md:px-12 py-4 md:py-6 bg-primary-500 text-dark-950 font-black italic uppercase tracking-tighter text-lg md:text-xl overflow-hidden transition-transform hover:scale-105 active:scale-95">
            <span className="relative z-10 flex items-center gap-3">
              INITIALIZE PROTOCOL 
              <span className="font-mono text-xl">&gt;</span>
            </span>
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </div>

      </div>
    </section>
  );
}
