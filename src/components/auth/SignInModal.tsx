import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface SignInModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToSignUp: () => void;
}

export function SignInModal({ isOpen, onClose, onSwitchToSignUp }: SignInModalProps) {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleSignIn = () => {
    onClose();
    navigate('/dashboard');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-dark-950/90 backdrop-blur-md"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="w-full max-w-md bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-8 md:p-10 pointer-events-auto shadow-2xl relative overflow-hidden"
            >
              {/* Subtle top glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-primary-500/20 blur-xl"></div>

              {/* Header */}
              <div className="flex flex-col items-center text-center mb-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary-500/30 bg-primary-500/5 mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse shadow-[0_0_8px_rgba(193,255,0,0.8)]"></span>
                  <span className="text-[8px] font-black uppercase tracking-[0.2em] text-primary-500">UPLINK_CHANNEL_V4.0</span>
                </div>
                
                <h2 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter text-white mb-2">
                  INITIALIZE
                </h2>
                <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
                  ACCESS THE PERFORMANCE NETWORK
                </p>
              </div>

              {/* Form */}
              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleSignIn(); }}>
                <div className="space-y-2">
                  <label className="block text-[9px] font-bold uppercase tracking-[0.2em] text-white/50 ml-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="Enter email address"
                    className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors placeholder:text-white/20"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-[9px] font-bold uppercase tracking-[0.2em] text-white/50 ml-1">
                    Access Code
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter security password"
                      className="w-full bg-white/5 border border-white/5 rounded-xl pl-4 pr-12 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors placeholder:text-white/20 tracking-widest"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <div className="pt-4">
                  <button type="submit" className="w-full bg-[#C1FF00] hover:bg-white text-black font-black uppercase tracking-widest py-4 rounded-xl transition-all">
                    INITIALIZE UPLINK
                  </button>
                </div>
              </form>

              {/* Footer */}
              <div className="mt-8 text-center">
                <p className="text-xs text-white/40 font-mono">
                  No account? <button onClick={onSwitchToSignUp} className="text-white/60 hover:text-white underline underline-offset-4 decoration-white/20 hover:decoration-white transition-all">Deploy New Profile</button>
                </p>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
