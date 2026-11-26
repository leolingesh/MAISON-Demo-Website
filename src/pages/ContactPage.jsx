import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, MessageCircle, Sparkles } from 'lucide-react';
import { RESTAURANT_INFO, FAQS } from '../data/restaurantData';
import Magnet from '../components/reactbits/Magnet';

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    topic: 'Private Dining Event',
    message: ''
  });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    setIsSent(true);
    setTimeout(() => {
      setFormState({
        name: '',
        email: '',
        phone: '',
        topic: 'Private Dining Event',
        message: ''
      });
      setIsSent(false);
    }, 4500);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent('Hello MAISON Concierge, I would like to inquire regarding private events / dining.');
    window.open(`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <div className="bg-[#10100E] pt-24 min-h-screen text-white pb-24">
      {/* Editorial Header */}
      <div className="relative py-16 bg-[#1B1A17] border-b border-[rgba(198,164,106,0.2)] text-center px-6">
        <span className="text-xs uppercase tracking-[0.3em] text-[#C6A46A] font-sans font-medium block mb-3">
          Concierge & Private Inquiries
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl text-white mb-4">
          Contact MAISON
        </h1>
        <p className="text-sm sm:text-base text-[#D5CEBF] font-sans max-w-2xl mx-auto font-light leading-relaxed">
          For private dining salons, bespoke celebration catering, media requests or cellar consultations, our concierge team awaits your call.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Direct Coordinates */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#1B1A17] border border-[rgba(198,164,106,0.25)] rounded-lg p-8 space-y-6">
              <h3 className="font-serif text-2xl text-white">Concierge Coordinates</h3>

              <div className="space-y-4 text-xs font-sans">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-[#C6A46A] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block mb-0.5">Physical Sanctuary</strong>
                    <p className="text-[#9E9A90] leading-relaxed">
                      {RESTAURANT_INFO.address.line1}<br />
                      {RESTAURANT_INFO.address.area}<br />
                      {RESTAURANT_INFO.address.city} — {RESTAURANT_INFO.address.pincode}, {RESTAURANT_INFO.address.country}
                    </p>
                    <p className="text-[11px] text-[#C6A46A] mt-1">
                      {RESTAURANT_INFO.valetParking}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2">
                  <Phone size={18} className="text-[#C6A46A] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block mb-0.5">Telephone Inquiries</strong>
                    <p className="text-[#D5CEBF]">{RESTAURANT_INFO.phone}</p>
                    <p className="text-[11px] text-[#9E9A90]">Daily 10:00 AM – 11:30 PM IST</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2">
                  <Mail size={18} className="text-[#C6A46A] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block mb-0.5">Private Gazette & Media</strong>
                    <p className="text-[#D5CEBF]">{RESTAURANT_INFO.email}</p>
                  </div>
                </div>
              </div>

              {/* Instant WhatsApp Button */}
              <div className="pt-4 border-t border-[rgba(198,164,106,0.2)]">
                <button
                  onClick={handleWhatsApp}
                  className="w-full bg-[#10100E] hover:bg-[#C6A46A] text-[#C6A46A] hover:text-[#10100E] border border-[#C6A46A] p-3 rounded text-xs uppercase tracking-wider font-sans font-semibold transition-all flex items-center justify-center gap-2 group"
                >
                  <MessageCircle size={16} />
                  <span>Connect with Sommelier on WhatsApp</span>
                </button>
              </div>
            </div>

            {/* Service Timings Summary */}
            <div className="bg-[#1B1A17] border border-[rgba(198,164,106,0.25)] rounded-lg p-6 space-y-3 text-xs font-sans">
              <h4 className="font-serif text-lg text-white flex items-center gap-2">
                <Clock size={16} className="text-[#C6A46A]" /> Dining Salon Service Hours
              </h4>
              {RESTAURANT_INFO.openingHours.map((slot, i) => (
                <div key={i} className="flex justify-between pb-2 border-b border-[rgba(198,164,106,0.1)]">
                  <span className="text-[#F5F0E6] font-medium">{slot.day}</span>
                  <span className="text-[#9E9A90]">{slot.dinner}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Private Inquiry Message Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#1B1A17] border border-[rgba(198,164,106,0.25)] rounded-lg p-8 sm:p-10 shadow-2xl space-y-6">
              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-[#C6A46A] font-sans font-medium block mb-2">
                  Direct Concierge Dispatch
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-white">
                  Submit a Bespoke Inquiry
                </h3>
              </div>

              {isSent ? (
                <div className="p-8 text-center bg-[#10100E] rounded-lg border border-[#C6A46A] space-y-3 animate-fadeIn">
                  <CheckCircle2 size={36} className="text-[#C6A46A] mx-auto" />
                  <h4 className="font-serif text-2xl text-white">Inquiry Received</h4>
                  <p className="text-xs text-[#D5CEBF] font-sans max-w-sm mx-auto leading-relaxed">
                    Thank you. Our maître d' will review your dispatch and contact you within 4 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[#D5CEBF] uppercase tracking-wider mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="Lord / Lady / Mr. / Ms."
                        className="w-full bg-[#10100E] border border-[rgba(198,164,106,0.3)] focus:border-[#C6A46A] rounded px-4 py-3 text-white placeholder-[#9E9A90]/60 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[#D5CEBF] uppercase tracking-wider mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="you@domain.com"
                        className="w-full bg-[#10100E] border border-[rgba(198,164,106,0.3)] focus:border-[#C6A46A] rounded px-4 py-3 text-white placeholder-[#9E9A90]/60 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[#D5CEBF] uppercase tracking-wider mb-1.5">
                        Telephone Number
                      </label>
                      <input
                        type="tel"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full bg-[#10100E] border border-[rgba(198,164,106,0.3)] focus:border-[#C6A46A] rounded px-4 py-3 text-white placeholder-[#9E9A90]/60 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[#D5CEBF] uppercase tracking-wider mb-1.5">
                        Topic of Inquiry
                      </label>
                      <select
                        value={formState.topic}
                        onChange={(e) => setFormState({ ...formState, topic: e.target.value })}
                        className="w-full bg-[#10100E] border border-[rgba(198,164,106,0.3)] focus:border-[#C6A46A] rounded px-4 py-3 text-white focus:outline-none"
                      >
                        <option value="Private Dining Event" className="bg-[#10100E]">Private Dining Event (The Vault)</option>
                        <option value="Chef’s Table Booking" className="bg-[#10100E]">Chef’s Table Experience</option>
                        <option value="Wine Cellar Tasting" className="bg-[#10100E]">Wine Cellar Tasting Consultation</option>
                        <option value="Corporate Hosting" className="bg-[#10100E]">Corporate / VIP Hosting</option>
                        <option value="Media & Press" className="bg-[#10100E]">Media & Editorial Press</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[#D5CEBF] uppercase tracking-wider mb-1.5">
                      Dispatch Details & Dates *
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Please indicate party size, preferred dining dates, wine preferences, or bespoke menu requirements..."
                      className="w-full bg-[#10100E] border border-[rgba(198,164,106,0.3)] focus:border-[#C6A46A] rounded px-4 py-3 text-white placeholder-[#9E9A90]/60 focus:outline-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="btn-gold !py-3.5 !px-8 text-xs tracking-widest inline-flex items-center gap-2"
                    >
                      <Send size={14} /> Send Concierge Inquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
