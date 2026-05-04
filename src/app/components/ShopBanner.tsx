import React from 'react';
import Link from 'next/link';

export default function ShopBanner() {
  return (
    <div className="bg-primary py-10 sm:py-14 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute right-0 top-0 h-full w-1/2 flex items-center justify-end pr-8">
          <span className="font-display text-white" style={{ fontSize: '12rem', opacity: 0.15 }}>ॐ</span>
        </div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10 text-center">
        <div className="inline-flex items-center gap-3 mb-4">
          <span className="h-px w-8 bg-white/50" />
          <span className="font-sans text-xs font-bold tracking-[0.2em] uppercase text-white/80">
            <span className="hi-text">पवित्र ग्रंथ भंडार</span>
            <span className="en-text">Sacred Books Store</span>
          </span>
          <span className="h-px w-8 bg-white/50" />
        </div>
        <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-wide mb-3">
          <span className="hi-text">ग्रंथ भंडार — पवित्र पुस्तकें और आध्यात्मिक वस्तुएँ</span>
          <span className="en-text">Book Store — Sacred Books & Spiritual Items</span>
        </h2>
        <p className="font-sans text-white/80 text-sm sm:text-base mb-6 max-w-xl mx-auto">
          <span className="hi-text">प्रामाणिक धार्मिक ग्रंथ, पूजा सामग्री और आध्यात्मिक वस्तुएँ सीधे आपके घर तक</span>
          <span className="en-text">Authentic religious texts, puja items and spiritual objects delivered directly to your home</span>
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 bg-white text-primary px-7 py-3 font-display text-sm font-bold tracking-wide hover:bg-[#FFF8F2] transition-all duration-300 rounded-sm shadow-lg"
        >
          <span className="hi-text">शॉप में जाएँ</span>
          <span className="en-text">Go to Shop</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}