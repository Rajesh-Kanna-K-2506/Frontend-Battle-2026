import React from 'react';

const testimonials = [
  {
    author: "Vertex Labs",
    quote: "The reliability of Armory is unmatched. We've migrated our entire neural pipeline to their edge nodes with zero downtime for our users.",
    rating: 5
  },
  {
    author: "FlowState AI",
    quote: "Instead of building our own agent logic from scratch, we used Armory. We went from a prototype to a global production launch in weeks.",
    rating: 5
  },
  {
    author: "Neural Sync",
    quote: "The observability tools allow us to monitor agent accuracy in real-time. It has become a vital part of our model evaluation workflow.",
    rating: 4
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-mono font-bold text-[#F1F6F4] mb-4">Trusted by the pioneers</h2>
          <p className="text-[#D9E8E2]/60 max-w-2xl font-sans">
            From high-growth startups to enterprise research labs, Armory is the chosen infrastructure for teams building the next era of AI.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((test, idx) => (
            <div key={idx} className="p-8 bg-[#0A0A0A] border border-[#222222] flex flex-col hover:border-[#114C5A] transition-colors duration-300">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <svg 
                    key={i} 
                    className={`w-4 h-4 ${i < test.rating ? 'text-[#FFC801]' : 'text-[#222222]'}`} 
                    fill={i < test.rating ? "currentColor" : "none"} 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                ))}
              </div>
              <p className="text-[#D9E8E2]/80 mb-8 font-sans leading-relaxed flex-grow">
                "{test.quote}"
              </p>
              <div className="font-mono text-sm text-[#D9E8E2]/50 uppercase tracking-widest border-t border-[#222222] pt-4">
                // {test.author}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}