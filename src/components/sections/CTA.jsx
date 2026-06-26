import React from 'react';

export default function CTA() {
  return (
    <section className="py-32 bg-[#050505] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full bg-[radial-gradient(ellipse_at_top,rgba(17,76,90,0.15),transparent_70%)] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="font-mono text-sm text-[#FF9932] uppercase tracking-[0.2em] mb-6">// GET STARTED</div>
          <h2 className="text-4xl md:text-6xl font-mono font-bold text-[#F1F6F4] mb-8">
            Get smarter about AI systems
          </h2>
          <p className="text-[#D9E8E2]/60 mb-12 text-lg font-sans">
            Weekly insights on automation, AI workflows, and real builds. No fluff, just pure logic.
          </p>
          
          <form className="flex flex-col sm:flex-row max-w-lg mx-auto gap-3" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="jane@company.com" 
              className="flex-grow bg-[#0A0A0A] border border-[#222222] px-5 py-4 rounded-sm focus:outline-none focus:border-[#FFC801] font-mono text-sm transition-colors text-[#F1F6F4] placeholder-[#D9E8E2]/30"
              required
            />
            <button type="submit" className="flex items-center justify-center gap-2 bg-[#F1F6F4] text-[#050505] px-8 py-4 rounded-sm font-mono text-sm uppercase font-bold hover:bg-[#FFC801] transition-colors duration-300 whitespace-nowrap group">
              Subscribe
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}