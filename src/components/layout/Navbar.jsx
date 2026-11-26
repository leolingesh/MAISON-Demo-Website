import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Utensils, Calendar, Phone, Sparkles } from 'lucide-react';
import Magnet from '../reactbits/Magnet';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Our Story', path: '/story' },
    { name: 'Menu', path: '/menu' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Reservations', path: '/reservations' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#10100E]/90 backdrop-blur-md border-b border-[rgba(198,164,106,0.2)] py-4 shadow-xl'
            : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex flex-col items-center group text-decoration-none"
            aria-label="MAISON Home"
          >
            <div className="flex items-center gap-2">
              <span className="text-[#C6A46A] text-lg font-serif tracking-widest group-hover:rotate-45 transition-transform duration-500">
                ✦
              </span>
              <span className="font-serif text-2xl md:text-3xl tracking-[0.25em] text-[#FFFFFF] font-medium group-hover:text-[#F5F0E6] transition-colors">
                MAISON
              </span>
            </div>
            <span className="text-[9px] uppercase tracking-[0.35em] text-[#C6A46A]/80 font-sans mt-0.5">
              Haute Gastronomie
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-xs uppercase tracking-[0.18em] font-sans font-medium transition-all duration-300 relative py-1 ${
                    isActive
                      ? 'text-[#C6A46A]'
                      : 'text-[#F5F0E6]/80 hover:text-[#C6A46A]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[1px] bg-[#C6A46A]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Magnet magnetStrength={0.25}>
              <Link
                to="/reservations"
                className="btn-gold !py-2.5 !px-5 text-xs tracking-widest flex items-center gap-2 group"
              >
                <Calendar size={14} className="group-hover:scale-110 transition-transform" />
                <span>Reserve a Table</span>
              </Link>
            </Magnet>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-[#F5F0E6] p-2 hover:text-[#C6A46A] transition-colors focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#10100E]/98 backdrop-blur-xl flex flex-col justify-between pt-28 pb-12 px-8 lg:hidden animate-fadeIn">
          <div className="flex flex-col items-center gap-6 mt-4">
            <span className="text-[#C6A46A] text-xl font-serif">✦</span>
            <p className="text-xs uppercase tracking-[0.25em] text-[#9E9A90] font-sans">
              An Extraordinary Dining Experience
            </p>

            <nav className="flex flex-col items-center gap-5 mt-4 w-full">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`font-serif text-2xl tracking-widest transition-colors ${
                      isActive ? 'text-[#C6A46A] font-semibold' : 'text-[#FFFFFF] hover:text-[#C6A46A]'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex flex-col items-center gap-4 w-full max-w-xs mx-auto">
            <Link
              to="/reservations"
              className="btn-gold w-full text-center py-3.5"
            >
              Reserve a Table
            </Link>
            <p className="text-[11px] text-[#9E9A90] tracking-widest uppercase font-sans">
              Mumbai • Haute Gastronomie
            </p>
          </div>
        </div>
      )}
    </>
  );
}
