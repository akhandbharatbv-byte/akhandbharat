import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/app/components/FloatingWhatsApp';
import ShopPageClient from '@/app/shop/components/ShopPageClient';

export default function ShopPage() {
  return (
    <div className="min-h-screen bg-background lang-hi">
      <Header />
      <main>
        <ShopPageClient />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}