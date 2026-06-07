import { motion } from 'framer-motion';

export function Science() {
  return (
    <section className="relative w-full pt-24 md:pt-32 pb-24 md:pb-32 overflow-hidden border-t border-white/5">

      {/* Gradients */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-dark-950/80 via-transparent to-dark-950" />
      
      <div className="max-w-[1600px] mx-auto px-3 sm:px-4 lg:px-6 relative z-10">
        
        {/* Top Badge */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-12 md:mb-16"
        >
          <div className="h-[1px] w-12 bg-primary-500/60" />
          <span className="text-primary-500 font-mono text-[10px] md:text-xs tracking-[0.4em] uppercase font-bold">
            System_Capabilities_V2.0
          </span>
        </motion.div>

        {/* Content Layout */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-12 xl:gap-8">
          
          {/* Typography */}
          <div className="flex flex-col gap-2 md:gap-4 font-sans italic uppercase font-black leading-[0.95] tracking-tighter flex-shrink-0 max-w-full">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h2 className="text-[12vw] sm:text-[11vw] md:text-[10vw] lg:text-[9vw] xl:text-[7vw] 2xl:text-[120px] text-white [-webkit-text-stroke:2px_#fff] pr-2">THE SCIENCE</h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            >
              <h2 className="text-[12vw] sm:text-[11vw] md:text-[10vw] lg:text-[9vw] xl:text-[7vw] 2xl:text-[120px] text-transparent text-stroke-thick opacity-90 pr-2">OF</h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
              <h2 className="text-[12vw] sm:text-[11vw] md:text-[10vw] lg:text-[9vw] xl:text-[7vw] 2xl:text-[120px] text-transparent text-stroke-thick opacity-90 pr-2">PERFORMANCE</h2>
            </motion.div>
          </div>

          {/* Right Content */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            className="flex flex-col gap-6 w-full xl:w-[320px] 2xl:w-[400px] flex-shrink-0 xl:pb-4"
          >
            <p className="text-gray-400 font-sans text-sm md:text-base leading-relaxed">
              Our ecosystem integrates military-grade biometrics with elite coaching to redefine human potential.
            </p>
            <a href="#" className="text-primary-500 font-bold text-[11px] md:text-xs uppercase tracking-widest hover:text-primary-400 transition-colors flex items-center gap-2 group">
              ACCESS PROTOCOL 
              <span className="transform group-hover:translate-x-1 transition-transform font-mono font-normal">&gt;</span>
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
