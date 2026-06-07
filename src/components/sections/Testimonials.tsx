import { Quote, Activity, Star } from 'lucide-react';
import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';

const testimonials = [
  {
    id: 'LOG_082',
    name: 'CAMERON W.',
    text: 'Kreedentials completely transformed my approach to fitness. The AI tracking is a game changer.',
    metrics: 'LOST_12KG'
  },
  {
    id: 'LOG_114',
    name: 'ELEANOR P.',
    text: 'The coaching staff is world-class. I have never felt more supported in my journey.',
    metrics: 'GAINED_5KG_MUSCLE'
  },
  {
    id: 'LOG_045',
    name: 'GUY H.',
    text: 'The progress analytics keep me motivated every single day. Best gym experience ever.',
    metrics: '100%_ATTENDANCE'
  }
];

function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0], index: number }) {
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
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.8 }}
      viewport={{ once: true }}
      className="relative group cursor-crosshair"
    >
      <div className="bg-[#0A0A0A] border border-white/5 p-10 md:p-12 relative overflow-hidden rounded-sm transition-all duration-500 group-hover:border-primary-500/30 h-full flex flex-col shadow-2xl">
        
        {/* Scanning Line Effect */}
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-20 transition-opacity">
           <motion.div 
             animate={{ y: ["-100%", "200%"] }} 
             transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
             className="w-full h-[2px] bg-primary-500 shadow-[0_0_15px_#C1FF00]" 
           />
        </div>

        <div className="flex justify-between items-start mb-10" style={{ transform: "translateZ(30px)" }}>
          <Quote className="text-primary-500/20 group-hover:text-primary-500/40 transition-colors" size={48} />
          <div className="font-mono text-[10px] text-white/20 tracking-widest uppercase">
            {testimonial.id}
          </div>
        </div>

        <p className="text-xl md:text-2xl font-medium leading-relaxed mb-12 text-white/80 italic flex-grow" style={{ transform: "translateZ(50px)" }}>
          "{testimonial.text}"
        </p>

        <div className="flex flex-col md:flex-row md:items-center justify-between pt-8 border-t border-white/5 gap-6" style={{ transform: "translateZ(20px)" }}>
          <div>
            <div className="font-black italic text-lg text-white tracking-tighter mb-1 uppercase">
              {testimonial.name}
            </div>
            <div className="flex items-center gap-2">
              <Activity size={10} className="text-primary-500" />
              <div className="text-primary-500 text-[10px] font-bold uppercase tracking-[0.2em]">
                {testimonial.metrics}
              </div>
            </div>
          </div>
          <div className="flex gap-1 bg-primary-500/5 p-2 rounded-sm border border-primary-500/10">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={12} className="fill-primary-500 text-primary-500" />
            ))}
          </div>
        </div>

      </div>
    </motion.div>
  );
}

export function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const watermarkX = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <section ref={containerRef} className="pt-24 md:pt-40 relative overflow-hidden bg-[#050505]">
      
      {/* Background Grid Pattern */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(#C1FF00 1px, transparent 1px), linear-gradient(90deg, #C1FF00 1px, transparent 1px)",
          backgroundSize: "80px 80px"
        }}
      />

      {/* Background Watermark */}
      <motion.div 
        style={{ x: watermarkX }}
        className="absolute top-1/2 -translate-y-1/2 left-[-20%] whitespace-nowrap pointer-events-none select-none z-0"
      >
        <h2 className="text-[200px] md:text-[300px] xl:text-[400px] font-black italic uppercase text-white leading-none tracking-tighter opacity-[0.02]">
          IMPACT_IMPACT_IMPACT
        </h2>
      </motion.div>

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-3 mb-6 px-4 py-2 bg-primary-500/5 border border-primary-500/20 rounded-full">
            <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary-500">
              FIELD_REPORTS
            </span>
          </div>
          
          <h2 className="text-5xl md:text-8xl xl:text-[100px] font-black italic uppercase leading-[0.85] tracking-tighter text-white mb-6">
            MEMBER <br />
            <span className="text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.4)] md:[-webkit-text-stroke:2px_rgba(255,255,255,0.15)]">IMPACT</span>
          </h2>
          
          <p className="text-white/40 text-lg font-mono tracking-widest uppercase">
            Real data. Real transformations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" style={{ perspective: "2000px" }}>
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
