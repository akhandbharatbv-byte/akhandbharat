import React from 'react';

const stats = [
  { hi: '5000+ सदस्य', en: '5000+ Members', icon: '🙏' },
  { hi: '50+ शास्त्रीय ग्रंथ', en: '50+ Classical Texts', icon: '📚' },
  { hi: '100% प्रामाणिक ज्ञान', en: '100% Authentic Knowledge', icon: '✨' },
  { hi: 'अखिल भारत उपलब्धता', en: 'Pan India Availability', icon: '🇮🇳' },
];

export default function TrustBar() {
  return (
    <div className="bg-[#FFF8F2] border-b border-border py-5 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats?.map((stat, i) => (
            <div key={i} className="flex items-center gap-2 sm:gap-3 justify-center">
              <span className="text-xl sm:text-2xl">{stat?.icon}</span>
              <span className="font-display text-xs sm:text-sm font-semibold text-foreground tracking-wide">
                <span className="hi-text">{stat?.hi}</span>
                <span className="en-text">{stat?.en}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}