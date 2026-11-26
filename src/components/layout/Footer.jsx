import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, ArrowRight, Instagram, Facebook, Award, CheckCircle2 } from 'lucide-react';
import { RESTAURANT_INFO } from '../../data/restaurantData';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) return;
    setSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail('');
      setSubscribed(false);
    }, 4000);
  };

  return (
    <footer className="bg-[#0B0B0A] border-t border-[rgba(198,164,106,0.2)] text-[#F5F0E6] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-[rgba(198,164,106,0.15)]">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-[#C6A46A] text-xl font-serif">✦</span>
              <span className="font-serif text-3xl tracking-[0.25em] text-[#FFFFFF]">
                MAISON
              </span>
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C6A46A] font-sans">
              {RESTAURANT_INFO.tagline}
            </p>
            <p className="text-sm text-[#9E9A90] leading-relaxed font-sans pt-2">
              A sensory sanctuary dedicated to the poetry of haute gastronomy, seasonal terroir, and refined hospitality.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-[#C6A46A]">
              <Award size={16} />
              <span>Michelin Standards of Excellence</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="font-serif text-lg text-[#FFFFFF] tracking-wider mb-6 flex items-center gap-2">
              <span className="w-4 h-[1px] bg-[#C6A46A]"></span>
              Navigation
            </h4>
            <ul className="space-y-3 font-sans text-xs tracking-wider uppercase text-[#9E9A90]">
              <li>
                <Link to="/" className="hover:text-[#C6A46A] transition-colors">Home Experience</Link>
              </li>
              <li>
                <Link to="/story" className="hover:text-[#C6A46A] transition-colors">Our Story & Culinary Directors</Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-[#C6A46A] transition-colors">A La Carte & Tasting Menus</Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#C6A46A] transition-colors">Visual Gallery</Link>
              </li>
              <li>
                <Link to="/reservations" className="hover:text-[#C6A46A] transition-colors">Reserve Your Table</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#C6A46A] transition-colors">Contact & Private Salons</Link>
              </li>
            </ul>
          </div>

          {/* Hours & Dress Code */}
          <div>
            <h4 className="font-serif text-lg text-[#FFFFFF] tracking-wider mb-6 flex items-center gap-2">
              <span className="w-4 h-[1px] bg-[#C6A46A]"></span>
              Service Hours
            </h4>
            <div className="space-y-3 text-xs font-sans text-[#9E9A90]">
              <div>
                <p className="text-[#F5F0E6] font-medium">Tue – Fri:</p>
                <p>12:30 PM – 3:30 PM (Lunch)</p>
                <p>07:00 PM – 11:45 PM (Dinner)</p>
              </div>
              <div className="pt-1">
                <p className="text-[#F5F0E6] font-medium">Sat – Sun:</p>
                <p>12:00 PM – 4:00 PM (Lunch)</p>
                <p>07:00 PM – Midnight (Dinner)</p>
              </div>
              <div className="pt-2 text-[11px] text-[#C6A46A]">
                <p>Dress Code: Smart Sophisticated / Formal</p>
                <p>Valet Parking Available</p>
              </div>
            </div>
          </div>

          {/* Newsletter & Concierge */}
          <div>
            <h4 className="font-serif text-lg text-[#FFFFFF] tracking-wider mb-6 flex items-center gap-2">
              <span className="w-4 h-[1px] bg-[#C6A46A]"></span>
              Private Gazette
            </h4>
            <p className="text-xs text-[#9E9A90] leading-relaxed mb-4 font-sans">
              Receive private invitations to seasonal menu previews, truffle arrivals, and sommelier vintage tastings.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="w-full bg-[#1B1A17] border border-[rgba(198,164,106,0.3)] rounded px-4 py-2.5 text-xs text-[#FFFFFF] placeholder-[#9E9A90]/60 focus:outline-none focus:border-[#C6A46A] transition-colors"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="absolute right-1 top-1 bottom-1 px-3 bg-[#C6A46A] text-[#10100E] hover:bg-[#E0C189] rounded-sm transition-colors flex items-center justify-center"
                >
                  <ArrowRight size={14} />
                </button>
              </div>
              {subscribed && (
                <p className="text-xs text-[#C6A46A] flex items-center gap-1.5 font-sans animate-fadeIn">
                  <CheckCircle2 size={13} /> Welcome to the MAISON Private Circle.
                </p>
              )}
            </form>
            <div className="pt-4 space-y-1 text-xs text-[#9E9A90] font-sans">
              <p className="flex items-center gap-2">
                <Phone size={13} className="text-[#C6A46A]" /> {RESTAURANT_INFO.phone}
              </p>
              <p className="flex items-center gap-2">
                <Mail size={13} className="text-[#C6A46A]" /> {RESTAURANT_INFO.email}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-sans text-[#9E9A90]">
          <p>© {new Date().getFullYear()} MAISON Gastronomie. All rights reserved.</p>
          
          {/* REQUIRED AGENCY FOOTER CREDIT */}
          <div className="flex items-center gap-2 border border-[rgba(198,164,106,0.3)] px-3 py-1.5 rounded-full bg-[#1B1A17]/70">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A46A] animate-pulse"></span>
            <span className="text-[#F5F0E6] tracking-wider text-[11px]">
              Designed & Developed by <strong className="text-[#C6A46A] font-semibold">PIXELFORGE</strong>
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-[#9E9A90]">
            <span>Privacy Policy</span>
            <span>•</span>
            <span>Terms of Hospitality</span>
            <span>•</span>
            <span>Accessibility</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
