import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Leaf, Flame, Sparkles, Heart, Calendar } from 'lucide-react';
import SplitText from '../components/reactbits/SplitText';
import CountUp from '../components/reactbits/CountUp';
import FadeContent from '../components/reactbits/FadeContent';
import ScrollReveal from '../components/reactbits/ScrollReveal';
import Magnet from '../components/reactbits/Magnet';
import { CHEF_PROFILE, RESTAURANT_STATS } from '../data/restaurantData';

export default function StoryPage() {
  return (
    <div className="bg-[#10100E] text-white pt-28 pb-20">
      {/* Page Header */}
      <div className="relative py-20 bg-[#1B1A17] border-b border-[rgba(198,164,106,0.2)] overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <span className="text-xs uppercase tracking-[0.3em] text-[#C6A46A] font-sans font-medium block mb-3">
            Franco-Tamil Culinary Heritage
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white mb-6">
            The Story Behind MAISON
          </h1>
          <p className="text-base sm:text-lg text-[#D5CEBF] font-sans max-w-2xl mx-auto font-light leading-relaxed">
            Where classical French culinary discipline converges with the ancient spice alchemy of Tamil Nadu and royal India.
          </p>
        </div>
      </div>

      {/* Main Narrative & Chef Profiles */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 space-y-24">
        {/* Section 1: Inception & Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <FadeContent blur={true} duration={0.9}>
            <div className="rounded-lg overflow-hidden border border-[rgba(198,164,106,0.3)] shadow-2xl relative">
              <img
                src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=80"
                alt="MAISON dining room atmosphere"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8">
                <span className="text-xs uppercase tracking-widest text-[#C6A46A]">Est. 2018</span>
                <p className="font-serif text-xl text-white">The Sanctuary of Quiet Luxury</p>
              </div>
            </div>
          </FadeContent>

          <div className="space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C6A46A] font-sans">
              Our Genesis
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white">
              Two Worlds, One Ceramic Canvas.
            </h2>
            <div className="text-sm text-[#D5CEBF] font-sans leading-relaxed">
              <ScrollReveal
                text="MAISON was born from an audacious dream shared between two culinary masters: uniting the surgical precision of classical French cuisine with the ancient, soulful spice heritage of Tamil Nadu. We believe that true luxury lies in patience, provenance, and uncompromising craftsmanship."
                wordAnimation={false}
              />
            </div>
            <p className="text-sm text-[#9E9A90] font-sans leading-relaxed">
              Our kitchen operates with dual discipline: slow-cooked 14-hour Boeuf Bourguignon simmered in Grand Cru Pinot Noir sits harmoniously alongside Madurai Kari Dosa griddled on cast-iron tawas and Chettinad Kozhi spiced with hand-crushed stone flower and black peppercorns.
            </p>
            <div className="pt-2 flex items-center gap-6">
              <div>
                <span className="font-serif text-2xl text-[#C6A46A] font-semibold">100%</span>
                <p className="text-[11px] text-[#9E9A90] uppercase tracking-wider font-sans">Ethically Sourced</p>
              </div>
              <div className="w-[1px] h-10 bg-[rgba(198,164,106,0.2)]" />
              <div>
                <span className="font-serif text-2xl text-[#C6A46A] font-semibold">48h+</span>
                <p className="text-[11px] text-[#9E9A90] uppercase tracking-wider font-sans">Sauce Reductions</p>
              </div>
              <div className="w-[1px] h-10 bg-[rgba(198,164,106,0.2)]" />
              <div>
                <span className="font-serif text-2xl text-[#C6A46A] font-semibold">32</span>
                <p className="text-[11px] text-[#9E9A90] uppercase tracking-wider font-sans">Artisanal Purveyors</p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Culinary Directors */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6 order-2 lg:order-1">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C6A46A] font-sans">
              Master Gastronomes
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white">
              {CHEF_PROFILE.name}
            </h2>
            <p className="text-xs text-[#C6A46A] uppercase tracking-widest font-sans font-medium">
              {CHEF_PROFILE.titles}
            </p>
            <p className="text-sm text-[#D5CEBF] font-sans leading-relaxed">
              {CHEF_PROFILE.bio}
            </p>
            <blockquote className="p-6 rounded bg-[#1B1A17] border-l-2 border-[#C6A46A] text-sm font-serif italic text-white leading-relaxed">
              "{CHEF_PROFILE.quote}"
            </blockquote>

            <div className="space-y-2 pt-2">
              <h4 className="text-xs uppercase tracking-wider text-white font-sans font-semibold">
                Recognitions & Honors
              </h4>
              <ul className="space-y-2 text-xs text-[#9E9A90] font-sans">
                {CHEF_PROFILE.awards.map((award, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Award size={14} className="text-[#C6A46A]" /> {award}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <FadeContent blur={true} duration={0.9} className="order-1 lg:order-2">
            <div className="rounded-lg overflow-hidden border border-[rgba(198,164,106,0.3)] shadow-2xl">
              <img
                src={CHEF_PROFILE.image}
                alt={CHEF_PROFILE.name}
                className="w-full h-[540px] object-cover object-center"
              />
            </div>
          </FadeContent>
        </div>

        {/* Section 3: The Pillars of Our Craft */}
        <div className="bg-[#1B1A17] border border-[rgba(198,164,106,0.25)] rounded-xl p-8 sm:p-14">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-[0.3em] text-[#C6A46A] font-sans font-medium block mb-2">
              The Three Pillars
            </span>
            <h3 className="font-serif text-3xl text-white">
              Our Gastronomic Ethos
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 bg-[#10100E] rounded-lg border border-[rgba(198,164,106,0.15)] space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#1B1A17] border border-[#C6A46A] flex items-center justify-center mx-auto text-[#C6A46A]">
                <Leaf size={22} />
              </div>
              <h4 className="font-serif text-xl text-white">Sacred Provenance</h4>
              <p className="text-xs text-[#9E9A90] font-sans leading-relaxed">
                Direct trade partnerships with biodynamic Chettinad smallholders, Nilgiri coffee growers, and certified French dairy cooperatives.
              </p>
            </div>

            <div className="p-6 bg-[#10100E] rounded-lg border border-[rgba(198,164,106,0.15)] space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#1B1A17] border border-[#C6A46A] flex items-center justify-center mx-auto text-[#C6A46A]">
                <Flame size={22} />
              </div>
              <h4 className="font-serif text-xl text-white">Elemental Fire</h4>
              <p className="text-xs text-[#9E9A90] font-sans leading-relaxed">
                Binchotan charcoal grilling, French copper sautéing, and clay tandoor hearths deliver exquisite aromatic subtlety to every dish.
              </p>
            </div>

            <div className="p-6 bg-[#10100E] rounded-lg border border-[rgba(198,164,106,0.15)] space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#1B1A17] border border-[#C6A46A] flex items-center justify-center mx-auto text-[#C6A46A]">
                <Heart size={22} />
              </div>
              <h4 className="font-serif text-xl text-white">Graceful Hospitality</h4>
              <p className="text-xs text-[#9E9A90] font-sans leading-relaxed">
                Hospitality inspired by the timeless South Indian principle of Athithi Devo Bhava, delivered with European discreet refinement.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center py-10">
          <Magnet magnetStrength={0.2}>
            <Link
              to="/reservations"
              className="btn-gold !py-4 !px-10 text-xs tracking-widest inline-flex items-center gap-2"
            >
              <Calendar size={15} /> Reserve Your Table Experience
            </Link>
          </Magnet>
        </div>
      </div>
    </div>
  );
}
