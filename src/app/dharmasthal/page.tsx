import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/app/components/FloatingWhatsApp';
import ContactSection from '@/app/components/ContactSection';

const WA = 'https://wa.me/919111901910';

type Place = { name: string; location: string; desc: string; icon: string };

const akhandBharat: Place[] = [
  { icon: '🛕', name: 'हिंगलाज माता', location: 'बलूचिस्तान', desc: 'शक्ति पीठ परंपरा में अत्यंत पूजनीय तीर्थ।' },
  { icon: '🏔️', name: 'कटासराज', location: 'पंजाब', desc: 'प्राचीन सरोवर एवं मंदिर समूह, ऐतिहासिक धर्म स्थल।' },
  { icon: '🌸', name: 'ढाकेश्वरी', location: 'ढाका', desc: 'ढाका की प्रसिद्ध देवी उपासना परंपरा का केंद्र।' },
  { icon: '🕉️', name: 'जगन्नाथ (ढाका)', location: 'ढाका', desc: 'जगन्नाथ उपासना और सेवा परंपरा से जुड़ा स्थल।' },
  { icon: '🔱', name: 'पशुपतिनाथ', location: 'काठमांडू', desc: 'भगवान शिव का विश्वविख्यात मंदिर और तीर्थ क्षेत्र।' },
  { icon: '📚', name: 'शारदा पीठ', location: 'कश्मीर', desc: 'ज्ञान, शास्त्र और शारदा उपासना की प्राचीन परंपरा।' },
  { icon: '🌿', name: 'मुक्तेश्वर', location: 'उत्तराखंड', desc: 'शिव उपासना, साधना और प्राकृतिक शांति का केंद्र।' },
  { icon: '☀️', name: 'सूर्य मंदिर', location: 'कोणार्क', desc: 'सूर्य उपासना और अद्भुत शिल्पकला का प्रतीक।' },
];

const bharat: Place[] = [
  { icon: '🏔️', name: 'केदारनाथ', location: 'उत्तराखंड', desc: 'बारह ज्योतिर्लिंगों में से एक, हिमालय का पावन धाम।' },
  { icon: '🏔️', name: 'बद्रीनाथ', location: 'उत्तराखंड', desc: 'चारधाम में प्रमुख, भगवान विष्णु का प्राचीन धाम।' },
  { icon: '🕉️', name: 'काशी विश्वनाथ', location: 'वाराणसी', desc: 'मोक्ष नगरी काशी का प्रमुख शिव धाम।' },
  { icon: '🏹', name: 'राम मंदिर अयोध्या', location: 'उत्तर प्रदेश', desc: 'श्रीराम जन्मभूमि पर स्थापित दिव्य मंदिर।' },
  { icon: '🌺', name: 'तिरुपति', location: 'आंध्र प्रदेश', desc: 'श्री वेंकटेश्वर स्वामी का विश्वविख्यात मंदिर।' },
  { icon: '🌊', name: 'सोमनाथ', location: 'गुजरात', desc: 'प्रथम ज्योतिर्लिंग, आस्था और पुनर्निर्माण का प्रतीक।' },
  { icon: '🌊', name: 'द्वारका', location: 'गुजरात', desc: 'श्रीकृष्ण की नगरी और चारधाम में एक।' },
  { icon: '🔱', name: 'महाकाल', location: 'उज्जैन', desc: 'काल के भी काल महाकालेश्वर का पवित्र धाम।' },
  { icon: '🐘', name: 'सिद्धिविनायक', location: 'मुंबई', desc: 'श्री गणेश उपासना का प्रमुख केंद्र।' },
  { icon: '🏛️', name: 'मीनाक्षी', location: 'मदुरै', desc: 'दक्षिण भारत की अद्वितीय मंदिर परंपरा का केंद्र।' },
  { icon: '🪔', name: 'जगन्नाथ पुरी', location: 'ओडिशा', desc: 'रथयात्रा एवं सेवा-परंपरा के लिए प्रसिद्ध धाम।' },
  { icon: '⛰️', name: 'वैष्णो देवी', location: 'जम्मू', desc: 'माता की पवित्र गुफा और जन-आस्था का महातीर्थ।' },
];

