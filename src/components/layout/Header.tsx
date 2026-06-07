import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { RegistrationModal } from '../auth/RegistrationModal';
import { SignInModal } from '../auth/SignInModal';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Township', href: '#township' },
    { name: 'Coaches', href: '#coaches' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header 
        className={`fixed z-50 left-1/2 -translate-x-1/2 flex items-center justify-between transition-all duration-500 w-[95%] md:w-[95%] lg:w-[92%] max-w-7xl rounded-xl px-4 md:px-6 ${
          isScrolled 
            ? "top-3 md:top-4 py-2.5 md:py-3.5 bg-dark-950/60 backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)]" 
            : "top-4 md:top-6 py-4 md:py-6 bg-gradient-to-b from-dark-950/50 to-transparent border border-transparent shadow-none"
        }`}
      >
        {/* Logo */}
        <a href="#" className="flex-shrink-0 flex flex-col items-center justify-center relative group z-10 pl-2 md:pl-3">
          {/* Green dot */}
          <div className="absolute top-0 right-[0px] md:right-[-2px] w-1.5 h-1.5 bg-primary-500 rounded-full shadow-[0_0_10px_rgba(193,255,0,0.9)]"></div>
          <img src="/logo.png" alt="KREEDENTIALS" className="h-6 sm:h-8 md:h-10 lg:h-12 w-auto object-contain mix-blend-screen" />
        </a>

        {/* Desktop Navigation & CTA Group */}
        <div className="hidden lg:flex items-center gap-8 xl:gap-12 2xl:gap-16 z-10 pr-1">
          {/* Navigation Links Group */}
          <nav className="flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[10px] xl:text-[11px] font-bold text-gray-400 hover:text-white transition-colors uppercase tracking-[0.2em] xl:tracking-[0.3em] px-2 py-1 rounded-lg hover:bg-white/5 whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA Buttons Group */}
          <div className="flex items-center gap-3 xl:gap-4">
            <button 
              onClick={() => setIsSignInOpen(true)}
              className="text-[10px] xl:text-[11px] font-bold text-gray-400 hover:text-white transition-colors uppercase tracking-[0.2em] xl:tracking-[0.3em] px-2 xl:px-3 py-3 xl:py-3.5 rounded-lg hover:bg-white/5 whitespace-nowrap"
            >
              SIGN IN
            </button>
            <button 
              onClick={() => setIsRegistrationOpen(true)}
              className="bg-primary-500 hover:bg-primary-400 text-dark-950 text-[10px] xl:text-[11px] font-black uppercase tracking-[0.2em] xl:tracking-[0.3em] px-4 xl:px-6 py-3 xl:py-3.5 rounded-lg transition-all shadow-[0_0_15px_rgba(193,255,0,0.1)] hover:shadow-[0_0_20px_rgba(193,255,0,0.3)] transform hover:-translate-y-0.5 whitespace-nowrap"
            >
              SIGN UP
            </button>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden z-10 pr-1 md:pr-2">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1.5 md:p-2 text-white hover:text-primary-500 transition-colors"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-dark-950/95 backdrop-blur-xl pt-32 px-6 pb-6 flex flex-col">
          <div className="flex flex-col space-y-8 flex-grow items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-2xl font-heading font-bold text-white hover:text-primary-500 transition-colors uppercase tracking-widest"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-4 mt-8">
            <button 
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsSignInOpen(true);
              }}
              className="w-full text-center text-sm font-bold text-white border border-white/20 py-4 rounded-xl uppercase tracking-widest hover:border-primary-500 hover:text-primary-500 transition-colors"
            >
              SIGN IN
            </button>
            <button 
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsRegistrationOpen(true);
              }}
              className="w-full text-center bg-primary-500 text-dark-950 text-sm font-bold uppercase tracking-widest py-4 rounded-xl shadow-[0_0_15px_rgba(193,255,0,0.3)]"
            >
              SIGN UP
            </button>
          </div>
        </div>
      )}

      {/* Modals */}
      <RegistrationModal 
        isOpen={isRegistrationOpen} 
        onClose={() => setIsRegistrationOpen(false)} 
        onSwitchToSignIn={() => {
          setIsRegistrationOpen(false);
          setIsSignInOpen(true);
        }}
      />
      
      <SignInModal 
        isOpen={isSignInOpen} 
        onClose={() => setIsSignInOpen(false)} 
        onSwitchToSignUp={() => {
          setIsSignInOpen(false);
          setIsRegistrationOpen(true);
        }}
      />
    </>
  );
}
