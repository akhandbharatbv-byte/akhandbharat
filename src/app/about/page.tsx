import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/app/components/FloatingWhatsApp';
import AboutPageContent from '@/app/about/components/AboutPageContent';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background lang-hi">
      <Header />
      <main>
        <AboutPageContent />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}