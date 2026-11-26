// Phase 2 Decoupled Reservation Service Layer
// Pre-architected to seamlessly swap localStorage persistence for Express/MongoDB REST endpoints (POST /api/reservations)

const STORAGE_KEY = 'maison_demo_reservations_v1';

export const reservationService = {
  /**
   * Creates a new simulated reservation and stores it in localStorage.
   * In Phase 2: return fetch('/api/reservations', { method: 'POST', body: JSON.stringify(bookingData) })
   */
  async createReservation(bookingData) {
    const reference = `MSN-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newReservation = {
      ...bookingData,
      id: `res-${Date.now()}`,
      reference,
      createdAt: new Date().toISOString(),
      formattedCreatedDate: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
      isSimulated: true
    };

    try {
      const existing = this.getRecentReservations();
      const updated = [newReservation, ...existing].slice(0, 10); // Keep last 10
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.warn('LocalStorage unavailable for reservation caching:', e);
    }

    return Promise.resolve(newReservation);
  },

  /**
   * Retrieves saved simulated reservations from localStorage
   */
  getRecentReservations() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  /**
   * Retrieves a specific reservation by its unique reference code
   */
  async getReservationByReference(reference) {
    const list = this.getRecentReservations();
    const match = list.find((item) => item.reference.toUpperCase() === reference.toUpperCase());
    return Promise.resolve(match || null);
  },

  /**
   * Generates standard iCalendar (.ics) format file string for download
   */
  generateIcsContent(booking) {
    const dateFormatted = booking.date.replace(/-/g, '');
    const title = `MAISON Fine Dining Reservation (${booking.reference})`;
    const description = `Guest: ${booking.name}\\nParty Size: ${booking.guests} Guests\\nAtmosphere: ${booking.seating}\\nReference: ${booking.reference}\\nAddress: The Pavilion Boulevard, Bandra West, Mumbai`;
    const location = 'MAISON Haute Gastronomie, Mumbai';

    return [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//MAISON//Dining Reservation//EN',
      'BEGIN:VEVENT',
      `UID:${booking.reference}@maison-dining.com`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
      `DTSTART;VALUE=DATE:${dateFormatted}`,
      `SUMMARY:${title}`,
      `DESCRIPTION:${description}`,
      `LOCATION:${location}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
  },

  /**
   * Triggers browser download of the generated .ics file
   */
  downloadCalendarInvite(booking) {
    const icsContent = this.generateIcsContent(booking);
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `MAISON-Reservation-${booking.reference}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};
