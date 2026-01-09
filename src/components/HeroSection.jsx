import React, { useRef } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";

// Carousel cards data
const cards = [
  {
    title: "Cyberpunk Noir",
    subtitle: "Generative Video",
    img: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=600&auto=format&fit=crop",
  },
  {
    title: "Space Odyssey",
    subtitle: "AI Short Film",
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=600&auto=format&fit=crop",
  },
  {
    title: "Digital Dreams",
    subtitle: "Generative Video",
    img: "https://images.unsplash.com/photo-1519985176271-adb1088fa94c?q=80&w=600&auto=format&fit=crop",
  },
  {
    title: "Neon City",
    subtitle: "AI Cinematics",
    img: "https://images.unsplash.com/photo-1606925794604-92c5a5b5f01b?q=80&w=600&auto=format&fit=crop",
  },
  {
    title: "Futuristic Visions",
    subtitle: "AI Short Film",
    img: "https://images.unsplash.com/photo-1601597118694-62d68a4c0c42?q=80&w=600&auto=format&fit=crop",
  },
];

const HeroSection = () => {
  const carouselRef = useRef(null);

  // Scroll carousel left
  const scrollLeft = () => {
    carouselRef.current?.scrollBy({ left: -300, behavior: "smooth" });
  };

  // Scroll carousel right
  const scrollRight = () => {
    carouselRef.current?.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <section className="relative max-w-7xl mx-auto px-6 pt-40 pb-24 md:pt-52 md:pb-32 overflow-hidden">

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-[#]/60 z-10" />
{/* 020617 */}
      {/* BACKGROUND BLUR CIRCLE */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                      w-[800px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full
                      pointer-events-none z-20" />

      {/* MAIN GRID: TEXT + CAROUSEL */}
      <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-center relative z-30">

        {/* LEFT: HERO TEXT */}
        <div className="max-w-2xl space-y-6">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.1] animate-fade-up">
            Nebula Films
          </h1>
          <p className="text-2xl md:text-3xl text-slate-300 font-medium animate-fade-up delay-150">
            AI ad films that tell your story, stir emotions and engage…
          </p>
          <p className="text-slate-400 text-lg leading-relaxed max-w-md animate-fade-up delay-300">
            Ad films designed for how people watch today.
          </p>

          {/* Hire Us Button */}
          <button className="bg-blue-500/30 hover:bg-blue-500/40 text-white px-8 py-3.5
                             rounded-full text-sm font-medium transition-all duration-300
                             shadow-[0_0_20px_-5px_rgba(37,99,235,0.5)]
                             hover:shadow-[0_0_30px_-5px_rgba(37,99,235,0.7)]
                             hover:scale-105 animate-fade-up delay-450">
            Hire Us
          </button>
        </div>

        {/* RIGHT: CAROUSEL */}
<div className="relative p-6 rounded-3xl bg-[#0B1120]/30">
  {/* CARDS CONTAINER */}
  <div
    ref={carouselRef}
    className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth"
  >
    {cards.map((card, idx) => (
      <div
        key={idx}
        className="snap-center shrink-0 w-[280px] h-[380px] rounded-2xl overflow-hidden bg-[#020617]/50 backdrop-blur-md border border-white/10 shadow-md cursor-pointer"
      >
        <img
          src={card.img}
          alt={card.title}
          className="w-full h-[65%] object-cover rounded-t-2xl"
        />
        <div className="p-4">
          <p className="text-sm text-white font-medium">{card.title}</p>
          <p className="text-[10px] text-slate-400">{card.subtitle}</p>
        </div>
      </div>
    ))}
  </div>

  {/* SCROLL BUTTONS */}
  <button
    onClick={scrollLeft}
    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md rounded-full p-2 hover:bg-white/20 transition-all duration-300 z-50"
  >
    <ArrowLeft className="w-4 h-4 text-white" strokeWidth={2} />
  </button>
  <button
    onClick={scrollRight}
    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md rounded-full p-2 hover:bg-white/20 transition-all duration-300 z-50"
  >
    <ArrowRight className="w-4 h-4 text-white" strokeWidth={2} />
  </button>
</div>


      </div>
    </section>
  );
};

export default HeroSection;
