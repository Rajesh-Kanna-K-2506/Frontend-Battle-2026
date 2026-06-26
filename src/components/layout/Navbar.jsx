import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-[#050505]/90 backdrop-blur-xl border-b border-white/10 py-4' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img src="/favicon.svg" alt="Armory Logo" className="w-8 h-8" />
          <span className="text-[#F1F6F4] font-mono font-bold text-xl tracking-tight">armory</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {['AI Strategy', 'Custom Agents', 'Process Automation', 'Data Intelligence'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="text-sm font-sans font-medium text-[#D9E8E2]/70 hover:text-[#FFC801] transition-colors duration-300"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <button className="bg-[#F1F6F4] text-[#050505] px-6 py-2.5 rounded-sm font-mono text-sm font-bold uppercase tracking-wider hover:bg-[#FFC801] transition-colors duration-300">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-[#D9E8E2] hover:text-white transition-colors duration-300 focus:outline-none"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div 
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-[#0A0A0A] ${
          isMobileMenuOpen ? 'max-h-96 border-b border-white/10 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 py-4 space-y-2">
          {['AI Strategy', 'Custom Agents', 'Process Automation', 'Data Intelligence'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="block py-3 text-base font-sans font-medium text-[#D9E8E2]/70 hover:text-[#FFC801] border-b border-white/5 last:border-0 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <button className="w-full mt-4 bg-[#F1F6F4] text-[#050505] px-6 py-3 rounded-sm font-mono text-sm font-bold uppercase tracking-wider hover:bg-[#FFC801] transition-colors">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
}