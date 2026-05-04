import React from 'react';

const paths = [
  {
    icon: '🤝',
    hi: 'शुभचिंतक',
    en: 'Well-wisher',
    descHi: 'संस्था के प्रति सद्भावना रखें, प्रचार में सहयोग।',
    descEn: 'Keep goodwill for the institution and help in outreach.',
    badgeHi: 'निःशुल्क',
    badgeEn: 'Free',
    badgeStyle: 'bg-[#FFF8F2] text-primary border border-primary/20',
  },
  {
    icon: '🙌',
    hi: 'समर्थक',
    en: 'Supporter',
    descHi: 'धन, समय या संसाधनों से संस्था की सहायता करें।',
    descEn: 'Support the institution with money, time, or resources.',
    badgeHi: '₹55.55 वार्षिक',
    badgeEn: '₹55.55 / year',
    badgeStyle: 'bg-primary text-white',
  },
  {
    icon: '💪',
    hi: 'कार्यकर्ता',
    en: 'Volunteer',
    descHi: 'सक्रिय रूप से कार्यक्रमों व आयोजनों में भाग लें।',
    descEn: 'Actively participate in programs and events.',
    badgeHi: '₹55.55 वार्षिक',
    badgeEn: '₹55.55 / year',
    badgeStyle: 'bg-primary text-white',
  },
  {
    icon: '🏛️',
    hi: 'सक्रिय पदाधिकारी',
    en: 'Office Bearer',
    descHi: 'संस्था में किसी पद पर कार्य करें, नेतृत्व करें।',
    descEn: 'Serve in an institutional role and lead.',
    badgeHi: 'आमंत्रण द्वारा',
    badgeEn: 'By invitation',
    badgeStyle: 'bg-[#1A1A1A] text-white',
  },
  {
    icon: '👑',
    hi: 'संरक्षक एवं सीनेट सदस्य',
    en: 'Patron',
    descHi: 'सर्वोच्च सलाहकार एवं नीति निर्माता।',
    descEn: 'Supreme advisor and policy-maker.',
    badgeHi: 'आमंत्रण द्वारा',
    badgeEn: 'By invitation',
    badgeStyle: 'bg-[#1A1A1A] text-white',
  },
];

export default function JoinPathsSection() {
  return (
    <section className="py-16 sm:py-20 bg-white px-4 sm:px-6 lg:px-8 section-fade">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-px w-10 bg-primary" />
            <span className="font-sans text-xs font-bold tracking-[0.2em] uppercase text-primary">
              <span className="hi-text">भूमिकाएं</span>
              <span className="en-text">Roles</span>
            </span>
            <span className="h-px w-10 bg-primary" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-wide">
            <span className="hi-text">विश्वविद्यालय से जुड़ने के मार्ग</span>
            <span className="en-text">Ways to Join the University</span>
          </h2>
          <p className="mt-3 font-sans text-sm text-muted-foreground max-w-2xl mx-auto">
            <span className="hi-text">अपनी भूमिका चुनें और सनातन धर्म की सेवा में भागीदार बनें</span>
            <span className="en-text">Choose your role and contribute to the service of Sanatan Dharma</span>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {paths.map((p, i) => (
            <div
              key={i}
              className="bg-white border border-border rounded-sm p-6 hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
              style={{ borderTop: '3px solid #E86100' }}
            >
              <div className="absolute inset-0 bg-[#FFF8F2] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="text-3xl">{p.icon}</div>
                  <span className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-display font-bold tracking-wide ${p.badgeStyle}`}>
                    <span className="hi-text">{p.badgeHi}</span>
                    <span className="en-text">{p.badgeEn}</span>
                  </span>
                </div>

                <h3 className="font-display text-base sm:text-lg font-bold text-foreground mb-2 tracking-wide group-hover:text-primary transition-colors">
                  <span className="hi-text">{p.hi}</span>
                  <span className="en-text">{p.en}</span>
                </h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                  <span className="hi-text">{p.descHi}</span>
                  <span className="en-text">{p.descEn}</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://wa.me/919111901910"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] text-white px-7 py-3 font-display text-sm font-bold tracking-wide hover:bg-green-600 transition-all duration-300 rounded-sm shadow-lg shadow-green-500/20"
          >
            अभी जुड़ें — WhatsApp करें
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

