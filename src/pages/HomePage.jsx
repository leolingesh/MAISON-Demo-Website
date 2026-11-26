import React from 'react';
import HeroSection from '../components/home/HeroSection';
import StoryPreview from '../components/home/StoryPreview';
import SignatureDishesSection from '../components/home/SignatureDishesSection';
import MenuSection from '../components/menu/MenuSection';
import GalleryPreview from '../components/home/GalleryPreview';
import TestimonialsSection from '../components/home/TestimonialsSection';
import ReservationSection from '../components/reservation/ReservationSection';
import LocationSection from '../components/home/LocationSection';

export default function HomePage() {
  return (
    <main className="bg-[#10100E] min-h-screen">
      <HeroSection />
      <StoryPreview />
      <SignatureDishesSection />
      <MenuSection showHeader={true} limit={6} />
      <GalleryPreview />
      <TestimonialsSection />
      <ReservationSection />
      <LocationSection />
    </main>
  );
}
