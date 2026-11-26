import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, Clock, Users, User, Mail, Phone, MessageSquare, CheckCircle2, AlertCircle, Sparkles, ShieldCheck, Download, History, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import AnimatedContent from '../reactbits/AnimatedContent';
import Magnet from '../reactbits/Magnet';
import SplitText from '../reactbits/SplitText';
import { reservationService } from '../../services/reservationService';

export default function ReservationSection() {
  const [searchParams] = useSearchParams();
  const prefilledDish = searchParams.get('dish') || '';

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '07:30 PM',
    guests: '2',
    seating: 'Main Dining Salon',
    specialRequests: prefilledDish ? `Interested in tasting: ${prefilledDish}` : '',
  });

  const [errors, setErrors] = useState({});
  const [submittedBooking, setSubmittedBooking] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [recentBookings, setRecentBookings] = useState([]);
  const [showHistoryModal, setShowHistoryModal] = useState(false);

  // Set min date to today
  const todayStr = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (prefilledDish && !formData.specialRequests) {
      setFormData(prev => ({
        ...prev,
        specialRequests: `Interested in tasting: ${prefilledDish}`
      }));
    }
    // Load cached demo reservations from service
    setRecentBookings(reservationService.getRecentReservations());
  }, [prefilledDish]);

  const timeSlots = [
    '12:30 PM', '01:15 PM', '02:00 PM',
    '07:00 PM', '07:30 PM', '08:15 PM', '09:00 PM', '09:45 PM'
  ];

  const seatingAreas = [
    'Main Dining Salon',
    'Chef’s Tasting Table (Kitchen Theatre)',
    'The Vault (Private Salon)',
    'Atrium Terrace (Outdoor Reflective Garden)'
  ];

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please provide your full guest name';
    if (!formData.email.trim() || !formData.email.includes('@')) {
      errs.email = 'Please provide a valid email address';
    }
    if (!formData.phone.trim() || formData.phone.length < 8) {
      errs.phone = 'Please provide a valid contact telephone number';
    }
    if (!formData.date) {
      errs.date = 'Please select your preferred dining date';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      // Create via decoupled reservation service (persists to localStorage)
      const booking = await reservationService.createReservation(formData);
      setSubmittedBooking(booking);
      setRecentBookings(reservationService.getRecentReservations());

      // Trigger celebration confetti
      confetti({
        particleCount: 110,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#C6A46A', '#E0C189', '#FFFFFF', '#1B1A17']
      });
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownloadCalendar = () => {
    if (submittedBooking) {
      reservationService.downloadCalendarInvite(submittedBooking);
    }
  };

  const handleReset = () => {
    setSubmittedBooking(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '07:30 PM',
      guests: '2',
      seating: 'Main Dining Salon',
      specialRequests: '',
    });
    setErrors({});
  };

  return (
    <section id="reservation-section" className="py-24 bg-[#10100E] relative overflow-hidden border-t border-[rgba(198,164,106,0.15)]">
      {/* Background glow */}
      <div className="absolute left-1/2 top-1/3 -translate-x-1/2 w-[650px] h-[350px] bg-[#C6A46A]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[rgba(198,164,106,0.3)] bg-[#1B1A17] text-xs font-sans uppercase tracking-[0.25em] text-[#C6A46A] mb-3">
            <Sparkles size={13} /> The Art of Dining
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#FFFFFF] leading-tight mb-4">
            <SplitText
              text="Reserve Your Extraordinary Experience"
              delay={35}
              className="font-serif"
            />
          </h2>
          <p className="text-sm sm:text-base text-[#D5CEBF] font-sans leading-relaxed">
            Every table is personally curated by our maître d' to ensure an unforgettable gastronomic sanctuary.
          </p>
        </div>

        {/* Demo Notice Banner & History Link */}
        <div className="mb-8 p-4 rounded-lg bg-[#1B1A17] border border-[rgba(198,164,106,0.35)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#D5CEBF] font-sans">
          <div className="flex items-start gap-3">
            <ShieldCheck size={18} className="text-[#C6A46A] shrink-0 mt-0.5" />
            <div>
              <strong className="text-white font-medium">PIXELFORGE Portfolio Showcase:</strong>{' '}
              This is an interactive demonstration reservation system. You will receive an instant simulated reservation voucher with a unique reference number. No real restaurant charges or bookings occur.
            </div>
          </div>
          {recentBookings.length > 0 && (
            <button
              onClick={() => setShowHistoryModal(true)}
              className="shrink-0 flex items-center gap-1.5 text-xs text-[#C6A46A] hover:text-[#E0C189] border border-[rgba(198,164,106,0.4)] px-3 py-1.5 rounded bg-[#10100E] transition-colors"
            >
              <History size={13} /> Recent Demo Bookings ({recentBookings.length})
            </button>
          )}
        </div>

        {/* If Already Submitted -> Show Confirmation Screen */}
        {submittedBooking ? (
          <div className="bg-[#1B1A17] border-2 border-[#C6A46A] rounded-xl p-8 sm:p-12 shadow-2xl animate-scaleIn text-center relative overflow-hidden">
            {/* Top decorative badge */}
            <div className="w-16 h-16 rounded-full bg-[#10100E] border-2 border-[#C6A46A] flex items-center justify-center mx-auto mb-6 text-[#C6A46A] shadow-xl">
              <CheckCircle2 size={32} />
            </div>

            <span className="text-xs uppercase tracking-[0.3em] text-[#C6A46A] font-sans block mb-1">
              Table Confirmed • Demo Simulation
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-white mb-2">
              We Look Forward to Welcoming You
            </h3>
            <p className="text-xs text-[#9E9A90] font-sans mb-8">
              A bespoke confirmation digest has been registered under your credentials.
            </p>

            {/* Reference & Details Card */}
            <div className="bg-[#10100E] border border-[rgba(198,164,106,0.3)] rounded-lg p-6 max-w-xl mx-auto text-left mb-8 space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-[rgba(198,164,106,0.2)]">
                <span className="text-xs text-[#9E9A90] uppercase tracking-wider font-sans">
                  Reservation Reference
                </span>
                <span className="font-serif text-xl text-[#C6A46A] font-bold tracking-widest">
                  {submittedBooking.reference}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs font-sans">
                <div>
                  <span className="text-[#9E9A90] block">Guest Name</span>
                  <span className="text-white font-medium text-sm">{submittedBooking.name}</span>
                </div>
                <div>
                  <span className="text-[#9E9A90] block">Party Size</span>
                  <span className="text-white font-medium text-sm">{submittedBooking.guests} Guests</span>
                </div>
                <div>
                  <span className="text-[#9E9A90] block">Date & Time</span>
                  <span className="text-white font-medium text-sm">{submittedBooking.date} at {submittedBooking.time}</span>
                </div>
                <div>
                  <span className="text-[#9E9A90] block">Atmosphere / Seating</span>
                  <span className="text-white font-medium text-sm">{submittedBooking.seating}</span>
                </div>
              </div>

              {submittedBooking.specialRequests && (
                <div className="pt-2 border-t border-[rgba(198,164,106,0.1)] text-xs">
                  <span className="text-[#9E9A90] block">Special Considerations</span>
                  <p className="text-[#D5CEBF] italic mt-0.5">"{submittedBooking.specialRequests}"</p>
                </div>
              )}
            </div>

            {/* Crucial Required Demo Disclaimer Box */}
            <div className="p-4 rounded bg-[#10100E]/70 border border-amber-500/30 text-xs text-amber-200/90 max-w-xl mx-auto mb-8 font-sans">
              ⚠️ <strong>DEMO RESERVATION CONFIRMATION:</strong> This reservation was created for presentation and demonstration purposes. No real table has been booked or payment processed.
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button
                onClick={handleDownloadCalendar}
                className="btn-gold !py-3 !px-6 text-xs tracking-widest flex items-center justify-center gap-2"
              >
                <Download size={14} /> Add to Calendar (.ics)
              </button>
              <button
                onClick={handleReset}
                className="btn-outline-gold !py-3 !px-6 text-xs tracking-widest"
              >
                Create Another Demo Booking
              </button>
              <button
                onClick={() => window.print()}
                className="btn-outline-gold !py-3 !px-6 text-xs tracking-widest"
              >
                Print Voucher
              </button>
            </div>
          </div>
        ) : (
          /* The Interactive Reservation Form */
          <form
            onSubmit={handleSubmit}
            className="bg-[#1B1A17] border border-[rgba(198,164,106,0.3)] rounded-xl p-6 sm:p-10 shadow-2xl space-y-6"
          >
            {/* Row 1: Guest Personal Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Full Name */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#D5CEBF] font-sans mb-2 flex items-center gap-1.5">
                  <User size={13} className="text-[#C6A46A]" /> Guest Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: '' });
                  }}
                  placeholder="Lord / Lady / Mr. / Ms."
                  className={`w-full bg-[#10100E] border rounded px-4 py-3 text-xs text-white placeholder-[#9E9A90]/60 focus:outline-none transition-colors ${
                    errors.name ? 'border-red-500' : 'border-[rgba(198,164,106,0.3)] focus:border-[#C6A46A]'
                  }`}
                />
                {errors.name && (
                  <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                    <AlertCircle size={11} /> {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#D5CEBF] font-sans mb-2 flex items-center gap-1.5">
                  <Mail size={13} className="text-[#C6A46A]" /> Email Address *
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: '' });
                  }}
                  placeholder="concierge@guest.com"
                  className={`w-full bg-[#10100E] border rounded px-4 py-3 text-xs text-white placeholder-[#9E9A90]/60 focus:outline-none transition-colors ${
                    errors.email ? 'border-red-500' : 'border-[rgba(198,164,106,0.3)] focus:border-[#C6A46A]'
                  }`}
                />
                {errors.email && (
                  <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                    <AlertCircle size={11} /> {errors.email}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#D5CEBF] font-sans mb-2 flex items-center gap-1.5">
                  <Phone size={13} className="text-[#C6A46A]" /> Telephone *
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => {
                    setFormData({ ...formData, phone: e.target.value });
                    if (errors.phone) setErrors({ ...errors, phone: '' });
                  }}
                  placeholder="+91 98765 00000"
                  className={`w-full bg-[#10100E] border rounded px-4 py-3 text-xs text-white placeholder-[#9E9A90]/60 focus:outline-none transition-colors ${
                    errors.phone ? 'border-red-500' : 'border-[rgba(198,164,106,0.3)] focus:border-[#C6A46A]'
                  }`}
                />
                {errors.phone && (
                  <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                    <AlertCircle size={11} /> {errors.phone}
                  </p>
                )}
              </div>
            </div>

            {/* Row 2: Date, Time & Guests */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Date */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#D5CEBF] font-sans mb-2 flex items-center gap-1.5">
                  <Calendar size={13} className="text-[#C6A46A]" /> Dining Date *
                </label>
                <input
                  type="date"
                  min={todayStr}
                  value={formData.date}
                  onChange={(e) => {
                    setFormData({ ...formData, date: e.target.value });
                    if (errors.date) setErrors({ ...errors, date: '' });
                  }}
                  className={`w-full bg-[#10100E] border rounded px-4 py-3 text-xs text-white focus:outline-none transition-colors ${
                    errors.date ? 'border-red-500' : 'border-[rgba(198,164,106,0.3)] focus:border-[#C6A46A]'
                  }`}
                />
                {errors.date && (
                  <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                    <AlertCircle size={11} /> {errors.date}
                  </p>
                )}
              </div>

              {/* Time Slots */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#D5CEBF] font-sans mb-2 flex items-center gap-1.5">
                  <Clock size={13} className="text-[#C6A46A]" /> Seating Time *
                </label>
                <select
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full bg-[#10100E] border border-[rgba(198,164,106,0.3)] focus:border-[#C6A46A] rounded px-4 py-3 text-xs text-white focus:outline-none transition-colors"
                >
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot} className="bg-[#10100E] text-white">
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              {/* Number of Guests */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#D5CEBF] font-sans mb-2 flex items-center gap-1.5">
                  <Users size={13} className="text-[#C6A46A]" /> Number of Guests *
                </label>
                <select
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                  className="w-full bg-[#10100E] border border-[rgba(198,164,106,0.3)] focus:border-[#C6A46A] rounded px-4 py-3 text-xs text-white focus:outline-none transition-colors"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((num) => (
                    <option key={num} value={num} className="bg-[#10100E] text-white">
                      {num} {num === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row 3: Seating Preference */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#D5CEBF] font-sans mb-2">
                Salon & Atmosphere Preference
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {seatingAreas.map((area) => (
                  <button
                    key={area}
                    type="button"
                    onClick={() => setFormData({ ...formData, seating: area })}
                    className={`p-3 rounded text-left text-xs transition-all border ${
                      formData.seating === area
                        ? 'bg-[#24221E] border-[#C6A46A] text-[#C6A46A] font-medium'
                        : 'bg-[#10100E] border-[rgba(198,164,106,0.2)] text-[#9E9A90] hover:text-white hover:border-[#C6A46A]/50'
                    }`}
                  >
                    {area}
                  </button>
                ))}
              </div>
            </div>

            {/* Row 4: Special Requests / Allergies */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#D5CEBF] font-sans mb-2 flex items-center gap-1.5">
                <MessageSquare size={13} className="text-[#C6A46A]" /> Dietary Notes, Celebration, or Specific Requests
              </label>
              <textarea
                rows={3}
                value={formData.specialRequests}
                onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                placeholder="Allergies, anniversaries, French wine preference, Chettinad spice level, or dish requests..."
                className="w-full bg-[#10100E] border border-[rgba(198,164,106,0.3)] focus:border-[#C6A46A] rounded px-4 py-3 text-xs text-white placeholder-[#9E9A90]/60 focus:outline-none transition-colors"
              />
            </div>

            {/* Submit Button with Magnet effect */}
            <div className="pt-4 text-center">
              <Magnet magnetStrength={0.2}>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-gold !py-4 !px-12 text-xs tracking-[0.25em] shadow-2xl w-full sm:w-auto"
                >
                  {isSubmitting ? 'Curating Table Voucher...' : 'Confirm Table Reservation'}
                </button>
              </Magnet>
              <p className="text-[11px] text-[#9E9A90] font-sans mt-3">
                Immediate simulated instant confirmation • No payment card needed for demo
              </p>
            </div>
          </form>
        )}
      </div>

      {/* History Modal */}
      {showHistoryModal && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setShowHistoryModal(false)}
        >
          <div
            className="bg-[#1B1A17] border border-[#C6A46A]/50 rounded-lg max-w-lg w-full p-6 shadow-2xl animate-scaleIn max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[rgba(198,164,106,0.2)] mb-4">
              <div className="flex items-center gap-2 text-white font-serif text-xl">
                <History size={18} className="text-[#C6A46A]" />
                <span>Recent Demo Bookings</span>
              </div>
              <button
                onClick={() => setShowHistoryModal(false)}
                className="text-[#9E9A90] hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-3">
              {recentBookings.map((b) => (
                <div
                  key={b.id || b.reference}
                  className="p-4 bg-[#10100E] rounded border border-[rgba(198,164,106,0.2)] text-xs font-sans space-y-1.5"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-serif text-[#C6A46A] font-semibold text-sm">
                      {b.reference}
                    </span>
                    <span className="text-[10px] text-[#9E9A90]">
                      {b.formattedCreatedDate || 'Demo Booking'}
                    </span>
                  </div>
                  <div className="text-white">
                    <strong>{b.name}</strong> • {b.guests} Guests • {b.seating}
                  </div>
                  <div className="text-[#D5CEBF] text-[11px]">
                    Date: {b.date} at {b.time}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 mt-4 border-t border-[rgba(198,164,106,0.2)] flex justify-end">
              <button
                onClick={() => setShowHistoryModal(false)}
                className="btn-outline-gold !py-2 !px-4 text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
