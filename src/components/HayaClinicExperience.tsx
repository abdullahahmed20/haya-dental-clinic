'use client';

import React, { useState } from 'react';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { SmoothScrollProvider } from '@/components/layout/SmoothScrollProvider';
import { Navbar } from '@/components/layout/Navbar';
import { HeroSection } from '@/components/sections/HeroSection';
import { PromoShowcaseSection } from '@/components/sections/PromoShowcaseSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { SmileTransformationSection } from '@/components/sections/SmileTransformationSection';
import { WhyChooseSection } from '@/components/sections/WhyChooseSection';
import { TeamSection } from '@/components/sections/TeamSection';
import { GallerySection } from '@/components/sections/GallerySection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { BookingSection } from '@/components/sections/BookingSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { Footer } from '@/components/layout/Footer';
import { DENTAL_SERVICES } from '@/data/clinic';

export function HayaClinicExperience() {
  const [selectedTreatment, setSelectedTreatment] = useState(DENTAL_SERVICES[0].title);

  return (
    <SmoothScrollProvider>
      <LoadingScreen />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <PromoShowcaseSection />
        <AboutSection />
        <ServicesSection onSelectTreatmentForBooking={setSelectedTreatment} />
        <SmileTransformationSection />
        <WhyChooseSection />
        <TeamSection />
        <GallerySection />
        <TestimonialsSection />
        <BookingSection preselectedTreatment={selectedTreatment} />
        <ContactSection />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
