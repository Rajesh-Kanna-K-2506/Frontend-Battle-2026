import React, { useState } from 'react';

const faqs = [
  {
    q: "What is the Armory platform?",
    a: "Armory is a specialized infrastructure for building and deploying custom AI agents. We provide the neural logic and edge nodes required to run autonomous workflows at enterprise scale."
  },
  {
    q: "Who is this infrastructure designed for?",
    a: "It's built for AI startups, enterprise innovation labs, and developers looking to rapidly deploy and scale LLM-native applications without managing underlying vector stores and compute."
  },
  {
    q: "Does Armory provide pre-built agents?",
    a: "Yes, we offer a marketplace of pre-configured logic maps for common tasks like customer support, data analysis, and code generation, which you can easily modify visually."
  },
  {
    q: "Can I use my own custom LLM?",
    a: "Absolutely. All enterprise and infrastructure tiers support complete integration with local models, custom fine-tunes, and API keys for external neural engines."
  }
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="py-24 bg-[#0A0A0A] border-y border-[#222222]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-4">
          <h2 className="text-3xl md:text-5xl font-mono font-bold text-[#F1F6F4] mb-6">Common inquiries</h2>
          <p className="text-[#D9E8E2]/60 mb-8 font-sans">
            Everything you need to know about deploying, scaling, and securing your neural agents with Armory. Can't find an answer?
          </p>
          <button className="px-6 py-3 border border-[#222222] hover:border-[#FFC801] text-[#F1F6F4] hover:text-[#FFC801] font-mono text-sm uppercase tracking-wider transition-colors duration-300">
            Contact Us
          </button>
        </div>
        
        <div className="lg:col-span-8">
          <div className="border-t border-[#222222]">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border-b border-[#222222]">
                <button 
                  className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
                  onClick={() => setOpenIdx(openIdx === idx ? -1 : idx)}
                >
                  <span className="font-mono text-lg text-[#F1F6F4] group-hover:text-[#FFC801] transition-colors pr-8">
                    {faq.q}
                  </span>
                  <div className="shrink-0 relative w-6 h-6 flex items-center justify-center">
                    <span className="absolute w-4 h-[2px] bg-[#D9E8E2]/50 group-hover:bg-[#FFC801] transition-colors"></span>
                    <span className={`absolute w-[2px] h-4 bg-[#D9E8E2]/50 group-hover:bg-[#FFC801] transition-all duration-300 ${openIdx === idx ? 'rotate-90 opacity-0' : 'opacity-100'}`}></span>
                  </div>
                </button>
                <div 
                  className="grid transition-all duration-300 ease-in-out"
                  style={{ gridTemplateRows: openIdx === idx ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 text-[#D9E8E2]/60 font-sans leading-relaxed pr-12">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}