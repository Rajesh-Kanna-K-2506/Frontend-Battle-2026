import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] pt-24 pb-12 border-t border-[#222222]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img src="/favicon.svg" alt="Armory Logo" className="w-8 h-8 opacity-80" />
              <span className="font-mono text-4xl md:text-5xl font-bold text-[#F1F6F4] tracking-tighter">armory</span>
            </div>
            <p className="text-[#D9E8E2]/50 max-w-sm font-sans text-sm leading-relaxed">
              Deploy custom enterprise agents and automate complex workflows. Scale your intelligence today with uncompromised logic.
            </p>
          </div>
          
          <div>
            <h4 className="font-mono text-sm uppercase tracking-widest mb-6 text-[#114C5A] font-bold">Quick Links</h4>
            <ul className="space-y-4 text-[#D9E8E2]/60 font-sans text-sm">
              <li><a href="#" className="hover:text-[#FFC801] transition-colors inline-block">Home</a></li>
              <li><a href="#" className="hover:text-[#FFC801] transition-colors inline-block">Pricing</a></li>
              <li><a href="#" className="hover:text-[#FFC801] transition-colors inline-block">Projects</a></li>
              <li><a href="#" className="hover:text-[#FFC801] transition-colors inline-block">Articles</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-sm uppercase tracking-widest mb-6 text-[#114C5A] font-bold">Company</h4>
            <ul className="space-y-4 text-[#D9E8E2]/60 font-sans text-sm">
              <li><a href="#" className="hover:text-[#FFC801] transition-colors inline-block">About Us</a></li>
              <li><a href="#" className="hover:text-[#FFC801] transition-colors inline-block">Contact Us</a></li>
              <li><a href="#" className="hover:text-[#FFC801] transition-colors inline-block">Book a Call</a></li>
              <li><a href="#" className="hover:text-[#FFC801] transition-colors inline-block">Terms & Privacy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-[#222222] flex flex-col md:flex-row items-center justify-between text-xs font-mono text-[#D9E8E2]/40">
          <p>© 2026 Armory AI. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-[#F1F6F4] transition-colors">Twitter</a>
            <a href="#" className="hover:text-[#F1F6F4] transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-[#F1F6F4] transition-colors">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  );
}