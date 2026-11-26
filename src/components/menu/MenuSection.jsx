import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Sparkles, Utensils, Wine, X, ArrowRight, Flame } from 'lucide-react';
import SpotlightCard from '../reactbits/SpotlightCard';
import AnimatedContent from '../reactbits/AnimatedContent';
import SplitText from '../reactbits/SplitText';
import { menuService } from '../../services/menuService';
import { MENU_ITEMS } from '../../data/menuData';

export default function MenuSection({ showHeader = true, limit = 0 }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [dietaryFilter, setDietaryFilter] = useState('all'); // 'all' | 'veg' | 'non-veg'
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDishModal, setActiveDishModal] = useState(null);

  const categories = menuService.getCategories();

  // Filtered dishes computed using the decoupled service
  const filteredDishes = useMemo(() => {
    return menuService.filterDishes(MENU_ITEMS, {
      category: activeCategory,
      dietary: dietaryFilter,
      search: searchQuery
    });
  }, [activeCategory, dietaryFilter, searchQuery]);

  const displayedDishes = limit > 0 ? filteredDishes.slice(0, limit) : filteredDishes;

  return (
    <section className="py-24 bg-[#10100E] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        {showHeader && (
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-[0.3em] text-[#C6A46A] font-sans font-medium block mb-3">
              Tri-Cuisine Gastronomic Anthology
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#FFFFFF] leading-tight mb-4">
              <SplitText
                text="French Haute Cuisine • Tamil Heritage • Royal Indian"
                delay={35}
                className="font-serif"
              />
            </h2>
            <p className="text-sm sm:text-base text-[#D5CEBF] font-sans leading-relaxed">
              Explore our masterfully orchestrated portfolio of French classical techniques, centuries-old Tamil Nadu spice secrets, and royal Indian tandoor wonders.
            </p>
          </div>
        )}

        {/* Filter & Search Bar */}
        <div className="bg-[#1B1A17] border border-[rgba(198,164,106,0.25)] rounded-lg p-4 sm:p-6 mb-12 shadow-xl space-y-5">
          {/* Top row: Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded text-xs uppercase tracking-wider font-sans whitespace-nowrap transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-[#C6A46A] text-[#10100E] font-semibold shadow-md'
                    : 'bg-[#10100E] text-[#9E9A90] hover:text-[#FFFFFF] hover:border-[#C6A46A]/40 border border-transparent'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Bottom row: Dietary Filter & Search Input */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3 border-t border-[rgba(198,164,106,0.15)]">
            {/* Dietary Filter */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <span className="text-xs text-[#9E9A90] uppercase tracking-wider font-sans mr-1">
                Preference:
              </span>
              <button
                onClick={() => setDietaryFilter('all')}
                className={`px-3 py-1.5 rounded text-xs transition-colors ${
                  dietaryFilter === 'all'
                    ? 'bg-[#24221E] text-[#C6A46A] border border-[#C6A46A]/50'
                    : 'text-[#9E9A90] hover:text-white'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setDietaryFilter('veg')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs transition-colors ${
                  dietaryFilter === 'veg'
                    ? 'bg-[#24221E] text-emerald-400 border border-emerald-500/50'
                    : 'text-[#9E9A90] hover:text-white'
                }`}
              >
                <span className="badge-veg"><span className="badge-veg-dot" /></span>
                Vegetarian
              </button>
              <button
                onClick={() => setDietaryFilter('non-veg')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs transition-colors ${
                  dietaryFilter === 'non-veg'
                    ? 'bg-[#24221E] text-rose-400 border border-rose-500/50'
                    : 'text-[#9E9A90] hover:text-white'
                }`}
              >
                <span className="badge-nonveg"><span className="badge-nonveg-dot" /></span>
                Non-Vegetarian
              </button>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes, Chettinad, Bourguignon..."
                className="w-full bg-[#10100E] border border-[rgba(198,164,106,0.3)] rounded px-3.5 py-2 pl-9 text-xs text-white placeholder-[#9E9A90]/60 focus:outline-none focus:border-[#C6A46A] transition-colors"
              />
              <Search size={14} className="absolute left-3 top-2.5 text-[#9E9A90]" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2.5 text-[#9E9A90] hover:text-white"
                  aria-label="Clear search"
                >
                  <X size={13} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Result Counter & Cuisines Summary */}
        <div className="flex items-center justify-between mb-8 text-xs text-[#9E9A90] font-sans">
          <span>
            Displaying <strong className="text-[#C6A46A]">{displayedDishes.length}</strong> master creations
          </span>
          {limit > 0 && (
            <Link to="/menu" className="text-[#C6A46A] hover:underline flex items-center gap-1">
              View All 34 Delicacies <ArrowRight size={12} />
            </Link>
          )}
        </div>

        {/* Dishes Grid */}
        {displayedDishes.length === 0 ? (
          <div className="text-center py-20 bg-[#1B1A17] rounded-lg border border-[rgba(198,164,106,0.2)]">
            <Utensils size={36} className="mx-auto text-[#C6A46A]/50 mb-3" />
            <h3 className="font-serif text-xl text-white">No culinary match found</h3>
            <p className="text-xs text-[#9E9A90] font-sans mt-1">
              Try adjusting your search keywords or dietary filters.
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setDietaryFilter('all');
                setSearchQuery('');
              }}
              className="btn-outline-gold !py-2 !px-4 text-xs mt-4"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedDishes.map((dish, i) => (
              <AnimatedContent
                key={dish.id}
                distance={35}
                direction="vertical"
                duration={0.6}
                delay={0.05 * (i % 6)}
              >
                <SpotlightCard
                  className="h-full flex flex-col justify-between group cursor-pointer"
                  onClick={() => setActiveDishModal(dish)}
                >
                  <div>
                    {/* Dish Photography */}
                    <div className="relative h-56 overflow-hidden rounded-t-lg">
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
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1B1A17] via-transparent to-transparent opacity-85" />

                      {/* Veg / Non-Veg Indicator */}
                      <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5">
                        <span className={dish.isVeg ? 'badge-veg' : 'badge-nonveg'}>
                          <span className={dish.isVeg ? 'badge-veg-dot' : 'badge-nonveg-dot'} />
                        </span>
                        <span className="text-[10px] font-sans uppercase tracking-wider text-black bg-white/90 px-2 py-0.5 rounded-sm font-semibold">
                          {dish.isVeg ? 'Veg' : 'Non-Veg'}
                        </span>
                      </div>

                      {/* Signature Dish Badge */}
                      {dish.isSignature && (
                        <div className="absolute bottom-3 left-4 z-20 flex items-center gap-1 bg-[#10100E]/90 border border-[#C6A46A] px-2 py-0.5 rounded text-[10px] font-sans uppercase tracking-wider text-[#C6A46A]">
                          <Sparkles size={11} /> Chef Signature
                        </div>
                      )}

                      {/* Price in INR */}
                      <div className="absolute top-4 right-4 z-20 bg-[#10100E]/90 backdrop-blur-md border border-[#C6A46A]/40 px-3 py-1 rounded text-xs font-serif text-[#C6A46A] font-semibold">
                        ₹{dish.price.toLocaleString('en-IN')}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A46A] font-sans font-medium">
                          {dish.cuisine === 'french'
                            ? 'French Haute'
                            : dish.cuisine === 'tamil-specials'
                            ? 'Tamil Heritage'
                            : 'Indian Classic'}
                        </span>
                        <span className="text-[#9E9A90] text-xs">•</span>
                        <span className="text-[10px] text-[#9E9A90] font-sans uppercase tracking-wider">
                          {dish.course}
                        </span>
                      </div>

                      <h3 className="font-serif text-xl sm:text-2xl text-white group-hover:text-[#F5F0E6] transition-colors">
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

                  {/* Sommelier Pairing & Action */}
                  <div className="p-6 pt-0 border-t border-[rgba(198,164,106,0.15)] mt-3">
                    <div className="text-[11px] text-[#9E9A90] font-sans mb-3 pt-3 flex items-center gap-1.5">
                      <Wine size={12} className="text-[#C6A46A] shrink-0" />
                      <span className="truncate">
                        <strong className="text-[#C6A46A]">Pairing:</strong> {dish.pairing}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#C6A46A] group-hover:text-[#E0C189] font-sans flex items-center gap-1">
                        Tasting Profile <ArrowRight size={12} />
                      </span>
                      <Link
                        to={`/reservations?dish=${encodeURIComponent(dish.name)}`}
                        onClick={(e) => e.stopPropagation()}
                        className="text-[11px] uppercase tracking-wider text-[#F5F0E6] hover:text-[#C6A46A] border border-[rgba(198,164,106,0.3)] hover:border-[#C6A46A] px-2.5 py-1 rounded transition-colors"
                      >
                        Reserve Table
                      </Link>
                    </div>
                  </div>
                </SpotlightCard>
              </AnimatedContent>
            ))}
          </div>
        )}
      </div>

      {/* Dish Detailed Lightbox Modal */}
      {activeDishModal && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveDishModal(null)}
        >
          <div
            className="bg-[#1B1A17] border border-[#C6A46A]/50 rounded-lg max-w-lg w-full overflow-hidden shadow-2xl animate-scaleIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64">
              <img
                src={activeDishModal.image}
                alt={activeDishModal.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80';
                }}
              />
              <button
                onClick={() => setActiveDishModal(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-[#C6A46A] hover:text-black transition-colors"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={activeDishModal.isVeg ? 'badge-veg' : 'badge-nonveg'}>
                    <span className={activeDishModal.isVeg ? 'badge-veg-dot' : 'badge-nonveg-dot'} />
                  </span>
                  <span className="text-xs uppercase tracking-wider text-[#C6A46A]">
                    {activeDishModal.tags?.join(' • ')}
                  </span>
                </div>
                <span className="font-serif text-2xl text-[#C6A46A] font-semibold">
                  ₹{activeDishModal.price.toLocaleString('en-IN')}
                </span>
              </div>

              <div>
                <h3 className="font-serif text-2xl text-white">
                  {activeDishModal.name}
                </h3>
                {activeDishModal.subtitle && (
                  <p className="text-xs font-serif italic text-[#C6A46A] mt-0.5">
                    {activeDishModal.subtitle}
                  </p>
                )}
              </div>

              <p className="text-sm text-[#D5CEBF] font-sans leading-relaxed">
                {activeDishModal.description}
              </p>

              <div className="bg-[#10100E] p-4 rounded border border-[rgba(198,164,106,0.2)] space-y-2 text-xs">
                <p>
                  <strong className="text-[#C6A46A]">Sommelier Pairing:</strong> {activeDishModal.pairing}
                </p>
                <p>
                  <strong className="text-[#C6A46A]">Nutritional Density:</strong> {activeDishModal.calories}
                </p>
                <p>
                  <strong className="text-[#C6A46A]">Cuisine Provenance:</strong>{' '}
                  {activeDishModal.cuisine === 'french'
                    ? 'Classical French Haute Gastronomie'
                    : activeDishModal.cuisine === 'tamil-specials'
                    ? 'Tamil Nadu Heritage (Chettinad / Madurai / Kongu)'
                    : 'Royal Indian Imperial Heritage'}
                </p>
              </div>

              <div className="pt-2 flex gap-3">
                <Link
                  to={`/reservations?dish=${encodeURIComponent(activeDishModal.name)}`}
                  className="btn-gold flex-1 text-center py-3 text-xs"
                >
                  Reserve Table with this Delicacy
                </Link>
                <button
                  onClick={() => setActiveDishModal(null)}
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
