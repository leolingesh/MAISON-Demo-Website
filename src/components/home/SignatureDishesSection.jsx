import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Plus, Check } from 'lucide-react';
import SpotlightCard from '../reactbits/SpotlightCard';
import TiltedCard from '../reactbits/TiltedCard';
import SplitText from '../reactbits/SplitText';
import AnimatedContent from '../reactbits/AnimatedContent';
import { SIGNATURE_DISHES } from '../../data/menuData';

export default function SignatureDishesSection() {
  const [selectedDish, setSelectedDish] = useState(null);

  return (
    <section id="signature-section" className="py-28 bg-[#1B1A17] relative overflow-hidden border-t border-[rgba(198,164,106,0.15)]">
      {/* Decorative background ambiance */}
      <div className="absolute left-1/4 top-0 w-80 h-80 bg-[#C6A46A]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-[#C6A46A] font-sans font-medium block mb-3">
            Handcrafted Gastronomic Masterpieces
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#FFFFFF] leading-tight mb-4">
            <SplitText
              text="Chef's Signature Creations"
              delay={45}
              className="font-serif"
            />
          </h2>
          <p className="text-sm sm:text-base text-[#D5CEBF] font-sans leading-relaxed">
            Our most celebrated culinary compositions, uniting French culinary discipline, Tamil Nadu heritage spices, and royal Indian tandoor wonders.
          </p>
        </div>

        {/* Editorial Signature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SIGNATURE_DISHES.slice(0, 6).map((dish, index) => (
            <AnimatedContent
              key={dish.id}
              distance={40}
              direction="vertical"
              duration={0.7}
              delay={0.1 * index}
            >
              <SpotlightCard
                className="h-full flex flex-col justify-between group cursor-pointer"
                onClick={() => setSelectedDish(dish)}
              >
                <div>
                  {/* Image with TiltedCard effect */}
                  <div className="relative h-64 overflow-hidden rounded-t-lg">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108 filter contrast-[1.05]"
                      loading="lazy"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1B1A17] via-transparent to-transparent opacity-80" />

                    {/* Dietary badge */}
                    <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                      <span className={dish.isVeg ? 'badge-veg' : 'badge-nonveg'}>
                        <span className={dish.isVeg ? 'badge-veg-dot' : 'badge-nonveg-dot'} />
                      </span>
                      <span className="text-[10px] font-sans uppercase tracking-wider text-black bg-white/90 px-2 py-0.5 rounded-sm font-semibold">
                        {dish.isVeg ? 'Veg' : 'Non-Veg'}
                      </span>
                    </div>

                    {/* Price tag */}
                    <div className="absolute top-4 right-4 z-20 bg-[#10100E]/85 backdrop-blur-md border border-[rgba(198,164,106,0.4)] px-3 py-1 rounded text-xs font-serif text-[#C6A46A] tracking-wider font-semibold">
                      ₹{dish.price.toLocaleString('en-IN')}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A46A] font-sans font-medium">
                        {dish.tags?.[0] || 'Signature'}
                      </span>
                      <span className="text-[#9E9A90] text-xs">•</span>
                      <span className="text-[10px] text-[#9E9A90] font-sans">
                        {dish.calories}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl text-[#FFFFFF] group-hover:text-[#F5F0E6] transition-colors mb-1">
                      {dish.name}
                    </h3>

                    {dish.subtitle && (
                      <p className="text-[11px] font-serif italic text-[#C6A46A]/80 mb-2">
                        {dish.subtitle}
                      </p>
                    )}

                    <p className="text-xs sm:text-sm text-[#D5CEBF] font-sans leading-relaxed line-clamp-3">
                      {dish.description}
                    </p>
                  </div>
                </div>

                {/* Card Footer: Sommelier Pairing & CTA */}
                <div className="p-6 pt-0 border-t border-[rgba(198,164,106,0.15)] mt-4">
                  <div className="text-[11px] text-[#9E9A90] font-sans mb-3 pt-3">
                    <strong className="text-[#C6A46A] font-medium">Pairing:</strong> {dish.pairing}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#C6A46A] group-hover:text-[#E0C189] flex items-center gap-1.5 font-sans font-medium">
                      Discover Details <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                    <Link
                      to={`/reservations?dish=${encodeURIComponent(dish.name)}`}
                      onClick={(e) => e.stopPropagation()}
                      className="text-[11px] uppercase tracking-wider text-[#F5F0E6] hover:text-[#C6A46A] transition-colors border border-[rgba(198,164,106,0.3)] px-2.5 py-1 rounded"
                    >
                      Reserve for this Dish
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            </AnimatedContent>
          ))}
        </div>

        {/* View Full Menu CTA */}
        <div className="text-center mt-16">
          <Link
            to="/menu"
            className="btn-gold !py-3.5 !px-8 text-xs tracking-[0.2em] inline-flex items-center gap-2 group"
          >
            <span>Explore Complete 34-Dish Menu</span>
            <ArrowRight size={15} className="group-hover:translate-x-1.5 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Dish Quick Detail Modal */}
      {selectedDish && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedDish(null)}
        >
          <div
            className="bg-[#1B1A17] border border-[#C6A46A]/50 rounded-lg max-w-lg w-full overflow-hidden shadow-2xl animate-scaleIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64">
              <img
                src={selectedDish.image}
                alt={selectedDish.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedDish(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-[#C6A46A] hover:text-black transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={selectedDish.isVeg ? 'badge-veg' : 'badge-nonveg'}>
                    <span className={selectedDish.isVeg ? 'badge-veg-dot' : 'badge-nonveg-dot'} />
                  </span>
                  <span className="text-xs uppercase tracking-wider text-[#C6A46A]">
                    {selectedDish.tags?.join(' • ')}
                  </span>
                </div>
                <span className="font-serif text-xl text-[#C6A46A] font-semibold">
                  ₹{selectedDish.price.toLocaleString('en-IN')}
                </span>
              </div>

              <div>
                <h3 className="font-serif text-2xl text-white">
                  {selectedDish.name}
                </h3>
                {selectedDish.subtitle && (
                  <p className="text-xs font-serif italic text-[#C6A46A] mt-0.5">
                    {selectedDish.subtitle}
                  </p>
                )}
              </div>

              <p className="text-sm text-[#D5CEBF] font-sans leading-relaxed">
                {selectedDish.description}
              </p>

              <div className="bg-[#10100E] p-4 rounded border border-[rgba(198,164,106,0.2)] space-y-2 text-xs">
                <p>
                  <strong className="text-[#C6A46A]">Sommelier Pairing:</strong> {selectedDish.pairing}
                </p>
                <p>
                  <strong className="text-[#C6A46A]">Nutritional Density:</strong> {selectedDish.calories}
                </p>
              </div>

              <div className="pt-2 flex gap-3">
                <Link
                  to={`/reservations?dish=${encodeURIComponent(selectedDish.name)}`}
                  className="btn-gold flex-1 text-center py-3 text-xs"
                >
                  Reserve Table for this Dish
                </Link>
                <button
                  onClick={() => setSelectedDish(null)}
                  className="btn-outline-gold py-3 text-xs"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
