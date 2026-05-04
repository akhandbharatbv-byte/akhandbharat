'use client';

import React, { useEffect, useState } from 'react';

const CURRENT = 5247;
const TARGET = 10000000;

function formatIndianNumber(n: number) {
  return n.toLocaleString('en-IN');
}

export default function MemberGoalSection() {
  const [animatedCount, setAnimatedCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1400;
    const startTime = performance.now();

    const step = (time: number) => {
      const progress = Math.min(1, (time - startTime) / duration);
      const current = Math.floor(progress * CURRENT);
      setAnimatedCount(current);
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, []);

  const size = 200;
  const stroke = 12;
  const radius = (size - stroke) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(1, Math.max(0, CURRENT / TARGET));
  const dashOffset = circumference * (1 - progress);

  return (
    <section className="bg-[#FFF8F2] text-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-wide mb-2">
          १ करोड़ सक्रिय सदस्य लक्ष्य
        </h2>
        <p className="font-display text-sm sm:text-base font-semibold text-primary tracking-wide mb-8">
          संस्थापक सदस्य बनें — मात्र ₹55.55 शुल्क
        </p>

        <div className="flex justify-center mb-8">
          <div className="relative w-[200px] h-[200px]">
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="block">
              <circle cx={cx} cy={cy} r={radius} fill="transparent" stroke="#e5e7eb" strokeWidth={stroke} />
              <circle
                cx={cx}
                cy={cy}
                r={radius}
                fill="transparent"
                stroke="#E86100"
                strokeWidth={stroke}
                strokeLinecap="round"
                strokeDasharray={`${circumference} ${circumference}`}
                strokeDashoffset={dashOffset}
                transform={`rotate(-90 ${cx} ${cy})`}
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-none">
                {formatIndianNumber(animatedCount)}
              </div>
              <div className="mt-1 font-sans text-sm text-muted-foreground">/ 1,00,00,000</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-8">
          <div className="bg-white border border-border rounded-sm p-5" style={{ borderTop: '3px solid #E86100' }}>
            <div className="font-display text-xl sm:text-2xl font-bold text-primary">{formatIndianNumber(animatedCount)}</div>
            <div className="font-display text-xs sm:text-sm font-semibold text-foreground tracking-wide mt-1">पूर्ण हुए</div>
          </div>
          <div className="bg-white border border-border rounded-sm p-5" style={{ borderTop: '3px solid #d1d5db' }}>
            <div className="font-display text-xl sm:text-2xl font-bold text-foreground">99,94,753</div>
            <div className="font-display text-xs sm:text-sm font-semibold text-foreground tracking-wide mt-1">शेष</div>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-primary text-white px-7 py-3 font-display text-sm font-bold tracking-wide hover:bg-orange-700 transition-all duration-300 rounded-sm shadow-lg shadow-primary/20"
          >
            संस्थापक सदस्य बनें
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-2 bg-white text-primary border border-primary/30 px-7 py-3 font-display text-sm font-bold tracking-wide hover:bg-[#FFF8F2] transition-all duration-300 rounded-sm shadow-lg"
          >
            अधिक जानें
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

