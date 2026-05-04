import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[92vh] bg-white overflow-hidden flex items-center">
      {/* Dot pattern full background */}
      <div className="absolute inset-0 dot-pattern pointer-events-none" />

      {/* Akhand Bharat Map Image — right side */}
      <div className="absolute right-0 top-0 h-full w-[55%] md:w-[52%] flex items-center justify-end pointer-events-none select-none">
        <div className="relative h-[85%] w-auto flex items-center justify-end">
          <Image
            src="/assets/images/Akhand_Bharat-removebg-preview-1777837187582.png"
            alt="Akhand Bharat Map"
            width={480}
            height={600}
            className="h-full w-auto object-contain"
            style={{ opacity: 1 }}
            priority
          />
        </div>
      </div>

      {/* Left white gradient fade overlay */}
      <div
        className="absolute inset-y-0 left-0 w-[60%] pointer-events-none"
        style={{
          background: 'linear-gradient(to right, rgba(255,255,255,1) 0%, rgba(255,255,255,1) 52%, rgba(255,255,255,0.7) 75%, rgba(255,255,255,0) 100%)',
        }}
      />

      {/* Hero content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 sm:py-20 lg:py-24">
        <div className="max-w-xl lg:max-w-2xl">
          {/* OM Symbol */}
          <div className="text-5xl sm:text-6xl lg:text-7xl font-display text-primary mb-4 om-glow leading-none">
            ॐ
          </div>

          {/* Tag line */}
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-primary" />
            <span className="font-sans text-xs sm:text-sm font-bold tracking-[0.25em] uppercase text-primary">
              <span className="hi-text">सनातन धर्म का प्रकाश</span>
              <span className="en-text">Light of Sanatan Dharma</span>
            </span>
            <span className="h-px w-8 bg-primary" />
          </div>

          {/* Main H1 */}
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-3 tracking-wide">
            <span className="hi-text">अखण्ड भारत<br />आध्यात्मिक विश्वविद्यालय</span>
            <span className="en-text">Akhand Bharat<br />Adhyatmik Vishvavidhyalay</span>
          </h1>

          {/* English subtitle */}
          <p className="font-display text-base sm:text-lg text-primary font-medium mb-5 tracking-wider">
            <span className="hi-text">Akhand Bharat Adhyatmik Vishvavidhyalay</span>
            <span className="en-text">अखण्ड भारत आध्यात्मिक विश्वविद्यालय</span>
          </p>

          {/* Description */}
          <p className="font-sans text-sm sm:text-base text-muted-foreground leading-relaxed mb-8 max-w-lg">
            <span className="hi-text">
              वैदिक ज्ञान, भागवत गीता और सनातन धर्म के शास्त्रों के माध्यम से भारतीय संस्कृति की अमर ज्योति को जन-जन तक पहुँचाने का एक पवित्र प्रयास।
            </span>
            <span className="en-text">
              A sacred endeavor to spread the eternal flame of Indian culture through Vedic knowledge, Bhagavat Gita and the scriptures of Sanatan Dharma to every soul.
            </span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-3 sm:gap-4">
            <Link
              href="/about"
              className="inline-flex items-center bg-primary text-white px-6 py-3 font-display text-sm font-semibold tracking-wide hover:bg-orange-700 transition-all duration-300 rounded-sm shadow-lg shadow-primary/30"
            >
              <span className="hi-text">हमारे बारे में</span>
              <span className="en-text">About Us</span>
            </Link>
            <Link
              href="/#grantha"
              className="inline-flex items-center border-2 border-primary text-primary px-6 py-3 font-display text-sm font-semibold tracking-wide hover:bg-primary hover:text-white transition-all duration-300 rounded-sm"
            >
              <span className="hi-text">ज्ञान प्राप्त करें</span>
              <span className="en-text">Seek Knowledge</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}