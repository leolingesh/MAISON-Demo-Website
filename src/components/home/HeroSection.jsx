import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Utensils, Calendar, Sparkles } from 'lucide-react';
import BlurText from '../reactbits/BlurText';
import Magnet from '../reactbits/Magnet';
import AnimatedContent from '../reactbits/AnimatedContent';

export default function HeroSection() {
  const scrollToExplore = () => {
    const el = document.getElementById('signature-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#10100E]">
      {/* Background Hero Image with Luxury Vignette & Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=2000&q=85"
          alt="MAISON Fine Dining Restaurant Atmosphere"
          className="w-full h-full object-cover scale-105 animate-pulse-subtle filter brightness-[0.42] contrast-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#10100E] via-[#10100E]/50 to-black/60" />
        <div className="absolute inset-0 luxury-vignette pointer-events-none" />
      </div>

      {/* Floating subtle ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-[#C6A46A]/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-24 pb-16 flex flex-col items-center">
        {/* Prestige Tag */}
        <AnimatedContent distance={30} direction="vertical" duration={0.8} delay={0.1}>
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[rgba(198,164,106,0.35)] bg-[#1B1A17]/70 backdrop-blur-md mb-8">
            <span className="text-[#C6A46A] text-xs">✦</span>
            <span className="text-[11px] font-sans uppercase tracking-[0.3em] text-[#E0C189] font-medium">
              Michelin Guide Selected • Mumbai
            </span>
            <span className="text-[#C6A46A] text-xs">✦</span>
          </div>
        </AnimatedContent>

        {/* Hero Headline using React Bits BlurText */}
        <div className="mb-6 max-w-4xl">
          <BlurText
            text="Where Every Bite Becomes a Memory."
            delay={100}
            animateBy="words"
            direction="top"
            className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#FFFFFF] font-normal tracking-tight leading-[1.12]"
          />
        </div>

        {/* Subtitle */}
        <AnimatedContent distance={40} direction="vertical" duration={0.9} delay={0.4}>
          <p className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-[#D5CEBF] font-sans font-light leading-relaxed mb-10">
            Discover the art of exceptional dining, crafted with passion and served with elegance.
          </p>
        </AnimatedContent>

        {/* Action Buttons with Magnet React Bits */}
        <AnimatedContent distance={40} direction="vertical" duration={0.9} delay={0.6}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Magnet magnetStrength={0.25}>
              <Link
                to="/reservations"
                className="btn-gold !py-4 !px-8 text-xs tracking-[0.2em] shadow-xl group"
              >
                <Calendar size={16} className="group-hover:scale-110 transition-transform" />
                <span>Reserve a Table</span>
              </Link>
            </Magnet>

            <Magnet magnetStrength={0.2}>
              <Link
                to="/menu"
                className="btn-outline-gold !py-4 !px-8 text-xs tracking-[0.2em] group"
              >
                <Utensils size={15} className="group-hover:rotate-12 transition-transform" />
                <span>Explore Our Menu</span>
              </Link>
            </Magnet>
          </div>
        </AnimatedContent>
      </div>

      {/* Subtle Scroll Down Prompt */}
      <button
        onClick={scrollToExplore}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[#9E9A90] hover:text-[#C6A46A] transition-colors cursor-pointer group"
        aria-label="Scroll to explore"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-sans">Scroll to Discover</span>
        <ChevronDown size={18} className="animate-bounce text-[#C6A46A]" />
      </button>
    </section>
  );
}
