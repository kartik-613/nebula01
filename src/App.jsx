import React from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import FeatureCards from "./components/FeatureCards";

import ProcessSection from "./components/ProcessSection";
import BentoGrid from "./components/BentoGrid";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import FeaturesSection from "./components/FeaturesSection";
import three from"./assets/three.mp4"

const App = () => {
  return (
    <div className="scroll-smooth text-slate-300 antialiased selection:bg-blue-500/30 selection:text-blue-200 bg-[#020617]">
      <Header />
      <main>
        
        <div>
      <video
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-40"
        src={three}
        autoPlay
        loop
        muted
        playsInline
      />

        <HeroSection />
        </div>
        <div>
      <video
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-40"
        src={three}
        autoPlay
        loop
        muted
        playsInline
      />
        <FeatureCards />
        </div>
        <div>
      <video
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-40"
        src={three}
        autoPlay
        loop
        muted
        playsInline
      />
        <FeaturesSection />
        </div>
        <div>
      <video
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-40"
        src={three}
        autoPlay
        loop
        muted
        playsInline
      />
        <ProcessSection />
        </div>
        <BentoGrid />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
