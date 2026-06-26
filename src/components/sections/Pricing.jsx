import React, { useState, useMemo } from 'react';

const rates = {
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
  INR: { symbol: '₹', rate: 83 }
};

const basePlans = [
  {
    name: 'Developer',
    desc: 'Perfect for exploring Armory and building prototypes.',
    monthlyUSD: 0,
    features: ['Up to 3 custom agents', 'Standard neural latency', 'Community support', '10,000 requests/month'],
    popular: false
  },
  {
    name: 'Enterprise',
    desc: 'Production-ready infrastructure for scaling businesses.',
    monthlyUSD: 499,
    features: ['Unlimited custom agents', 'Priority inference speed', '24/7 dedicated support', 'Unlimited requests', 'Custom LLM fine-tuning'],
    popular: true
  },
  {
    name: 'Infrastructure',
    desc: 'On-premise deployments and custom SLA requirements.',
    monthlyUSD: 1299,
    features: ['VPC deployment', 'SOC2 compliance', 'Dedicated engineering team', 'White-label options'],
    popular: false,
    customCTA: 'Contact Sales'
  }
];

export default function Pricing() {
  const [currency, setCurrency] = useState('USD');
  const [isAnnual, setIsAnnual] = useState(false);

  const calculatePrice = (baseUsd) => {
    if (baseUsd === 0) return 0;
    const rate = rates[currency].rate;
    const converted = baseUsd * rate;
    const finalPrice = isAnnual ? converted * 0.8 : converted; // 20% discount
    
    // Format based on currency rules roughly
    if (currency === 'INR') {
      return Math.round(finalPrice).toLocaleString('en-IN');
    }
    return Math.round(finalPrice).toLocaleString('en-US');
  };

  return (
    <section
  id="pricing"
  className="relative py-32 bg-gradient-to-b from-[#050505] via-[#0A0A0A] to-[#172B36] overflow-hidden"
>
  {/* Background Glow */}
  <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#FFC801]/10 rounded-full blur-[140px]"></div>

  <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header & Controls */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-5xl md:text-6xl font-mono font-bold text-white mb-6 leading-tight">Build logic at scale</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
  Choose a pricing plan that grows with your business and unlocks the
  full potential of AI automation.
</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-8">
            {/* Currency Selector */}
            <div className="inline-flex bg-[#050505] p-1 border border-[#222222] rounded-sm">
              {Object.keys(rates).map((curr) => (
                <button
                  key={curr}
                  onClick={() => setCurrency(curr)}
                  className={`px-4 py-1.5 text-xs font-mono font-bold transition-colors ${
                    currency === curr ? 'bg-[#222222] text-[#F1F6F4]' : 'text-[#D9E8E2]/40 hover:text-[#D9E8E2]'
                  }`}
                >
                  {curr}
                </button>
              ))}
            </div>

            {/* Billing Toggle */}
            <div className="flex items-center gap-3">
              <span className={`text-sm font-mono ${!isAnnual ? 'text-[#F1F6F4]' : 'text-[#D9E8E2]/40'}`}>Monthly</span>
              <button 
                onClick={() => setIsAnnual(!isAnnual)}
                className="relative w-12 h-6 bg-[#222222] rounded-full transition-colors focus:outline-none"
              >
                <div className={`absolute top-1 left-1 w-4 h-4 bg-[#FFC801] rounded-full transition-transform duration-300 ${isAnnual ? 'translate-x-6' : ''}`}></div>
              </button>
              <span className={`text-sm font-mono flex items-center gap-2 ${isAnnual ? 'text-[#F1F6F4]' : 'text-[#D9E8E2]/40'}`}>
                Annually
                <span className="text-[10px] bg-[#FFC801]/10 text-[#FFC801] px-1.5 py-0.5 rounded-sm uppercase border border-[#FFC801]/20">Save 20%</span>
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {basePlans.map((plan, idx) => (
            <div 
              key={idx} 
             className={`relative rounded-3xl p-10 flex flex-col backdrop-blur-xl transition-all duration-300
${
  plan.popular
    ? "bg-gradient-to-b from-[#FFC801]/20 to-[#FF9932]/10 border-2 border-[#FFC801] scale-105 shadow-[0_0_60px_rgba(255,200,1,0.25)]"
    : "bg-white/5 border border-white/10 hover:border-[#FFC801] hover:-translate-y-2"
}`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#FFC801] text-[#050505] px-3 py-1 font-mono text-xs uppercase font-bold tracking-widest">
                  Most Popular
                </div>
              )}
              
              <h3 className="font-mono text-2xl text-[#F1F6F4] mb-2">{plan.name}</h3>
              <p className="text-[#D9E8E2]/50 text-sm mb-6 min-h-[40px]">{plan.desc}</p>
              
              <div className="mb-8 flex items-baseline gap-1">
                {plan.name === 'Infrastructure' ? (
                  <span className="text-4xl md:text-5xl font-mono font-bold text-[#F1F6F4]">Custom</span>
                ) : (
                  <>
                    <span className="text-2xl font-mono text-[#D9E8E2]/50">{rates[currency].symbol}</span>
                    <span className="text-4xl md:text-5xl font-mono font-bold text-[#F1F6F4]">{calculatePrice(plan.monthlyUSD)}</span>
                    <span className="text-sm font-sans text-[#D9E8E2]/40">/mo</span>
                  </>
                )}
              </div>
              
              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3 text-sm font-sans text-[#D9E8E2]/80">
                    <svg className={`w-5 h-5 shrink-0 ${plan.popular ? 'text-[#FFC801]' : 'text-[#114C5A]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
  className={`w-full py-4 rounded-xl font-mono text-sm font-bold uppercase tracking-wider transition-all duration-300
    ${
      plan.popular
        ? "bg-[#FFC801] text-black hover:bg-[#FF9932] hover:scale-105 shadow-lg hover:shadow-[0_0_35px_rgba(255,200,1,0.45)]"
        : "bg-white/5 border border-white/20 text-white hover:border-[#FFC801] hover:bg-white/10 hover:scale-105"
    }`}
>
  {plan.customCTA || "Deploy Now"}
</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}