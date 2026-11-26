import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Maximize2, X, Sparkles, Calendar } from 'lucide-react';
import FadeContent from '../components/reactbits/FadeContent';
import Magnet from '../components/reactbits/Magnet';
import { GALLERY_ITEMS } from '../data/restaurantData';

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const categories = [
    'All',
    'Signature Dishes',
    'Restaurant Interiors',
    'Chef Preparation',
    'Dining Experiences',
  ];

  const filteredPhotos =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="bg-[#10100E] pt-24 min-h-screen text-white pb-24">
      {/* Editorial Header */}
      <div className="relative py-16 bg-[#1B1A17] border-b border-[rgba(198,164,106,0.2)] text-center px-6">
        <span className="text-xs uppercase tracking-[0.3em] text-[#C6A46A] font-sans font-medium block mb-3">
          Sensory Chronicle
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl text-white mb-4">
          Atmospheric Gallery
        </h1>
        <p className="text-sm sm:text-base text-[#D5CEBF] font-sans max-w-2xl mx-auto font-light leading-relaxed">
          Explore the ambient beauty of MAISON—from sculpted culinary plates to our private dining salons and live kitchen theatre.
        </p>

        {/* Category Filters */}
        <div className="flex items-center justify-center gap-2 mt-8 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded text-xs uppercase tracking-wider font-sans transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-[#C6A46A] text-[#10100E] font-semibold shadow-md'
                  : 'bg-[#10100E] text-[#9E9A90] hover:text-white border border-[rgba(198,164,106,0.2)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPhotos.map((photo, i) => (
            <FadeContent key={photo.id} blur={true} duration={0.6} delay={0.08 * i}>
              <div
                onClick={() => setSelectedPhoto(photo)}
                className="group relative rounded-lg overflow-hidden border border-[rgba(198,164,106,0.25)] bg-[#1B1A17] cursor-pointer shadow-xl h-80"
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108 filter contrast-[1.05]"
                  loading="lazy"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A46A] font-sans font-medium mb-1">
                    {photo.category}
                  </span>
                  <h3 className="font-serif text-xl text-white group-hover:text-[#F5F0E6] transition-colors">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-[#D5CEBF] font-sans mt-1 line-clamp-2">
                    {photo.description}
                  </p>
                  <div className="mt-3 flex items-center gap-1 text-xs text-[#C6A46A]">
                    <Maximize2 size={13} /> Tap to expand photograph
                  </div>
                </div>
              </div>
            </FadeContent>
          ))}
        </div>

        {/* CTA to Reserve */}
        <div className="mt-20 text-center bg-[#1B1A17] border border-[rgba(198,164,106,0.25)] rounded-xl p-10 max-w-3xl mx-auto">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C6A46A] block mb-2 font-sans">
            Experience In Person
          </span>
          <h3 className="font-serif text-3xl text-white mb-4">
            Immerse Yourself in the Atmosphere of MAISON
          </h3>
          <p className="text-xs sm:text-sm text-[#D5CEBF] font-sans max-w-lg mx-auto mb-6">
            Reserve your table for an evening of unparalleled sensory refinement, Michelin-inspired gastronomy, and world-class wine pairings.
          </p>
          <Magnet magnetStrength={0.2}>
            <Link
              to="/reservations"
              className="btn-gold !py-3.5 !px-8 text-xs tracking-widest inline-flex items-center gap-2"
            >
              <Calendar size={14} /> Reserve Your Table
            </Link>
          </Magnet>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="max-w-4xl w-full bg-[#1B1A17] border border-[#C6A46A]/50 rounded-lg overflow-hidden shadow-2xl animate-scaleIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={selectedPhoto.image}
                alt={selectedPhoto.title}
                className="w-full max-h-[75vh] object-cover"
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
                Reserve This Table
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
