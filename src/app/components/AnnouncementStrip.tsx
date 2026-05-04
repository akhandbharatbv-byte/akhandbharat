import React from 'react';

export default function AnnouncementStrip() {
  return (
    <div className="bg-primary w-full py-5 px-4 sm:px-6 text-center">
      <div className="max-w-5xl mx-auto">
        <p className="font-display text-white text-sm sm:text-base md:text-lg font-bold leading-snug mb-2 tracking-wide">
          <span className="hi-text">
            प्रज्जवल गंगोत्री सामाजिक सेवा समिति (रजिस्टर्ड) का प्रस्तावित विश्वविद्यालय
          </span>
          <span className="en-text">
            Proposed University of Prajjaval Gangotri Samajik Seva Samiti (Registered)
          </span>
        </p>
        <p className="font-sans text-white/85 text-xs sm:text-sm">
          <span className="hi-text">
            इस विश्वविद्यालय का एक मुखपत्र राष्ट्रीय मासिक जंतर मंतर टाइम्स है
          </span>
          <span className="en-text">
            The official mouthpiece of this university is the national monthly Jantar Mantar Times
          </span>
        </p>
      </div>
    </div>
  );
}