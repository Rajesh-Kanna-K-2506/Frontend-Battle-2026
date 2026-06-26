import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import TrustedBy from "./components/sections/TrustedBy";
import Features from "./components/sections/Features";
import Pricing from "./components/sections/Pricing";
import Testimonials from "./components/sections/Testimonials";
import FAQ from "./components/sections/FAQ";
import CTA from "./components/sections/CTA";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <div className="bg-[#050505] text-white">
      <Navbar />
      <Hero />
      <TrustedBy />
      <Features />
      <Pricing />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;