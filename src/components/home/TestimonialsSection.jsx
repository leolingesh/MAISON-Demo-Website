import React from 'react';
import { Star, Quote, Award } from 'lucide-react';
import AnimatedContent from '../reactbits/AnimatedContent';
import SplitText from '../reactbits/SplitText';
import { TESTIMONIALS } from '../../data/restaurantData';

export default function TestimonialsSection() {
  return (
    <section className="py-28 bg-[#1B1A17] relative overflow-hidden border-t border-[rgba(198,164,106,0.15)]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-[#C6A46A] text-xs uppercase tracking-[0.3em] font-sans mb-3">
            <Award size={14} /> Critical Acclaim & Praise
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#FFFFFF] leading-tight mb-4">
            <SplitText
              text="Voices of Discerning Patrons"
              delay={40}
              className="font-serif"
            />
          </h2>
          <p className="text-sm sm:text-base text-[#D5CEBF] font-sans leading-relaxed">
            From world-renowned gastronomy critics to celebrated connoisseurs, discover what makes an evening at MAISON unforgettable.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((review, i) => (
            <AnimatedContent
              key={review.id}
              distance={35}
              direction="vertical"
              duration={0.8}
              delay={0.15 * i}
            >
              <div className="bg-[#10100E] border border-[rgba(198,164,106,0.25)] rounded-lg p-8 relative flex flex-col justify-between h-full hover:border-[#C6A46A]/60 transition-all duration-300 shadow-xl group">
                {/* Subtle Quote Icon */}
                <Quote size={28} className="text-[#C6A46A]/20 absolute top-6 right-6 group-hover:text-[#C6A46A]/40 transition-colors" />

                <div>
                  {/* Rating Stars */}
                  <div className="flex gap-1 mb-4 text-[#C6A46A]">
                    {[...Array(review.rating)].map((_, s) => (
                      <Star key={s} size={14} fill="#C6A46A" />
                    ))}
                  </div>

                  {/* Sample label requirement */}
                  <div className="inline-block px-2.5 py-0.5 rounded bg-[#1B1A17] border border-[rgba(198,164,106,0.2)] text-[10px] text-[#C6A46A] uppercase tracking-wider font-sans mb-4">
                    {review.verifiedLabel}
                  </div>

                  {/* Quote */}
                  <p className="font-serif text-base sm:text-lg italic text-[#F5F0E6] leading-relaxed mb-6">
                    "{review.quote}"
                  </p>
                </div>

                {/* Author Info */}
                <div className="pt-4 border-t border-[rgba(198,164,106,0.15)]">
                  <h4 className="font-serif text-lg text-white font-medium">
                    {review.author}
                  </h4>
                  <p className="text-xs text-[#9E9A90] font-sans mt-0.5">
                    {review.title}
                  </p>
                </div>
              </div>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
