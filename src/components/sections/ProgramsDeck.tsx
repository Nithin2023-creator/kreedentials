import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Target, Zap, Activity, Brain, ArrowRight, ArrowRightCircle } from 'lucide-react';

const programs = [
  {
    id: "NODE_01",
    title: "K3_TOWNSHIP",
    desc: "Our flagship facility with pro-grade equipment and elite training zones.",
    img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
    icon: Target
  },
  {
    id: "NODE_02",
    title: "STRENGTH_OPS",
    desc: "Master the fundamentals of powerlifting and bodybuilding with experts.",
    img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
    icon: Zap
  },
  {
    id: "NODE_03",
    title: "BIO_NUTRITION",
    desc: "Personalized meal plans and metabolic tracking for optimal results.",
    img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2070&auto=format&fit=crop",
    icon: Activity
  },
  {
    id: "NODE_04",
    title: "NEURAL_FLOW",
    desc: "Cognitive-physical integration for peak mental and physical performance.",
    img: "https://images.unsplash.com/photo-1518611012118-296072bb5fe9?q=80&w=2070&auto=format&fit=crop",
    icon: Brain
  }
];

export function ProgramsDeck() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Add momentum to the scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="programs" ref={containerRef} className="relative h-[400vh] bg-transparent -mt-[30vh] md:-mt-[40vh] z-20 pointer-events-none">
      
      {/* Background Grid */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none h-screen sticky top-0"
        style={{
          backgroundImage: "linear-gradient(#C1FF00 1px, transparent 1px), linear-gradient(90deg, #C1FF00 1px, transparent 1px)",
          backgroundSize: "100px 100px"
        }}
      />

      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden pointer-events-auto">
        
        {/* Giant Glowing Orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vw] md:w-[80vw] md:h-[80vw] bg-primary-500/5 blur-[150px] md:blur-[200px] rounded-full pointer-events-none z-0" />
        
        {/* Title Block */}
        <div className="absolute top-8 md:top-12 left-8 md:left-12 z-20 pointer-events-none">
          <div className="flex items-center gap-3 mb-2 md:mb-4">
            <div className="w-6 md:w-8 h-[1px] bg-primary-500" />
            <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.5em] text-primary-500">
              NEURAL_SELECTION
            </span>
          </div>
          <h2 className="text-4xl md:text-7xl font-black italic uppercase leading-none tracking-tighter text-white">
            EXPLORE <br />
            <span className="text-transparent [-webkit-text-stroke:1px_rgba(193,255,0,0.4)] md:[-webkit-text-stroke:2px_rgba(193,255,0,0.4)]">PROGRAMS</span>
          </h2>
        </div>

        {/* 3D Fan Carousel Track */}
        <div className="relative w-full h-full flex items-center justify-center z-10" style={{ perspective: "3000px", transformStyle: "preserve-3d" }}>
           {programs.map((prog, index) => {
              // Calculate distance from center (e.g. -1.5, -0.5, 0.5, 1.5)
              const g = index - (programs.length - 1) / 2;
              
              // Phase 1: Entry (Delayed by 0.2 to account for the negative margin overlap)
              const entryStart = 0.2 + (index * 0.05);
              const entryEnd = entryStart + 0.1;
              
              const opacity = useTransform(smoothProgress, [entryStart, entryEnd, 0.45, 0.85], [0, 1, 1, 1 - Math.abs(g) * 0.2]);
              const scale = useTransform(smoothProgress, [entryStart, entryEnd], [0.8, 1]);
              
              // Phase 2: Fan Out (0.45 to 0.85)
              const xPos = g * 400; 
              
              const x = useTransform(smoothProgress, [0.45, 0.85], [0, xPos]);
              const rotateY = useTransform(smoothProgress, [0.45, 0.85], [0, g * -15]); 
              const z = useTransform(smoothProgress, [0.45, 0.85], [0, -Math.abs(g) * 150]); 

              return (
                <motion.div
                   key={prog.id}
                   style={{ opacity, scale, x, z, rotateY }}
                   className="absolute w-[85vw] md:w-[380px] aspect-[3/4] group cursor-pointer"
                >
                   {/* Card UI */}
                   <div className="relative h-full w-full bg-[#0A0A0A]/95 backdrop-blur-xl border border-white/10 rounded-sm overflow-hidden transition-all duration-500 group-hover:border-primary-500/50 shadow-2xl">
                     
                     {/* Parallax Image */}
                     <div className="absolute inset-0 grayscale group-hover:grayscale-0 transition-all duration-1000">
                        <img src={prog.img} alt={prog.title} className="w-full h-full object-cover opacity-20 group-hover:opacity-40 group-hover:scale-110 transition-all duration-1000" />
                     </div>

                     {/* Content Overlay */}
                     <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                           <div className="bg-black/60 backdrop-blur-xl border border-primary-500/20 p-2 md:p-3 rounded-sm group-hover:border-primary-500/50 transition-colors">
                              <prog.icon className="text-primary-500 mb-1 md:mb-2 group-hover:scale-110 transition-transform w-5 h-5 md:w-6 md:h-6" />
                              <div className="font-mono text-[7px] md:text-[8px] text-white/40 tracking-[0.3em]">{prog.id}</div>
                           </div>
                           <Activity className="text-primary-500/20 animate-pulse w-4 h-4" />
                        </div>
                        
                        <div className="relative z-10">
                           <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                              <div className="w-6 md:w-8 h-[1px] bg-primary-500/50 group-hover:w-12 transition-all" />
                              <span className="font-mono text-[8px] md:text-[9px] font-bold text-primary-500 tracking-[0.3em]">ACTIVE_NODE</span>
                           </div>
                           <h3 className="text-2xl md:text-4xl font-black italic text-white leading-none mb-3 md:mb-4 tracking-tighter group-hover:text-primary-500 transition-colors">{prog.title}</h3>
                           <p className="text-white/40 text-[10px] md:text-xs leading-relaxed max-w-[280px] group-hover:text-white/60 transition-colors">{prog.desc}</p>
                           
                           <div className="mt-6 md:mt-8 flex items-center gap-2 text-[9px] md:text-[10px] font-black text-primary-500 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                              View Details <ArrowRight size={12} />
                           </div>
                        </div>
                     </div>
                     
                     {/* Hover Scanning Line */}
                     <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-30 transition-opacity overflow-hidden">
                        <motion.div 
                          animate={{y: ["-100%", "200%"]}} 
                          transition={{duration: 2, repeat: Infinity, ease: "linear"}} 
                          className="w-full h-[2px] bg-primary-500 shadow-[0_0_20px_#C1FF00]" 
                        />
                     </div>
                   </div>
                </motion.div>
              )
           })}
        </div>

        {/* Final CTA Button */}
        <motion.div
           style={{ 
             y: useTransform(smoothProgress, [0.8, 0.95], [100, 0]), 
             opacity: useTransform(smoothProgress, [0.8, 0.95], [0, 1]) 
           }}
           className="absolute bottom-8 md:bottom-16 z-30"
        >
           <button className="group flex items-center gap-4 md:gap-6 bg-primary-500 px-8 md:px-10 py-4 md:py-5 rounded-sm hover:bg-white transition-all duration-500 hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(193,255,0,0.2)]">
              <span className="font-black italic uppercase text-lg md:text-xl text-black tracking-tighter">INITIALIZE_FULL_ACCESS</span>
              <ArrowRightCircle className="text-black group-hover:translate-x-2 transition-transform" />
           </button>
        </motion.div>

      </div>
    </section>
  );
}
