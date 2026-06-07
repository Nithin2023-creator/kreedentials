import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Check, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToSignIn?: () => void;
}

export function RegistrationModal({ isOpen, onClose, onSwitchToSignIn }: RegistrationModalProps) {
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setStep(1); // Reset to step 1 when opening
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Final step: Deploy Protocol
      onClose();
      navigate('/dashboard');
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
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
                  <span className="text-[8px] font-black uppercase tracking-[0.2em] text-primary-500">
                    REGISTRATION_STEP_0{step}_V4.0
                  </span>
                </div>
                
                <h2 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter text-white mb-2">
                  REGISTRATION
                </h2>
                <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
                  COMPLETE THE PROFILE DEPLOYMENT
                </p>
              </div>

              {/* Stepper */}
              <div className="flex items-center justify-between mb-10 relative px-4">
                {/* Connecting Lines */}
                <div className="absolute top-1/2 left-8 right-1/2 h-[1px] -translate-y-1/2 z-0" style={{ backgroundColor: step >= 2 ? '#C1FF00' : 'rgba(255,255,255,0.1)' }}></div>
                <div className="absolute top-1/2 left-1/2 right-8 h-[1px] -translate-y-1/2 z-0" style={{ backgroundColor: step >= 3 ? '#C1FF00' : 'rgba(255,255,255,0.1)' }}></div>
                
                {/* Step 1 */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs relative z-10 transition-colors ${
                  step >= 1 ? 'bg-primary-500 text-black shadow-[0_0_15px_rgba(193,255,0,0.2)]' : 'bg-[#0A0A0A] border border-white/10 text-white/30'
                }`}>
                  {step > 1 ? <Check size={14} strokeWidth={4} /> : '1'}
                </div>
                
                {/* Step 2 */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs relative z-10 transition-colors ${
                  step >= 2 ? 'bg-primary-500 text-black shadow-[0_0_15px_rgba(193,255,0,0.2)]' : 'bg-[#0A0A0A] border border-white/10 text-white/30'
                }`}>
                  {step > 2 ? <Check size={14} strokeWidth={4} /> : '2'}
                </div>
                
                {/* Step 3 */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs relative z-10 transition-colors ${
                  step >= 3 ? 'bg-primary-500 text-black shadow-[0_0_15px_rgba(193,255,0,0.2)]' : 'bg-[#0A0A0A] border border-white/10 text-white/30'
                }`}>
                  3
                </div>
              </div>

              {/* Form Body */}
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div 
                      key="step1"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-6"
                    >
                      <div className="space-y-2">
                        <label className="block text-[9px] font-bold uppercase tracking-[0.2em] text-white/50 ml-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          placeholder="john@protocol.com"
                          className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors placeholder:text-white/20"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-[9px] font-bold uppercase tracking-[0.2em] text-white/50 ml-1">
                          Create Password <span className="text-white/30">(MIN 6 CHARACTERS)</span>
                        </label>
                        <div className="relative">
                          <input
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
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
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div 
                      key="step2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-6"
                    >
                      <div className="space-y-2">
                        <label className="block text-[9px] font-bold uppercase tracking-[0.2em] text-white/50 ml-1">
                          Full Name
                        </label>
                        <input
                          type="text"
                          placeholder="Full Name"
                          className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors placeholder:text-white/20"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="block text-[9px] font-bold uppercase tracking-[0.2em] text-white/50 ml-1">
                            Date of Birth
                          </label>
                          <input
                            type="date"
                            className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-4 text-white/20 text-sm focus:outline-none focus:border-primary-500/50 transition-colors placeholder:text-white/20"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="block text-[9px] font-bold uppercase tracking-[0.2em] text-white/50 ml-1">
                            Age
                          </label>
                          <input
                            type="number"
                            placeholder="Age"
                            className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors placeholder:text-white/20"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-[9px] font-bold uppercase tracking-[0.2em] text-white/50 ml-1">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          placeholder="Phone Number"
                          className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors placeholder:text-white/20"
                        />
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div 
                      key="step3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-6"
                    >
                      <div className="space-y-2">
                        <label className="block text-[9px] font-bold uppercase tracking-[0.2em] text-white/50 ml-1">
                          Father's Name
                        </label>
                        <input
                          type="text"
                          placeholder="Father's Name"
                          className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors placeholder:text-white/20"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-[9px] font-bold uppercase tracking-[0.2em] text-white/50 ml-1">
                          City
                        </label>
                        <input
                          type="text"
                          placeholder="City"
                          className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors placeholder:text-white/20"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-[9px] font-bold uppercase tracking-[0.2em] text-white/50 ml-1">
                          Address
                        </label>
                        <input
                          type="text"
                          placeholder="Address"
                          className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors placeholder:text-white/20"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-[9px] font-bold uppercase tracking-[0.2em] text-white/50 ml-1">
                          School
                        </label>
                        <input
                          type="text"
                          placeholder="School"
                          className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-4 text-white text-sm focus:outline-none focus:border-primary-500/50 transition-colors placeholder:text-white/20"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Actions */}
                <div className="pt-4 flex gap-4">
                  {step > 1 && (
                    <button 
                      type="button"
                      onClick={handleBack}
                      className="w-14 h-14 shrink-0 flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 text-white rounded-xl transition-all"
                    >
                      <ChevronLeft size={20} />
                    </button>
                  )}
                  <button 
                    type="button"
                    onClick={handleNext}
                    className="w-full bg-[#7CA300] hover:bg-primary-500 text-black font-black uppercase tracking-widest py-4 rounded-xl transition-all flex items-center justify-center gap-2"
                  >
                    {step === 3 ? (
                      "DEPLOY PROTOCOL"
                    ) : (
                      <>
                        CONTINUE <span className="font-bold text-lg leading-none ml-1">›</span>
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Footer */}
              <div className="mt-8 text-center">
                <p className="text-xs text-white/40 font-mono">
                  Already deployed? <button onClick={onSwitchToSignIn} className="text-white/60 hover:text-white underline underline-offset-4 decoration-white/20 hover:decoration-white transition-all">Establish Uplink</button>
                </p>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
