import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-20 bg-[#FFF8F2] px-4 sm:px-6 lg:px-8 section-fade">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* LEFT: Orange gradient box with OM + Akhand Bharat map image */}
          <div className="relative rounded-sm overflow-hidden min-h-[320px] sm:min-h-[400px] flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #E86100 0%, #C85000 40%, #FF8C00 100%)',
            }}
          >
            {/* Akhand Bharat map image — faint background */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <Image
                src="/assets/images/Akhand_Bharat-removebg-preview-1777837187582.png"
                alt="Akhand Bharat Map"
                width={320}
                height={400}
                className="h-full w-auto object-contain"
                style={{ opacity: 0.25, filter: 'brightness(10)' }}
              />
            </div>
            {/* Large OM */}
            <div className="relative z-10 text-center px-8">
              <div className="text-7xl sm:text-8xl lg:text-9xl font-display text-white leading-none mb-4" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>
                ॐ
              </div>
              <p className="font-display text-white/90 text-sm sm:text-base font-medium tracking-widest">
                <span className="hi-text">सनातन धर्म • वैदिक ज्ञान</span>
                <span className="en-text">Sanatan Dharma • Vedic Knowledge</span>
              </p>
            </div>
          </div>

          {/* RIGHT: Text content */}
          <div>
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-primary" />
              <span className="font-sans text-xs font-bold tracking-[0.2em] uppercase text-primary">
                <span className="hi-text">संस्थान के बारे में</span>
                <span className="en-text">About the Institution</span>
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-primary mb-6 tracking-wide leading-tight">
              <span className="hi-text">हमारा परिचय</span>
              <span className="en-text">Our Introduction</span>
            </h2>

            <div className="space-y-4 mb-8">
              <p className="font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
                <span className="hi-text">
                  अखण्ड भारत आध्यात्मिक विश्वविद्यालय, प्रज्जवल गंगोत्री सामाजिक सेवा समिति (रजिस्टर्ड) का एक पवित्र शैक्षणिक प्रयास है। हमारा उद्देश्य सनातन धर्म के प्राचीन ज्ञान को आधुनिक पीढ़ी तक पहुँचाना है।
                </span>
                <span className="en-text">
                  Akhand Bharat Adhyatmik Vishvavidhyalay is a sacred educational endeavor of Prajjaval Gangotri Samajik Seva Samiti (Registered). Our purpose is to bring the ancient knowledge of Sanatan Dharma to the modern generation.
                </span>
              </p>
              <p className="font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
                <span className="hi-text">
                  हम वेद, पुराण, उपनिषद, भागवत गीता और अन्य शास्त्रों के माध्यम से भारतीय संस्कृति की जड़ों को मजबूत करने का कार्य कर रहे हैं। हमारी शिक्षण पद्धति पूर्णतः प्रामाणिक और परम्परागत है।
                </span>
                <span className="en-text">
                  Through Vedas, Puranas, Upanishads, Bhagavat Gita and other scriptures, we are working to strengthen the roots of Indian culture. Our teaching methodology is completely authentic and traditional.
                </span>
              </p>
              <p className="font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
                <span className="hi-text">
                  राष्ट्रीय मासिक पत्रिका "जंतर मंतर टाइम्स" हमारा मुखपत्र है जो सनातन धर्म और भारतीय संस्कृति की जागरूकता फैलाने में महत्वपूर्ण भूमिका निभाता है।
                </span>
                <span className="en-text">
                  National monthly magazine "Jantar Mantar Times" is our mouthpiece that plays an important role in spreading awareness of Sanatan Dharma and Indian culture.
                </span>
              </p>
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 font-display text-sm font-semibold tracking-wide hover:bg-orange-700 transition-all duration-300 rounded-sm shadow-lg shadow-primary/20"
            >
              <span className="hi-text">और जानिये</span>
              <span className="en-text">Know More</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}