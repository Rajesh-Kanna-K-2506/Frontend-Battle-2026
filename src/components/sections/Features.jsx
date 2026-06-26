import React, { useState } from 'react';

const featuresData = [
  {
    id: 'guard',
    title: 'Secure Guard',
    desc: 'Fortify your AI deployments with robust security protocols. Every model adheres to strict data privacy standards.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    )
  },
  {
    id: 'build',
    title: 'Agent Build',
    desc: 'Tailored AI agents designed for your specific needs. Custom logic and workflows that integrate deeply with existing tools.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    )
  },
  {
    id: 'scale',
    title: 'Cloud Scale',
    desc: 'Infrastructure optimization for high-traffic AI apps. Ensure systems remain fast, responsive, and ready for demand.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2" />
      </svg>
    )
  },
  {
    id: 'mining',
    title: 'Data Mining',
    desc: 'Transform raw information into actionable intelligence. Build pipelines and vector stores powering your future.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
      </svg>
    )
  }
];

export default function Features() {
  const [activeFeature, setActiveFeature] = useState(featuresData[0].id);

  return (
    <section className="py-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-mono font-bold text-[#F1F6F4] mb-4">Engineered for autonomy</h2>
          <p className="text-[#D9E8E2]/60 max-w-2xl font-sans">
            Go beyond simple chat interfaces. Armory provides the underlying architecture to build, test, and scale enterprise-grade agents.
          </p>
        </div>

        {/* Desktop Bento Grid */}
        <div className="hidden md:grid grid-cols-12 gap-6">
          {featuresData.map((feature, idx) => (
            <div 
              key={feature.id}
              className={`p-8 border border-[#222222] bg-[#0A0A0A] transition-all duration-300 hover:border-[#FFC801]/50 group
                ${idx === 0 ? 'col-span-12 lg:col-span-8' : ''}
                ${idx === 1 ? 'col-span-12 lg:col-span-4' : ''}
                ${idx === 2 ? 'col-span-12 lg:col-span-5' : ''}
                ${idx === 3 ? 'col-span-12 lg:col-span-7' : ''}
              `}
            >
              <div className="w-12 h-12 rounded bg-[#050505] border border-[#222222] flex items-center justify-center text-[#FFC801] mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-mono text-[#F1F6F4] mb-3">{feature.title}</h3>
              <p className="text-[#D9E8E2]/60 font-sans leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile Accordion */}
        <div className="md:hidden space-y-4">
          {featuresData.map((feature) => {
            const isActive = activeFeature === feature.id;
            return (
              <div 
                key={feature.id}
                className="border border-[#222222] bg-[#0A0A0A] overflow-hidden"
              >
                <button
                  onClick={() => setActiveFeature(isActive ? null : feature.id)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className={`text-[#FFC801] transition-colors ${isActive ? 'text-[#FF9932]' : ''}`}>
                      {feature.icon}
                    </div>
                    <span className="font-mono text-[#F1F6F4] font-bold">{feature.title}</span>
                  </div>
                  <svg 
                    className={`w-5 h-5 text-[#D9E8E2]/50 transform transition-transform duration-300 ${isActive ? 'rotate-180' : ''}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div 
                  className="grid transition-all duration-300 ease-in-out"
                  style={{ gridTemplateRows: isActive ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-[#D9E8E2]/60 font-sans text-sm leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}