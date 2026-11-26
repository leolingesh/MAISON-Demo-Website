import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80';

export default function CircularGallery({
  items = [],
  onSelectImage = null
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const total = items.length;

  useEffect(() => {
    if (!isAutoPlaying || total === 0) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, total]);

  const handlePrev = () => {
    setIsAutoPlaying(false);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setIsAutoPlaying(false);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  if (!items || items.length === 0) return null;

  return (
    <div
      className="relative w-full max-w-6xl mx-auto py-8 sm:py-12 px-4 select-none overflow-hidden"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* 3D Curved Showcase Viewport */}
      <div className="relative h-[440px] sm:h-[520px] flex items-center justify-center perspective-[1200px]">
        {items.map((item, index) => {
          // Calculate relative circular offset from activeIndex
          let offset = (index - activeIndex + total) % total;
          if (offset > total / 2) offset -= total;

          const isCenter = offset === 0;
          const isAdjacent = Math.abs(offset) === 1;
          const isVisible = Math.abs(offset) <= 2;

          if (!isVisible) return null;

          // Responsive spacing and depth calculation
          const translateX = offset * 320; // clean spacing without overlapping text
          const translateZ = -Math.abs(offset) * 160; // deep 3D perspective
          const rotateY = offset * -24; // elegant inward curvature
          const scale = isCenter ? 1.08 : isAdjacent ? 0.84 : 0.7;
          const opacity = isCenter ? 1 : isAdjacent ? 0.5 : 0.15;
          const zIndex = isCenter ? 30 : isAdjacent ? 20 : 10;

          return (
            <motion.div
              key={item.id || index}
              onClick={() => {
                if (isCenter && onSelectImage) {
                  onSelectImage(item);
                } else {
                  setActiveIndex(index);
                }
              }}
              className="absolute w-[270px] sm:w-[350px] md:w-[380px] h-[370px] sm:h-[450px] rounded-xl overflow-hidden cursor-pointer transition-shadow duration-700 border"
              style={{
                zIndex,
                borderColor: isCenter ? 'rgba(198, 164, 106, 0.85)' : 'rgba(198, 164, 106, 0.15)',
                boxShadow: isCenter
                  ? '0 25px 60px -12px rgba(0, 0, 0, 0.95), 0 0 40px rgba(198, 164, 106, 0.3)'
                  : '0 15px 30px -10px rgba(0, 0, 0, 0.8)',
              }}
              animate={{
                x: translateX,
                z: translateZ,
                rotateY: rotateY,
                scale: scale,
                opacity: opacity,
              }}
              transition={{
                duration: 0.65,
                ease: [0.16, 1, 0.3, 1]
              }}
            >
              {/* Image with fallback handler */}
              <img
                src={item.image}
                alt={item.title || `Gallery photograph ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = FALLBACK_IMAGE;
                }}
              />

              {/* Dimmer overlay for side cards to prevent clutter */}
              {!isCenter && (
                <div className="absolute inset-0 bg-black/55 backdrop-blur-[1px] transition-opacity duration-500" />
              )}

              {/* Clean Editorial Details (Rendered ONLY on active center card to prevent text collisions) */}
              {isCenter && (
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent flex flex-col justify-end p-6 sm:p-7 animate-fadeIn">
                  <span className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.25em] text-[#C6A46A] mb-1 font-semibold">
                    {item.category || 'MAISON Experience'}
                  </span>
                  <h4 className="font-serif text-2xl sm:text-3xl text-[#FFFFFF] leading-snug">
                    {item.title}
                  </h4>
                  {item.description && (
                    <p className="text-xs sm:text-sm text-[#D5CEBF] font-sans mt-2 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  )}
                  {onSelectImage && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectImage(item);
                      }}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs text-[#C6A46A] hover:text-[#E0C189] transition-colors font-sans uppercase tracking-wider font-medium"
                    >
                      <Maximize2 size={13} /> Expand Photograph
                    </button>
                  )}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Navigation Controls */}
      <div className="flex items-center justify-between max-w-xs mx-auto mt-6 sm:mt-8">
        <button
          onClick={handlePrev}
          aria-label="Previous photograph"
          className="w-12 h-12 rounded-full border border-[rgba(198,164,106,0.4)] bg-[#1B1A17]/90 text-[#F5F0E6] flex items-center justify-center hover:bg-[#C6A46A] hover:text-[#10100E] hover:border-[#C6A46A] hover:scale-105 transition-all duration-300 shadow-lg cursor-pointer"
        >
          <ChevronLeft size={20} />
        </button>

        {/* Carousel indicators */}
        <div className="flex gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setIsAutoPlaying(false);
                setActiveIndex(i);
              }}
              aria-label={`Go to photograph ${i + 1}`}
              className={`h-1.5 transition-all duration-500 rounded-full cursor-pointer ${
                i === activeIndex
                  ? 'w-8 bg-[#C6A46A]'
                  : 'w-2 bg-[#C6A46A]/25 hover:bg-[#C6A46A]/60'
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          aria-label="Next photograph"
          className="w-12 h-12 rounded-full border border-[rgba(198,164,106,0.4)] bg-[#1B1A17]/90 text-[#F5F0E6] flex items-center justify-center hover:bg-[#C6A46A] hover:text-[#10100E] hover:border-[#C6A46A] hover:scale-105 transition-all duration-300 shadow-lg cursor-pointer"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
