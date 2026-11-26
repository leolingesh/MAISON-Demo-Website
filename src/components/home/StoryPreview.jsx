import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import SplitText from '../reactbits/SplitText';
import CountUp from '../reactbits/CountUp';
import FadeContent from '../reactbits/FadeContent';
import { CHEF_PROFILE, RESTAURANT_STATS } from '../../data/restaurantData';

export default function StoryPreview() {
  return (
    <section className="py-28 bg-[#10100E] relative overflow-hidden border-t border-[rgba(198,164,106,0.15)]">
      {/* Subtle background glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-[#C6A46A]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Visual Imagery with FadeContent */}
          <div className="lg:col-span-5 relative">
            <FadeContent blur={true} duration={1} delay={0.2}>
              <div className="relative z-10 rounded-lg overflow-hidden border border-[rgba(198,164,106,0.3)] shadow-2xl">
                <img
                  src={CHEF_PROFILE.image}
                  alt={CHEF_PROFILE.name}
                  className="w-full h-[520px] object-cover object-center filter contrast-[1.05]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8">
                  <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#C6A46A] mb-1">
                    Master Gastronomes
                  </span>
                  <h4 className="font-serif text-2xl text-[#FFFFFF]">
                    {CHEF_PROFILE.name}
                  </h4>
                  <p className="text-xs text-[#D5CEBF] font-sans mt-1">
                    {CHEF_PROFILE.titles}
                  </p>
                </div>
              </div>
            </FadeContent>

            {/* Overlapping Decorative Badge */}
            <div className="hidden sm:block absolute -bottom-6 -right-6 z-20 bg-[#1B1A17] border border-[#C6A46A]/40 p-6 rounded-lg shadow-2xl max-w-xs">
              <span className="text-[#C6A46A] text-lg font-serif">✦</span>
              <p className="font-serif text-sm italic text-[#F5F0E6] mt-2 leading-snug">
                "{CHEF_PROFILE.quote}"
              </p>
            </div>
          </div>

          {/* Right Column: Editorial Philosophy & Story */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-[#C6A46A] font-sans font-medium block mb-3">
                Culinary Philosophy & Heritage
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#FFFFFF] leading-tight">
                <SplitText
                  text="Where French Precision Meets Tamil Soul."
                  delay={40}
                  className="font-serif"
                />
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#D5CEBF] font-sans leading-relaxed">
              At MAISON, dining is elevated to an art form. Rooted in classical French technique and inspired by the deep aromatic heritage of Tamil Nadu and the Indian subcontinent, our menus celebrate the sacred provenance of every rare ingredient.
            </p>

            <p className="text-sm sm:text-base text-[#9E9A90] font-sans leading-relaxed">
              From hand-harvested Chettinad stone flowers and Seeraga Samba rice to Grand Cru Burgundy wine reductions and Binchotan-grilled delicacies, every composition is crafted with unwavering patience and served with heartfelt grace.
            </p>

            {/* Statistics Counters with React Bits CountUp */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4 border-t border-[rgba(198,164,106,0.2)]">
              {RESTAURANT_STATS.map((stat, i) => (
                <div key={i} className="space-y-1">
                  <div className="font-serif text-2xl sm:text-3xl text-[#C6A46A] font-semibold">
                    <CountUp
                      to={stat.value}
                      duration={2.5}
                      delay={0.2 * i}
                      suffix={stat.suffix}
                    />
                  </div>
                  <p className="text-[11px] uppercase tracking-wider text-[#FFFFFF] font-sans font-medium">
                    {stat.label}
                  </p>
                  <p className="text-[10px] text-[#9E9A90] font-sans">
                    {stat.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Link to Full Story Page */}
            <div className="pt-2">
              <Link
                to="/story"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C6A46A] hover:text-[#E0C189] font-sans font-medium transition-colors group"
              >
                <span>Read Full Story & Culinary Philosophy</span>
                <ArrowRight size={15} className="group-hover:translate-x-1.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
