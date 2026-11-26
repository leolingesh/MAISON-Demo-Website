import React from 'react';
import ReservationSection from '../components/reservation/ReservationSection';
import { ShieldCheck, Clock, Check, Sparkles } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export default function ReservationsPage() {
  return (
    <div className="bg-[#10100E] pt-24 min-h-screen text-white pb-20">
      {/* Editorial Header */}
      <div className="relative py-16 bg-[#1B1A17] border-b border-[rgba(198,164,106,0.2)] text-center px-6">
        <span className="text-xs uppercase tracking-[0.3em] text-[#C6A46A] font-sans font-medium block mb-3">
          Concierge Protocol
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl text-white mb-4">
          Reserve a Table at MAISON
        </h1>
        <p className="text-sm sm:text-base text-[#D5CEBF] font-sans max-w-2xl mx-auto font-light leading-relaxed">
          Join us for an extraordinary evening of fine dining. We accommodate intimate dinners, celebrations, and exclusive private salon events.
        </p>
      </div>

      {/* Salon Atmosphere Options */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="p-6 rounded-lg bg-[#1B1A17] border border-[rgba(198,164,106,0.2)] space-y-2">
            <span className="text-xs uppercase tracking-wider text-[#C6A46A] font-sans font-semibold">Salon 01</span>
            <h4 className="font-serif text-lg text-white">Main Dining Salon</h4>
            <p className="text-xs text-[#9E9A90] font-sans leading-relaxed">
              Subdued amber illumination, hand-blown chandeliers, and soft acoustic accompaniment.
            </p>
          </div>

          <div className="p-6 rounded-lg bg-[#1B1A17] border border-[rgba(198,164,106,0.2)] space-y-2">
            <span className="text-xs uppercase tracking-wider text-[#C6A46A] font-sans font-semibold">Salon 02</span>
            <h4 className="font-serif text-lg text-white">Chef's Table</h4>
            <p className="text-xs text-[#9E9A90] font-sans leading-relaxed">
              Front-row culinary theatre with live molecular finishing and bespoke sommelier pours.
            </p>
          </div>

          <div className="p-6 rounded-lg bg-[#1B1A17] border border-[rgba(198,164,106,0.2)] space-y-2">
            <span className="text-xs uppercase tracking-wider text-[#C6A46A] font-sans font-semibold">Salon 03</span>
            <h4 className="font-serif text-lg text-white">The Vault</h4>
            <p className="text-xs text-[#9E9A90] font-sans leading-relaxed">
              A private enclave for up to 14 guests featuring a dedicated butler and private wine cellar access.
            </p>
          </div>

          <div className="p-6 rounded-lg bg-[#1B1A17] border border-[rgba(198,164,106,0.2)] space-y-2">
            <span className="text-xs uppercase tracking-wider text-[#C6A46A] font-sans font-semibold">Salon 04</span>
            <h4 className="font-serif text-lg text-white">Atrium Terrace</h4>
            <p className="text-xs text-[#9E9A90] font-sans leading-relaxed">
              Reflective lotus pool views under the starlit sky with climate-controlled gentle breezes.
            </p>
          </div>
        </div>

        {/* Reservation Form Component */}
        <ReservationSection />

        {/* Guest Policies Summary */}
        <div className="mt-16 bg-[#1B1A17] border border-[rgba(198,164,106,0.2)] rounded-lg p-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[#D5CEBF] font-sans">
          <div>
            <strong className="text-white block mb-1 font-serif text-sm">Dress Code</strong>
            <p className="text-[#9E9A90] leading-relaxed">
              {RESTAURANT_INFO.dressCode}
            </p>
          </div>
          <div>
            <strong className="text-white block mb-1 font-serif text-sm">Valet & Arrival</strong>
            <p className="text-[#9E9A90] leading-relaxed">
              {RESTAURANT_INFO.valetParking}
            </p>
          </div>
          <div>
            <strong className="text-white block mb-1 font-serif text-sm">Dietary Accommodations</strong>
            <p className="text-[#9E9A90] leading-relaxed">
              Vegetarian, Vegan, Jain-friendly and allergen-free bespoke tasting menus are available with prior notice.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
