import React from 'react';

export default function TrustedBy() {
  return (
    <section className="py-16 bg-[#0A0A0A] border-y border-[#222222]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <p className="font-mono text-xs text-[#D9E8E2]/40 uppercase tracking-[0.2em]">
            Trusted by pioneers building the next era
          </p>
        </div>
       <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
  {["Google","Microsoft","OpenAI","Amazon"].map((company) => (
    <div
      key={company}
      className="text-center border border-gray-700 py-6 rounded-lg text-gray-400 font-bold"
    >
      {company}
    </div>
  ))}
</div>
      </div>
    </section>
  );
}