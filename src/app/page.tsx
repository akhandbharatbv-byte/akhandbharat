import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import AnnouncementStrip from '@/app/components/AnnouncementStrip';
import MemberGoalSection from '@/app/components/MemberGoalSection';
import TrustBar from '@/app/components/TrustBar';
import ServicesSection from '@/app/components/ServicesSection';
import JoinPathsSection from '@/app/components/JoinPathsSection';
import AboutSection from '@/app/components/AboutSection';
import GrантhaSection from '@/app/components/GrантhaSection';
import ShopBanner from '@/app/components/ShopBanner';
import SpecialServicesSection from '@/app/components/SpecialServicesSection';
import TestimonialsSection from '@/app/components/TestimonialsSection';
import ContactSection from '@/app/components/ContactSection';
import FloatingWhatsApp from '@/app/components/FloatingWhatsApp';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background lang-hi">
      <Header />
      <main>
        <HeroSection />
        <AnnouncementStrip />
        <MemberGoalSection />
        <TrustBar />
        <ServicesSection />
        <JoinPathsSection />
        <AboutSection />
        <GrантhaSection />
        <ShopBanner />
        <SpecialServicesSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}