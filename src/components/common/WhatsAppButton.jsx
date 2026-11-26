import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../../data/restaurantData';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  const handleClick = () => {
    const encodedMessage = encodeURIComponent(RESTAURANT_INFO.whatsappMessage);
    const whatsappUrl = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center">
      {/* Tooltip Dialog */}
      {showTooltip && (
        <div className="mr-3 bg-[#1B1A17] border border-[rgba(198,164,106,0.4)] text-[#F5F0E6] p-3 rounded-lg shadow-2xl max-w-xs text-xs font-sans animate-fadeIn">
          <div className="flex items-center justify-between pb-1 border-b border-[rgba(198,164,106,0.2)] mb-1">
            <span className="font-serif text-[#C6A46A] font-medium tracking-wide">MAISON Concierge</span>
            <button
              onClick={() => setShowTooltip(false)}
              className="text-[#9E9A90] hover:text-[#FFFFFF]"
              aria-label="Close tooltip"
            >
              <X size={12} />
            </button>
          </div>
          <p className="text-[11px] text-[#D5CEBF] leading-relaxed">
            Need private dining assistance, bespoke dietary arrangements, or sommelier consultations? Chat directly with our maître d'.
          </p>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={handleClick}
        onMouseEnter={() => setShowTooltip(true)}
        aria-label="Chat on WhatsApp with MAISON Concierge"
        className="w-14 h-14 rounded-full bg-[#1B1A17] text-[#C6A46A] border-2 border-[#C6A46A] shadow-2xl flex items-center justify-center hover:bg-[#C6A46A] hover:text-[#10100E] hover:scale-110 active:scale-95 transition-all duration-300 group relative"
      >
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-[#10100E] animate-pulse"></span>
        <MessageCircle size={26} className="transition-transform group-hover:rotate-12" />
      </button>
    </div>
  );
}
