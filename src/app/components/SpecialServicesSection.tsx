import React from 'react';
import Link from 'next/link';

const cards = [
  {
    icon: '🎓',
    title: 'सर्टिफिकेट कोर्स',
    text: 'भजन, पूजन, प्रवचन के प्रमाणित पाठ्यक्रम',
    href: '/certificate',
  },
  {
    icon: '🛕',
    title: 'धर्म स्थल',
    text: 'अखंड भारत व भारत के पवित्र हिंदू तीर्थ स्थल',
    href: '/dharmasthal',
  },
  {
    icon: '🙏',
    title: 'कुलदेवता / कुलदेवी',
    text: 'अपने कुल के आराध्य देव की जानकारी संरक्षित करें',
    href: '/kuldevta',
  },
  {
    icon: '📜',
    title: 'प्राचीन आधार शिला कार्ड',
    text: 'अपनी ७ पीढ़ियों व गोत्र की विरासत डिजिटल रूप में',
    href: '/adhaar-shila',
  },
];

export default function SpecialServicesSection() {
  return (
    <section className="py-16 sm:py-20 bg-[#FFF8F2] px-4 sm:px-6 lg:px-8 section-fade">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-px w-10 bg-primary" />
            <span className="font-sans text-xs font-bold tracking-[0.2em] uppercase text-primary">
              विशेष
            </span>
            <span className="h-px w-10 bg-primary" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-wide">
            विशेष सेवाएँ एवं पृष्ठ
          </h2>
          <p className="mt-3 font-sans text-sm text-muted-foreground max-w-xl mx-auto">
            हमारी अनूठी आध्यात्मिक पहल
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {cards.map((c) => (
            <div
              key={c.href}
              className="bg-white border border-border rounded-sm p-5 sm:p-6 hover:shadow-xl transition-all duration-300 group relative overflow-hidden text-center flex flex-col"
              style={{ borderTop: '3px solid #E86100' }}
            >
              <div className="absolute inset-0 bg-[#FFF8F2] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10 flex flex-col flex-1">
                <div className="text-3xl sm:text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {c.icon}
                </div>
                <h3 className="font-display text-xs sm:text-sm font-bold text-foreground group-hover:text-primary transition-colors tracking-wide mb-2">
                  {c.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                  {c.text}
                </p>
                <Link
                  href={c.href}
                  className="inline-flex items-center justify-center gap-2 bg-primary text-white px-4 py-2.5 font-display text-xs font-bold tracking-wide hover:bg-orange-700 transition-all duration-300 rounded-sm shadow-lg shadow-primary/10"
                >
                  देखें →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

