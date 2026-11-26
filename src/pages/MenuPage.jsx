import React from 'react';
import MenuSection from '../components/menu/MenuSection';

export default function MenuPage() {
  return (
    <div className="bg-[#10100E] pt-24 min-h-screen">
      {/* Editorial Header */}
      <div className="relative py-16 bg-[#1B1A17] border-b border-[rgba(198,164,106,0.2)] text-center px-6">
        <span className="text-xs uppercase tracking-[0.3em] text-[#C6A46A] font-sans font-medium block mb-3">
          Culinary Compendium • 34 Delicacies
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl text-white mb-4">
          MAISON Gastronomic Menu
        </h1>
        <p className="text-sm sm:text-base text-[#D5CEBF] font-sans max-w-2xl mx-auto font-light leading-relaxed">
          Featuring Classical French Haute Cuisine, Tamil Nadu Heritage Specials (Chettinad, Madurai & Kongu), and Royal Pan-Indian Specialties. All prices in INR.
        </p>
      </div>

      {/* Complete Interactive Menu with All Filters */}
      <MenuSection showHeader={false} limit={0} />
    </div>
  );
}
