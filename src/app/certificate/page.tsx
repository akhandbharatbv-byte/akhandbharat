import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/app/components/FloatingWhatsApp';

const WA = 'https://wa.me/919111901910';

const courses = [
  {
    icon: '🎵',
    name: 'भजन-कीर्तन प्रमाण पत्र',
    duration: '3 माह',
    desc: 'भजन गायन, कीर्तन विधि एवं संगीत परंपरा का प्रशिक्षण।',
  },
  {
    icon: '🪔',
    name: 'पूजन विधि प्रमाण पत्र',
    duration: '2 माह',
    desc: 'पूजन की विधि, मंत्र, सामग्री तथा शुद्ध आचार-विधि का सरल प्रशिक्षण।',
  },
  {
    icon: '🚩',
    name: 'कावड़ यात्री प्रमाण पत्र',
    duration: '1 माह',
    desc: 'कावड़ यात्रा की परंपरा, नियम, साधना एवं सेवा-भाव का मार्गदर्शन।',
  },
  {
    icon: '🙏',
    name: 'राम नाम लेखन प्रमाण पत्र',
    duration: '2 माह',
    desc: 'राम नाम लेखन की साधना, नियम और आध्यात्मिक लाभ का अभ्यास।',
  },
  {
    icon: '📖',
    name: 'प्रवचन कला प्रमाण पत्र',
    duration: '4 माह',
    desc: 'प्रवचन की संरचना, वाणी-प्रशिक्षण और शास्त्रीय संदर्भों सहित प्रस्तुति।',
  },
  {
    icon: '📚',
    name: 'शास्त्र अध्ययन प्रमाण पत्र',
    duration: '6 माह',
    desc: 'वेद, उपनिषद, पुराण और शास्त्रों का व्यवस्थित एवं सरल अध्ययन।',
  },
];

function waLink(courseName: string) {
  const text = `Certificate Course mein registration karna chahta hoon: ${courseName}`;
  return `${WA}?text=${encodeURIComponent(text)}`;
}

export default function CertificatePage() {
  return (
    <div className="min-h-screen bg-background lang-hi">
      <Header />
      <main>
        <section className="py-16 sm:py-20 bg-[#FFF8F2] px-4 sm:px-6 lg:px-8 section-fade">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="h-px w-10 bg-primary" />
                <span className="font-sans text-xs font-bold tracking-[0.2em] uppercase text-primary">
                  <span className="hi-text">कोर्स</span>
                  <span className="en-text">Courses</span>
                </span>
                <span className="h-px w-10 bg-primary" />
              </div>
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-wide">
                सर्टिफिकेट कोर्स
              </h1>
              <p className="mt-3 font-sans text-sm text-muted-foreground max-w-xl mx-auto">
                आध्यात्मिक शिक्षा के प्रमाणित पाठ्यक्रम
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((c) => (
                <div
                  key={c.name}
                  className="bg-white border border-border rounded-sm p-6 hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
                  style={{ borderTop: '3px solid #E86100' }}
                >
                  <div className="absolute inset-0 bg-[#FFF8F2] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative z-10">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="text-4xl">{c.icon}</div>
                      <span className="shrink-0 rounded-full bg-primary text-white px-3 py-1 text-[11px] font-display font-bold tracking-wide">
                        {c.duration}
                      </span>
                    </div>
                    <h3 className="font-display text-base sm:text-lg font-bold text-foreground mb-2 tracking-wide group-hover:text-primary transition-colors">
                      {c.name}
                    </h3>
                    <p className="font-sans text-sm text-muted-foreground leading-relaxed mb-5">
                      {c.desc}
                    </p>
                    <a
                      href={waLink(c.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full bg-primary text-white px-5 py-3 font-display text-xs font-bold tracking-wide hover:bg-orange-700 transition-all duration-300 rounded-sm shadow-lg shadow-primary/10"
                    >
                      अभी पंजीकरण करें
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-primary border border-primary/30 px-7 py-3 font-display text-sm font-bold tracking-wide hover:bg-[#FFF8F2] transition-all duration-300 rounded-sm shadow-lg"
              >
                सामान्य जानकारी हेतु WhatsApp करें
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

