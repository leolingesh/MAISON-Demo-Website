import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Maximize2, X, Sparkles } from 'lucide-react';
import CircularGallery from '../reactbits/CircularGallery';
import SplitText from '../reactbits/SplitText';
import { GALLERY_ITEMS } from '../../data/restaurantData';

export default function GalleryPreview() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <section className="py-28 bg-[#10100E] relative overflow-hidden border-t border-[rgba(198,164,106,0.15)]">
      {/* Background Ambience */}
      <div className="absolute center top-1/3 w-[500px] h-[300px] bg-[#C6A46A]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-[0.3em] text-[#C6A46A] font-sans font-medium block mb-3">
            Atmosphere & Gastronomy
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#FFFFFF] leading-tight mb-4">
            <SplitText
              text="An Immersive Visual Journey"
              delay={40}
              className="font-serif"
            />
          </h2>
          <p className="text-sm sm:text-base text-[#D5CEBF] font-sans leading-relaxed">
            Glimpse into our private dining salons, culinary theatre, and the meticulous craftsmanship that defines every evening at MAISON.
          </p>
        </div>

        {/* CircularGallery 3D rotating showcase */}
        <CircularGallery
          items={GALLERY_ITEMS}
          onSelectImage={(item) => setSelectedPhoto(item)}
        />

        {/* Full Gallery Page Link */}
        <div className="text-center mt-12">
          <Link
            to="/gallery"
            className="btn-outline-gold !py-3.5 !px-8 text-xs tracking-[0.2em] inline-flex items-center gap-2 group"
          >
            <span>View Full Atmospheric Gallery</span>
            <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="max-w-4xl w-full bg-[#1B1A17] border border-[#C6A46A]/50 rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={selectedPhoto.image}
                alt={selectedPhoto.title}
                className="w-full max-h-[70vh] object-cover"
              />
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/80 text-white flex items-center justify-center hover:bg-[#C6A46A] hover:text-black transition-colors"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#C6A46A] font-sans">
                  {selectedPhoto.category}
                </span>
                <h3 className="font-serif text-2xl text-white mt-1">
                  {selectedPhoto.title}
                </h3>
                <p className="text-xs text-[#D5CEBF] font-sans mt-1">
                  {selectedPhoto.description}
                </p>
              </div>
              <Link
                to="/reservations"
                className="btn-gold !py-2.5 !px-5 text-xs tracking-wider shrink-0"
              >
                Reserve This Experience
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
