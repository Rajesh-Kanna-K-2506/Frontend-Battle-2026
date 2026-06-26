import React from "react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#050505] via-[#0B1820] to-[#114C5A] pt-24">

      <style>{`
        @keyframes gradientMove {
          0% { background-position:0% 50%; }
          50% { background-position:100% 50%; }
          100% { background-position:0% 50%; }
        }

        @keyframes float {
          0% { transform: translateY(0px);}
          50% { transform: translateY(-18px);}
          100% { transform: translateY(0px);}
        }

        .animated-gradient{
          background:linear-gradient(
            270deg,
            rgba(255,200,1,.18),
            rgba(17,76,90,.18),
            rgba(255,153,50,.12)
          );
          background-size:300% 300%;
          animation:gradientMove 12s ease infinite;
        }

        .floating{
          animation:float 8s ease-in-out infinite;
        }
      `}</style>

      {/* Animated Background */}
      <div className="absolute inset-0 animated-gradient"></div>

      {/* Glow Effects */}
      <div className="absolute -top-40 -left-32 w-[500px] h-[500px] rounded-full bg-[#FFC801]/10 blur-[120px] floating"></div>

      <div className="absolute bottom-0 right-0 w-[550px] h-[550px] rounded-full bg-[#114C5A]/30 blur-[140px] floating"></div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050505_90%)]"></div>

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] bg-[size:60px_60px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#FFC801]/30 bg-[#FFC801]/10 text-[#FFC801] font-mono text-sm mb-8">

          <span className="w-2 h-2 rounded-full bg-[#FFC801] animate-pulse"></span>

          Trusted by 500+ Companies

        </div>

        <div className="max-w-4xl">

          <h1 className="font-mono font-bold text-white text-6xl md:text-8xl lg:text-[7rem] leading-none tracking-tight">

            Power your

            <br />

            <span className="bg-gradient-to-r from-[#FFC801] via-[#FF9932] to-white bg-clip-text text-transparent">

              future with AI

            </span>

          </h1>

          <p className="mt-8 text-xl md:text-2xl text-gray-300 max-w-3xl leading-relaxed font-sans">

            Build intelligent workflows, automate operations and deploy
            enterprise-grade AI agents that scale with your business.
            Faster. Smarter. Secure.

          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-5">

            <button className="group px-8 py-4 rounded-xl bg-[#FFC801] text-black font-mono font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,200,1,0.45)]">

              <span className="flex items-center justify-center gap-3">

                Get Started

                <svg
                  className="w-5 h-5 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>

              </span>

            </button>

            <button className="px-8 py-4 rounded-xl border border-white/20 backdrop-blur-xl bg-white/5 text-white font-mono font-bold uppercase tracking-wider transition-all duration-300 hover:border-[#FFC801] hover:bg-white/10 hover:text-[#FFC801]">

              Watch Demo

            </button>

          </div>

          {/* Stats */}

          <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl">

            <div>

              <h2 className="text-4xl font-bold font-mono text-[#FFC801]">

                500+

              </h2>

              <p className="text-gray-400 mt-2 text-sm uppercase tracking-widest">

                Clients

              </p>

            </div>

            <div>

              <h2 className="text-4xl font-bold font-mono text-[#FFC801]">

                99.9%

              </h2>

              <p className="text-gray-400 mt-2 text-sm uppercase tracking-widest">

                Uptime

              </p>

            </div>

            <div>

              <h2 className="text-4xl font-bold font-mono text-[#FFC801]">

                24/7

              </h2>

              <p className="text-gray-400 mt-2 text-sm uppercase tracking-widest">

                Support

              </p>

            </div>

          </div>

        </div>

      </div>

      {/* Scroll Indicator */}

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">

        <div className="w-7 h-12 rounded-full border-2 border-white/30 flex justify-center">

          <div className="w-1 h-3 bg-[#FFC801] rounded-full mt-2 animate-bounce"></div>

        </div>

      </div>

    </section>
  );
}