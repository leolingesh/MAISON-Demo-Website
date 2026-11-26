import React, { useState } from 'react';
import { Clock, MapPin, Phone, Mail, ChevronDown, ChevronUp, Sparkles, Navigation } from 'lucide-react';
import AnimatedContent from '../reactbits/AnimatedContent';
import { RESTAURANT_INFO, FAQS } from '../../data/restaurantData';

export default function LocationSection() {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? -1 : index);
  };

  return (
    <section className="py-28 bg-[#10100E] relative overflow-hidden border-t border-[rgba(198,164,106,0.15)]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Hours, Location & Direct Details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-[#C6A46A] font-sans font-medium block mb-3">
                Concierge & Coordinates
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#FFFFFF] leading-tight">
                An Invitation to Pure Elegance.
              </h2>
            </div>

            {/* Address Card */}
            <div className="bg-[#1B1A17] border border-[rgba(198,164,106,0.25)] rounded-lg p-6 space-y-3">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="text-[#C6A46A] shrink-0 mt-1" />
                <div>
                  <h4 className="font-serif text-lg text-white">The Sanctuary Location</h4>
                  <p className="text-xs text-[#D5CEBF] font-sans mt-1 leading-relaxed">
                    {RESTAURANT_INFO.address.line1}<br />
                    {RESTAURANT_INFO.address.area}<br />
                    {RESTAURANT_INFO.address.city} — {RESTAURANT_INFO.address.pincode}, {RESTAURANT_INFO.address.country}
                  </p>
                  <p className="text-[11px] text-[#C6A46A] font-sans mt-2">
                    {RESTAURANT_INFO.valetParking}
                  </p>
                </div>
              </div>
            </div>

            {/* Service Hours */}
            <div className="bg-[#1B1A17] border border-[rgba(198,164,106,0.25)] rounded-lg p-6 space-y-4">
              <div className="flex items-center gap-2 text-white font-serif text-lg">
                <Clock size={18} className="text-[#C6A46A]" />
                <span>Service Timings</span>
              </div>
              <div className="space-y-3 text-xs font-sans">
                {RESTAURANT_INFO.openingHours.map((slot, i) => (
                  <div key={i} className="flex justify-between pb-2 border-b border-[rgba(198,164,106,0.1)]">
                    <span className="text-[#F5F0E6] font-medium">{slot.day}</span>
                    <div className="text-right text-[#9E9A90]">
                      <div>{slot.lunch}</div>
                      <div>{slot.dinner}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="pt-2 text-[11px] text-[#9E9A90] font-sans">
                <strong className="text-[#C6A46A]">Dress Code:</strong> {RESTAURANT_INFO.dressCode}
              </div>
            </div>

            {/* Direct Contacts */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`tel:${RESTAURANT_INFO.phone.replace(/[^0-9+]/g, '')}`}
                className="flex-1 bg-[#1B1A17] border border-[rgba(198,164,106,0.3)] hover:border-[#C6A46A] p-4 rounded text-center transition-all group"
              >
                <Phone size={16} className="mx-auto text-[#C6A46A] mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] uppercase tracking-wider text-[#9E9A90] block">Concierge Desk</span>
                <span className="text-xs font-serif text-white">{RESTAURANT_INFO.phone}</span>
              </a>
              <a
                href={`mailto:${RESTAURANT_INFO.email}`}
                className="flex-1 bg-[#1B1A17] border border-[rgba(198,164,106,0.3)] hover:border-[#C6A46A] p-4 rounded text-center transition-all group"
              >
                <Mail size={16} className="mx-auto text-[#C6A46A] mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] uppercase tracking-wider text-[#9E9A90] block">Private Inquiries</span>
                <span className="text-xs font-serif text-white">{RESTAURANT_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive FAQ Accordion */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-[#C6A46A] font-sans font-medium block mb-3">
                Guest Etiquette & Inquiries
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#FFFFFF]">
                Frequently Addressed Inquiries
              </h3>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={index}
                    className="border border-[rgba(198,164,106,0.2)] rounded-lg bg-[#1B1A17] overflow-hidden transition-all duration-300"
                  >
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full text-left p-5 flex items-center justify-between gap-4 text-sm sm:text-base font-serif text-white hover:text-[#C6A46A] transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-xs font-sans text-[#C6A46A]">
                          0{index + 1}.
                        </span>
                        {faq.question}
                      </span>
                      {isOpen ? (
                        <ChevronUp size={16} className="text-[#C6A46A] shrink-0" />
                      ) : (
                        <ChevronDown size={16} className="text-[#9E9A90] shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 text-xs sm:text-sm text-[#D5CEBF] font-sans leading-relaxed border-t border-[rgba(198,164,106,0.1)] pt-4 animate-fadeIn">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
