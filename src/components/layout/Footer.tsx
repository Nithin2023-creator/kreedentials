import { motion } from 'framer-motion';
import { MessageCircle, Camera, Briefcase, Share2, Mail, ArrowRightCircle } from 'lucide-react';

export function Footer() {
  const links = {
    platform: ["Home", "About", "Coaches", "Pricing"],
    programs: ["K3Township", "Nutrition", "HIIT", "Strength"],
    support: ["Help Center", "Contact Us", "Privacy", "Terms"]
  };

  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-24 pb-12 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        
        {/* Tier 1: Brand & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
          
          {/* Brand */}
          <div className="lg:col-span-5">
            <motion.div 
              initial={{ opacity: 0, x: -20 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              className="flex items-center gap-3 mb-8"
            >
              <img src="/logo.png" alt="KREEDENTIALS" className="h-12 transition-all duration-500" />
            </motion.div>
            <p className="text-white/40 text-lg leading-relaxed mb-10 max-w-md">
              The future of high-performance fitness. Engineered for those who demand absolute excellence in every metric.
            </p>
            <div className="flex gap-4">
              {[MessageCircle, Camera, Share2, Briefcase].map((Icon, idx) => (
                <motion.a 
                  key={idx}
                  href="#" 
                  whileHover={{ y: -3, color: "#C1FF00", borderColor: "rgba(193,255,0,0.5)" }} 
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 transition-colors"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-7">
            <div className="relative p-8 md:p-12 bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden">
              {/* Glowing Orb */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary-500/10 blur-[80px] rounded-full pointer-events-none" />
              
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-2 uppercase tracking-tight text-white">The Intelligence Report</h3>
                <p className="text-white/30 mb-8 text-sm">Get exclusive biometrics insights and early program access.</p>
                <form className="flex flex-col md:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="relative flex-grow">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                    <input 
                      type="email" 
                      placeholder="Enter Email Address" 
                      className="w-full bg-black/50 border border-white/10 rounded-xl pl-12 pr-6 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors" 
                    />
                  </div>
                  <button className="bg-primary-500 text-black px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-white transition-all flex items-center justify-center gap-2 group">
                    Subscribe <ArrowRightCircle size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Tier 2: Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-24">
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary-500 mb-8">Platform</h4>
            <ul className="space-y-4">
              {links.platform.map(link => (
                <li key={link}>
                  <a href="#" className="text-white/30 hover:text-white transition-colors text-sm font-medium">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary-500 mb-8">Programs</h4>
            <ul className="space-y-4">
              {links.programs.map(link => (
                <li key={link}>
                  <a href="#" className="text-white/30 hover:text-white transition-colors text-sm font-medium">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary-500 mb-8">Support</h4>
            <ul className="space-y-4">
              {links.support.map(link => (
                <li key={link}>
                  <a href="#" className="text-white/30 hover:text-white transition-colors text-sm font-medium">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary-500 mb-8">Location</h4>
            <div className="space-y-4">
              <p className="text-white/30 text-sm font-medium leading-relaxed">
                123 Performance Way<br />
                Elite District, NY 10001
              </p>
              <div className="pt-2">
                <p className="text-[10px] font-mono text-white/10 uppercase tracking-tighter">
                  HQ_COORDINATES: 40.7128° N, 74.0060° W
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tier 3: Legal */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
          <p className="text-white/10 text-[9px] font-bold uppercase tracking-[0.3em]">
            © {new Date().getFullYear()} Kreedentials / All Rights Reserved
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-white/10 hover:text-white text-[9px] font-bold uppercase tracking-[0.3em] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-white/10 hover:text-white text-[9px] font-bold uppercase tracking-[0.3em] transition-colors">
              Terms of Service
            </a>
          </div>
        </div>

        {/* Tier 4: Massive Watermark */}
        <div className="mt-20 select-none pointer-events-none">
          <h2 className="text-[12vw] font-black text-white/[0.02] leading-none tracking-tighter text-center uppercase italic">
            KREEDENTIALS
          </h2>
        </div>
        
      </div>
    </footer>
  );
}
