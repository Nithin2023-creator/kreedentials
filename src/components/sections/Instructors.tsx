import { Camera, MessageCircle, ArrowRight } from 'lucide-react';
import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';

const instructors = [
  {
    id: 'OP_01',
    name: 'Alex Rivera',
    role: 'Strength Ops',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'OP_02',
    name: 'Sarah Chen',
    role: 'Neural Flow',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'OP_03',
    name: 'Marcus Thorne',
    role: 'Kinetic HIIT',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'OP_04',
    name: 'Elena Vance',
    role: 'Bio Nutrition',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'OP_05',
    name: 'David Kim',
    role: 'Combat Tactical',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'OP_06',
    name: 'Maria Rossi',
    role: 'Recovery Systems',
    image: 'https://images.unsplash.com/photo-1548690312-e3b507d17a4d?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'OP_07',
    name: 'James Vance',
    role: 'Endurance Ops',
    image: 'https://images.unsplash.com/photo-1518611012118-296072bb5fe9?q=80&w=1000&auto=format&fit=crop'
  }
];

function InstructorCard({ instructor }: { instructor: typeof instructors[0] }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 150, damping: 20 });
  const springY = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(springY, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="min-w-[85vw] md:min-w-[400px] xl:min-w-[450px] aspect-[3/4] relative group flex-shrink-0 cursor-crosshair"
    >
      <div className="absolute inset-0 bg-[#0A0A0A] border border-white/5 overflow-hidden rounded-sm transition-all duration-500 group-hover:border-primary-500/30">
        
        {/* Parallax Image Background */}
        <motion.div 
          style={{ x: useTransform(springX, [-0.5, 0.5], [15, -15]), y: useTransform(springY, [-0.5, 0.5], [15, -15]) }}
          className="absolute inset-0 grayscale group-hover:grayscale-0 transition-all duration-700 scale-110"
        >
          <img 
            src={instructor.image} 
            alt={instructor.name}
            className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
          />
        </motion.div>

        {/* Content layer moved forward in 3D space */}
        <div className="absolute inset-0 p-8 flex flex-col justify-between pointer-events-none" style={{ transform: "translateZ(50px)" }}>
          <div className="flex justify-between items-start">
            <div className="bg-black/60 backdrop-blur-md border border-white/10 p-3 rounded-sm pointer-events-auto">
               <span className="font-mono text-[10px] text-primary-500 block mb-1">{instructor.id}</span>
               <div className="flex gap-1">
                 {[1,2,3].map((i) => <div key={i} className="w-1 h-1 bg-primary-500 animate-pulse" style={{ animationDelay: `${i*0.2}s`}} />)}
               </div>
            </div>
            
            <div className="flex flex-col gap-2 pointer-events-auto">
              <a href="#" className="w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/40 hover:bg-primary-500 hover:text-black transition-colors">
                <MessageCircle size={16} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/40 hover:bg-primary-500 hover:text-black transition-colors">
                <Camera size={16} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-4xl lg:text-5xl font-black italic text-white leading-none mb-2 tracking-tighter">
              {instructor.name.split(' ')[0]} <br />
              <span className="text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.4)]">{instructor.name.split(' ')[1]}</span>
            </h3>
            <div className="flex items-center gap-3">
              <div className="h-[1px] w-8 bg-primary-500" />
              <span className="font-mono text-[10px] font-bold text-primary-500 tracking-[0.3em] uppercase">
                {instructor.role}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Instructors() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollWrapperRef = useRef<HTMLDivElement>(null);
  const scrollRange = useMotionValue(0);

  useEffect(() => {
    if (!scrollWrapperRef.current) return;
    
    const updateScrollRange = () => {
      if (scrollWrapperRef.current) {
        scrollRange.set(scrollWrapperRef.current.scrollWidth - window.innerWidth + 100);
      }
    };

    updateScrollRange();
    
    const resizeObserver = new ResizeObserver(() => {
      updateScrollRange();
    });
    
    resizeObserver.observe(scrollWrapperRef.current);
    window.addEventListener("resize", updateScrollRange);
    
    const timeoutId = setTimeout(updateScrollRange, 500);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateScrollRange);
      clearTimeout(timeoutId);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const x = useTransform(smoothProgress, (pos) => pos * -scrollRange.get());
  const watermarkX = useTransform(smoothProgress, [0, 1], [0, -500]);

  return (
    // Tall container creates the scrollable area
    <section ref={containerRef} className="relative min-h-[300vh] bg-[#050505]">
      
      {/* Sticky wrapper holds everything on screen */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        {/* Vertical Grid Pattern */}
        <div 
          className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(90deg, #C1FF00 1px, transparent 1px)",
            backgroundSize: "100px 100px"
          }}
        />

        {/* Background Watermark */}
        <motion.div 
          style={{ x: watermarkX }}
          className="absolute top-1/2 -translate-y-1/2 left-0 pointer-events-none select-none z-0 whitespace-nowrap"
        >
          <h2 className="text-[200px] md:text-[300px] xl:text-[400px] font-black italic uppercase text-white leading-none tracking-tighter opacity-[0.02]">
            ELITE_COMMANDERS_ELITE_COMMANDERS
          </h2>
        </motion.div>

        {/* Foreground Content Centered */}
        <div className="relative z-10 h-screen flex flex-col justify-center">
          
          {/* Header Block */}
          <div className="max-w-[1600px] w-full mx-auto px-4 sm:px-6 lg:px-8 mb-12 md:mb-20 shrink-0">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
              
              {/* Left Side Titles */}
              <div className="flex flex-col z-10 relative">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-8 h-[1px] bg-primary-500" />
                  <span className="text-[10px] md:text-xs font-mono font-black text-primary-500 uppercase tracking-[0.3em]">
                    THE_ELITE_UNIT
                  </span>
                </div>
                
                <div className="relative flex flex-col">
                  <h2 className="text-5xl md:text-7xl xl:text-[100px] font-black italic uppercase text-white leading-[0.85] tracking-tighter relative z-10">
                    MASTER
                  </h2>
                  <h2 className="text-5xl md:text-7xl xl:text-[100px] font-black italic uppercase text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.4)] md:[-webkit-text-stroke:2px_rgba(255,255,255,0.15)] leading-[0.85] tracking-tighter relative z-0 mt-1 md:mt-2">
                    INSTRUCTORS
                  </h2>
                </div>
              </div>

              {/* Right Side Info */}
              <div className="hidden md:flex items-center gap-4 mt-auto mb-2 z-10 relative">
                <span className="text-[10px] md:text-xs font-mono font-black text-primary-500 uppercase tracking-[0.3em]">
                  SCROLL_TO_EXPLORE
                </span>
                <div className="w-16 h-[1px] bg-primary-500/50 relative overflow-hidden">
                  <motion.div 
                    animate={{ x: ["-100%", "100%"] }} 
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-primary-500"
                  />
                </div>
              </div>

            </div>
          </div>

          {/* Cards Wrapper (Horizontal Scroll Track) */}
          <div className="relative w-full overflow-visible pl-4 sm:pl-6 lg:pl-8" style={{ perspective: "2000px" }}>
            <motion.div 
              ref={scrollWrapperRef}
              style={{ x }}
              className="flex gap-8 md:gap-16 items-center w-max pr-12 md:pr-32"
            >
              {instructors.map((instructor) => (
                <InstructorCard key={instructor.id} instructor={instructor} />
              ))}
              
              {/* View All Button Card */}
              <div className="min-w-[85vw] md:min-w-[400px] aspect-[3/4] flex items-center justify-center">
                <button className="group relative flex flex-col items-center gap-6">
                   <div className="w-24 h-24 rounded-full border border-primary-500/30 flex items-center justify-center group-hover:bg-primary-500 transition-all duration-500">
                     <ArrowRight size={40} className="text-primary-500 group-hover:text-black transition-colors" />
                   </div>
                   <span className="font-black italic uppercase text-2xl text-white tracking-tighter group-hover:text-primary-500 transition-colors">
                     VIEW_ALL_COACHES
                   </span>
                </button>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
