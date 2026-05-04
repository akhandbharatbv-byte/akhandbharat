'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';


export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState<'hi' | 'en'>('hi');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const body = document.body;
    body?.classList?.toggle('lang-english', lang === 'en');
  }, [lang]);

  const navLinks = [
    { hi: 'होम', en: 'Home', href: '/' },
    { hi: 'परिचय', en: 'About', href: '/about' },
    { hi: 'सर्टिफिकेट कोर्स', en: 'Certificate', href: '/certificate' },
    { hi: 'धर्म स्थल', en: 'Dharmasthal', href: '/dharmasthal' },
    { hi: 'कुलदेवता-कुलदेवी', en: 'Kuldevta', href: '/kuldevta' },
    { hi: 'शिला कार्ड', en: 'Shila Card', href: '/adhaar-shila' },
    { hi: 'वेद & पुराण', en: 'Vedas & Puranas', href: '/#grantha' },
    { hi: 'भागवत गीता', en: 'Bhagavat Gita', href: '/#services' },
    { hi: 'संपर्क', en: 'Contact', href: '/#contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white border-b-2 border-primary transition-shadow duration-300 ${
        scrolled ? 'shadow-md' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <div className="relative flex-shrink-0">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-primary">
                <img
                  src="/assets/images/WhatsApp_Image_2026-05-04_at_12.10.52_AM-removebg-preview-1777836575789.png"
                  alt="Akhand Bharat Adhyatmik Vishvavidhyalay Logo"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="hidden sm:block">
              <div className="font-display text-xs sm:text-sm font-bold text-foreground leading-tight tracking-wide">
                Akhand Bharat
              </div>
              <div className="font-display text-[9px] sm:text-[10px] text-primary leading-tight tracking-wider">
                ज्ञान • धर्म • संस्कृति
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks?.map((link) => (
              <Link
                key={link?.href}
                href={link?.href}
                className="font-sans text-sm font-medium text-foreground hover:text-primary transition-colors duration-200 relative group"
              >
                <span className="hi-text">{link?.hi}</span>
                <span className="en-text">{link?.en}</span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === 'hi' ? 'en' : 'hi')}
              className="flex items-center bg-secondary border border-primary rounded-full px-3 py-1 text-xs font-bold text-primary hover:bg-primary hover:text-white transition-all duration-200"
              aria-label="Toggle Language"
            >
              <span className={`lang-hi px-2 py-0.5 rounded-full transition-all ${lang === 'hi' ? 'bg-primary text-white' : ''}`}>हिंदी</span>
              <span className="mx-0.5 text-primary/40">/</span>
              <span className={`lang-en px-2 py-0.5 rounded-full transition-all ${lang === 'en' ? 'bg-primary text-white' : ''}`}>English</span>
            </button>

            {/* CTA Button */}
            <Link
              href="/#contact"
              className="hidden sm:inline-flex items-center bg-primary text-white px-3 sm:px-5 py-2 sm:py-2.5 font-display text-xs sm:text-sm font-semibold tracking-wide hover:bg-orange-700 transition-all duration-300 rounded-sm"
            >
              <span className="hi-text">जुड़िये हमसे</span>
              <span className="en-text">Join Us</span>
            </Link>

            {/* Hamburger */}
            <button
              className="lg:hidden p-2 text-foreground hover:text-primary transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      <div
        className={`lg:hidden bg-white border-t border-border overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 py-4 space-y-1">
          {navLinks?.map((link) => (
            <Link
              key={link?.href}
              href={link?.href}
              onClick={() => setMenuOpen(false)}
              className="block px-3 py-2.5 font-sans text-sm font-medium text-foreground hover:text-primary hover:bg-secondary rounded transition-colors"
            >
              <span className="hi-text">{link?.hi}</span>
              <span className="en-text">{link?.en}</span>
            </Link>
          ))}
          <div className="pt-2 border-t border-border">
            <Link
              href="/#contact"
              onClick={() => setMenuOpen(false)}
              className="block w-full text-center bg-primary text-white px-5 py-3 font-display text-sm font-semibold tracking-wide hover:bg-orange-700 transition-all duration-300 rounded-sm mt-2"
            >
              <span className="hi-text">जुड़िये हमसे</span>
              <span className="en-text">Join Us</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}