function PlaceCard({ p }: { p: Place }) {
  return (
    <div
      className="bg-white border border-border rounded-sm p-6 hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
      style={{ borderTop: '3px solid #E86100' }}
    >
      <div className="absolute inset-0 bg-[#FFF8F2] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="relative z-10">
        {/* Photo-like header (SVG illustration) */}
        <div
          className="rounded-sm overflow-hidden mb-4"
          style={{
            height: 96,
            background: 'linear-gradient(135deg, rgba(232,97,0,0.22) 0%, rgba(255,248,242,1) 60%, rgba(26,26,26,0.06) 100%)',
            border: '1px solid rgba(232,97,0,0.15)',
          }}
        >
          <svg viewBox="0 0 600 240" className="w-full h-full">
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#E86100" stopOpacity="0.35" />
                <stop offset="0.6" stopColor="#FFF8F2" stopOpacity="1" />
                <stop offset="1" stopColor="#1A1A1A" stopOpacity="0.06" />
              </linearGradient>
            </defs>
            <rect x="0" y="0" width="600" height="240" fill="url(#g)" />
            <circle cx="510" cy="70" r="38" fill="#E86100" opacity="0.18" />
            <path
              d="M105 190 L170 130 L235 190 L235 120 L290 120 L290 190 L330 190 L330 105 L370 105 L370 190 L435 190 L435 210 L105 210 Z"
              fill="#1A1A1A"
              opacity="0.10"
            />
            <text x="40" y="85" fontSize="54" fill="#E86100" opacity="0.55">{p.icon}</text>
          </svg>
        </div>
        <div className="flex items-start gap-4 mb-4">
          <div className="w-12 h-12 rounded-sm bg-primary flex items-center justify-center text-white text-2xl shadow-lg shadow-primary/20">
            {p.icon}
          </div>
          <div className="flex-1">
            <div className="font-display text-sm sm:text-base font-bold text-foreground tracking-wide">
              {p.name}
            </div>
            <div className="font-sans text-xs text-primary font-bold tracking-wide mt-1">
              {p.location}
            </div>
          </div>
        </div>
        <p className="font-sans text-sm text-muted-foreground leading-relaxed">
          {p.desc}
        </p>
      </div>
    </div>
  );
}

export default function DharmasthalPage() {
  return (
    <div className="min-h-screen bg-background lang-hi">
      <Header />
      <main>
        <section className="py-16 sm:py-20 bg-white px-4 sm:px-6 lg:px-8 section-fade">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="h-px w-10 bg-primary" />
                <span className="font-sans text-xs font-bold tracking-[0.2em] uppercase text-primary">
                  <span className="hi-text">धर्म</span>
                  <span className="en-text">Dharmasthal</span>
                </span>
                <span className="h-px w-10 bg-primary" />
              </div>
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-wide">
                धर्म स्थल
              </h1>
              <p className="mt-3 font-sans text-sm text-muted-foreground max-w-2xl mx-auto">
                पवित्र तीर्थ स्थलों की जानकारी — अखंड भारत और वर्तमान भारत
              </p>
            </div>

            <section className="bg-[#FFF8F2] border border-border rounded-sm p-7 sm:p-10 mb-10" style={{ borderTop: '3px solid #E86100' }}>
              <h2 className="font-display text-lg sm:text-xl font-bold text-foreground tracking-wide mb-6 text-center">
                अखंड भारत के धर्म स्थल
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {akhandBharat.map((p) => (
                  <PlaceCard key={p.name} p={p} />
                ))}
              </div>
            </section>

            <section className="mb-10">
              <h2 className="font-display text-lg sm:text-xl font-bold text-foreground tracking-wide mb-6 text-center">
                वर्तमान भारत के प्रमुख धर्म स्थल
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {bharat.map((p) => (
                  <PlaceCard key={p.name} p={p} />
                ))}
              </div>
            </section>

            <div className="text-center">
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white px-7 py-3 font-display text-sm font-bold tracking-wide hover:bg-green-600 transition-all duration-300 rounded-sm shadow-lg shadow-green-500/20"
              >
                धर्म स्थल सुझाव हेतु WhatsApp करें
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </section>
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

