import React from 'react';

const services = [
  {
    icon: '📖',
    hi: 'वैदिक अध्ययन',
    en: 'Vedic Studies',
    descHi: 'ऋग्वेद, सामवेद, यजुर्वेद, अथर्ववेद का गहन अध्ययन और व्याख्या।',
    descEn: 'In-depth study and interpretation of Rigveda, Samaveda, Yajurveda, Atharvaveda.',
  },
  {
    icon: '🌸',
    hi: 'भागवत गीता प्रवचन',
    en: 'Bhagavat Gita Discourse',
    descHi: '18 अध्यायों का सरल एवं व्यावहारिक विवेचन। जीवन के हर पहलू का मार्गदर्शन।',
    descEn: 'Simple and practical exposition of all 18 chapters. Guidance for every aspect of life.',
  },
  {
    icon: '🪷',
    hi: 'पुराण कथा',
    en: 'Purana Katha',
    descHi: '18 महापुराणों की कथाएं, उनका महत्व और आधुनिक जीवन में प्रासंगिकता।',
    descEn: '18 Mahapuranas, their significance and relevance in modern life.',
  },
  {
    icon: '🧘',
    hi: 'ध्यान एवं योग',
    en: 'Meditation & Yoga',
    descHi: 'पतञ्जलि योगसूत्र आधारित शिक्षा। मन की शांति और आत्मा की उन्नति।',
    descEn: 'Education based on Patanjali Yogasutra. Peace of mind and elevation of the soul.',
  },
  {
    icon: '🏛️',
    hi: 'संस्थान परिचय',
    en: 'Institution Introduction',
    descHi: 'विश्वविद्यालय के उद्देश्य, दृष्टि, और भविष्य की योजनाओं की जानकारी।',
    descEn: 'Information about the university\'s objectives, vision, and future plans.',
  },
  {
    icon: '🎉',
    hi: 'उत्सव & कार्यक्रम',
    en: 'Festivals & Events',
    descHi: 'धार्मिक आयोजनों, पर्वों और विशेष कार्यक्रमों की जानकारी एवं सहभागिता।',
    descEn: 'Information and participation in religious events, festivals and special programs.',
  },
  {
    icon: '📕',
    hi: 'रामायण, महाभारत एवं मनुस्मृति अध्ययन',
    en: 'Ramayan, Mahabharat & Manusmriti Adhyayan',
    descHi: 'महर्षि वाल्मीकि रचित रामायण, महर्षि व्यास रचित महाभारत तथा मनुस्मृति का गहन एवं सरल अध्ययन।',
    descEn: 'In-depth study of Ramayan, Mahabharat and Manusmriti in simple language.',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 sm:py-20 bg-white px-4 sm:px-6 lg:px-8 section-fade">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-px w-10 bg-primary" />
            <span className="font-sans text-xs font-bold tracking-[0.2em] uppercase text-primary">
              <span className="hi-text">हमारी सेवाएं</span>
              <span className="en-text">Our Services</span>
            </span>
            <span className="h-px w-10 bg-primary" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-wide">
            <span className="hi-text">आध्यात्मिक सेवा क्षेत्र</span>
            <span className="en-text">Spiritual Service Areas</span>
          </h2>
        </div>

        {/* 6-card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services?.map((svc, i) => (
            <div
              key={i}
              className="bg-white border border-border rounded-sm p-6 hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
              style={{ borderTop: '3px solid #E86100' }}
            >
              {/* Subtle bg on hover */}
              <div className="absolute inset-0 bg-[#FFF8F2] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className="text-3xl mb-4">{svc?.icon}</div>
                <h3 className="font-display text-base sm:text-lg font-bold text-foreground mb-3 tracking-wide group-hover:text-primary transition-colors">
                  <span className="hi-text">{svc?.hi}</span>
                  <span className="en-text">{svc?.en}</span>
                </h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                  <span className="hi-text">{svc?.descHi}</span>
                  <span className="en-text">{svc?.descEn}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}