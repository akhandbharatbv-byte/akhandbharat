import React from 'react';
import Link from 'next/link';

const values = [
  {
    icon: '📖',
    hi: 'प्रामाणिकता',
    en: 'Authenticity',
    descHi: 'हम केवल मूल शास्त्रों और प्रामाणिक स्रोतों से ज्ञान प्रदान करते हैं।',
    descEn: 'We provide knowledge only from original scriptures and authentic sources.',
  },
  {
    icon: '🙏',
    hi: 'श्रद्धा',
    en: 'Devotion',
    descHi: 'सनातन धर्म के प्रति गहरी श्रद्धा और समर्पण हमारी नींव है।',
    descEn: 'Deep reverence and dedication to Sanatan Dharma is our foundation.',
  },
  {
    icon: '🌍',
    hi: 'सेवा',
    en: 'Service',
    descHi: 'ज्ञान की सेवा और समाज के उत्थान के लिए निरंतर प्रयासरत।',
    descEn: 'Continuously striving for the service of knowledge and upliftment of society.',
  },
  {
    icon: '🏛️',
    hi: 'परम्परा',
    en: 'Tradition',
    descHi: 'गुरु-शिष्य परम्परा और वैदिक शिक्षण पद्धति का पालन।',
    descEn: 'Following the Guru-Shishya tradition and Vedic teaching methodology.',
  },
];

const milestones = [
  {
    year: '2018',
    hi: 'प्रज्जवल गंगोत्री सेवा समिति की स्थापना',
    en: 'Establishment of Prajjaval Gangotri Seva Samiti',
  },
  {
    year: '2020',
    hi: '"जंतर मंतर टाइम्स" मासिक पत्रिका का प्रारम्भ',
    en: 'Launch of monthly magazine "Jantar Mantar Times"',
  },
  {
    year: '2022',
    hi: 'अखण्ड भारत आध्यात्मिक विश्वविद्यालय की परिकल्पना',
    en: 'Conception of Akhand Bharat Adhyatmik Vishvavidhyalay',
  },
  {
    year: '2024',
    hi: '5000+ सदस्य और 50+ ग्रंथों का डिजिटल भंडार',
    en: '5000+ members and digital repository of 50+ scriptures',
  },
  {
    year: '2025',
    hi: 'विश्वविद्यालय पंजीकरण प्रक्रिया प्रारम्भ',
    en: 'University registration process initiated',
  },
];

export default function AboutPageContent() {
  return (
    <>
      {/* Hero Banner */}
      <div
        className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #E86100 0%, #C85000 50%, #FF8C00 100%)' }}
      >
        <div className="absolute right-0 top-0 h-full w-1/2 flex items-center justify-end opacity-10 pointer-events-none select-none">
          <svg viewBox="0 0 400 500" className="h-full w-auto" fill="none">
            <path
              d="M180 20 C165 18 148 22 135 30 C122 38 112 50 105 62 C98 74 94 88 88 100 C82 112 74 122 70 134 C66 146 65 160 62 172 C59 184 55 196 54 208 C53 220 55 232 52 244 C49 256 42 266 42 278 C42 290 48 302 50 314 C52 326 50 338 54 350 C58 362 66 372 72 382 C78 392 82 404 90 412 C98 420 108 426 118 430 C128 434 138 434 148 432 C158 430 166 424 176 420 C186 416 196 416 206 412 C216 408 224 400 234 396 C244 392 254 392 262 386 C270 380 276 370 280 360 C284 350 284 338 282 328 C280 318 274 310 272 300 C270 290 272 280 268 270 C264 260 256 252 252 242 C248 232 248 220 244 210 C240 200 232 192 228 182 C224 172 222 160 218 150 C214 140 208 130 204 120 C200 110 198 98 196 88 C194 78 192 66 190 56 C188 46 184 30 180 20Z"
              fill="white"
            />
          </svg>
        </div>

        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <div className="text-5xl sm:text-6xl font-display text-white mb-4 om-glow">ॐ</div>
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-white/50" />
            <span className="font-sans text-xs font-bold tracking-[0.25em] uppercase text-white/80">
              <span className="hi-text">हमारे बारे में</span>
              <span className="en-text">About Us</span>
            </span>
            <span className="h-px w-8 bg-white/50" />
          </div>
          <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-wide mb-4 leading-tight">
            <span className="hi-text">अखण्ड भारत आध्यात्मिक विश्वविद्यालय</span>
            <span className="en-text">Akhand Bharat Adhyatmik Vishvavidhyalay</span>
          </h1>
          <p className="font-sans text-white/85 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            <span className="hi-text">सनातन धर्म की ज्योति को प्रज्जवलित रखने का एक पवित्र संकल्प</span>
            <span className="en-text">A sacred resolve to keep the flame of Sanatan Dharma burning</span>
          </p>
        </div>
      </div>
      {/* Mission & Vision */}
      <section className="py-14 sm:py-20 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 mb-16">
            {/* Mission */}
            <div
              className="bg-[#FFF8F2] border border-border rounded-sm p-7 sm:p-10"
              style={{ borderTop: '3px solid #E86100' }}
            >
              <div className="text-3xl mb-4">🎯</div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-primary mb-4 tracking-wide">
                <span className="hi-text">हमारा उद्देश्य</span>
                <span className="en-text">Our Mission</span>
              </h2>
              <div className="space-y-3 font-sans text-sm text-muted-foreground leading-relaxed">
                <p>
                  <span className="hi-text">
                    अखण्ड भारत आध्यात्मिक विश्वविद्यालय का मुख्य उद्देश्य भारत के प्राचीन वैदिक ज्ञान को आधुनिक समाज में पुनर्जीवित करना और उसे सुलभ बनाना है।
                  </span>
                  <span className="en-text">
                    The main objective of Akhand Bharat Adhyatmik Vishvavidhyalay is to revive the ancient Vedic knowledge of India in modern society and make it accessible.
                  </span>
                </p>
                <p>
                  <span className="hi-text">
                    हम चाहते हैं कि हर भारतीय अपनी जड़ों से जुड़े, अपनी संस्कृति को समझे और सनातन धर्म के अमूल्य खजाने का लाभ उठाए।
                  </span>
                  <span className="en-text">
                    We want every Indian to connect with their roots, understand their culture and benefit from the invaluable treasure of Sanatan Dharma.
                  </span>
                </p>
                <p>
                  <span className="hi-text">
                    विश्वविद्यालय का लक्ष्य है कि अखिल भारत में वैदिक शिक्षा का प्रसार हो और प्रत्येक जिज्ञासु को प्रामाणिक ज्ञान प्राप्त हो सके।
                  </span>
                  <span className="en-text">
                    The university's goal is to spread Vedic education across India so that every seeker can receive authentic knowledge.
                  </span>
                </p>
              </div>
            </div>

            {/* Vision */}
            <div
              className="bg-[#FFF8F2] border border-border rounded-sm p-7 sm:p-10"
              style={{ borderTop: '3px solid #E86100' }}
            >
              <div className="text-3xl mb-4">🌟</div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-primary mb-4 tracking-wide">
                <span className="hi-text">हमारी दृष्टि</span>
                <span className="en-text">Our Vision</span>
              </h2>
              <div className="space-y-3 font-sans text-sm text-muted-foreground leading-relaxed">
                <p>
                  <span className="hi-text">
                    एक ऐसे भारत का निर्माण जहाँ वैदिक शिक्षा सभी के लिए सुलभ हो, जहाँ प्रत्येक नागरिक अपनी सांस्कृतिक विरासत से गौरवान्वित हो।
                  </span>
                  <span className="en-text">
                    Building an India where Vedic education is accessible to all, where every citizen is proud of their cultural heritage.
                  </span>
                </p>
                <p>
                  <span className="hi-text">
                    हमारी दृष्टि है कि अखण्ड भारत आध्यात्मिक विश्वविद्यालय विश्व का सबसे बड़ा वैदिक शिक्षण संस्थान बने।
                  </span>
                  <span className="en-text">
                    Our vision is that Akhand Bharat Adhyatmik Vishvavidhyalay becomes the world's largest Vedic educational institution.
                  </span>
                </p>
                <p>
                  <span className="hi-text">
                    हम एक ऐसी पीढ़ी तैयार करना चाहते हैं जो वैदिक मूल्यों को आधुनिक जीवन में उतार सके और भारत को पुनः विश्वगुरु बना सके।
                  </span>
                  <span className="en-text">
                    We want to prepare a generation that can apply Vedic values in modern life and make India a Vishwaguru once again.
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* About the Organization */}
          <div className="max-w-4xl mx-auto mb-16">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="h-px w-10 bg-primary" />
                <span className="font-sans text-xs font-bold tracking-[0.2em] uppercase text-primary">
                  <span className="hi-text">संस्था परिचय</span>
                  <span className="en-text">Organization</span>
                </span>
                <span className="h-px w-10 bg-primary" />
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground tracking-wide">
                <span className="hi-text">प्रज्जवल गंगोत्री सामाजिक सेवा समिति</span>
                <span className="en-text">Prajjaval Gangotri Samajik Seva Samiti</span>
              </h2>
            </div>
            <div className="bg-white border border-border rounded-sm p-7 sm:p-10 space-y-5 font-sans text-sm text-muted-foreground leading-relaxed">
              <p>
                <span className="hi-text">
                  प्रज्जवल गंगोत्री सामाजिक सेवा समिति (रजिस्टर्ड) एक पंजीकृत सामाजिक संस्था है जो सनातन धर्म के प्रचार-प्रसार और भारतीय संस्कृति के संरक्षण के लिए कार्यरत है। यह संस्था अखण्ड भारत आध्यात्मिक विश्वविद्यालय की मूल संस्थापक संस्था है।
                </span>
                <span className="en-text">
                  Prajjaval Gangotri Samajik Seva Samiti (Registered) is a registered social organization working for the propagation of Sanatan Dharma and preservation of Indian culture. This organization is the founding body of Akhand Bharat Adhyatmik Vishvavidhyalay.
                </span>
              </p>
              <p>
                <span className="hi-text">
                  विश्वविद्यालय वेद, पुराण, उपनिषद, भागवत गीता, रामायण, महाभारत और अन्य शास्त्रों की शिक्षा प्रदान करता है। हमारी शिक्षण पद्धति पूर्णतः परम्परागत और प्रामाणिक है।
                </span>
                <span className="en-text">
                  The university provides education in Vedas, Puranas, Upanishads, Bhagavat Gita, Ramayana, Mahabharata and other scriptures. Our teaching methodology is completely traditional and authentic.
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Our Values */}
      <section className="py-14 sm:py-20 bg-[#FFF8F2] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-px w-10 bg-primary" />
              <span className="font-sans text-xs font-bold tracking-[0.2em] uppercase text-primary">
                <span className="hi-text">मूल्य</span>
                <span className="en-text">Our Values</span>
              </span>
              <span className="h-px w-10 bg-primary" />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground tracking-wide">
              <span className="hi-text">हमारे मूल आदर्श</span>
              <span className="en-text">Our Core Values</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values?.map((v, i) => (
              <div
                key={i}
                className="bg-white border border-border rounded-sm p-6 text-center hover:shadow-xl transition-all duration-300 group"
                style={{ borderTop: '3px solid #E86100' }}
              >
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">{v?.icon}</div>
                <h3 className="font-display text-sm font-bold text-primary mb-3 tracking-wide">
                  <span className="hi-text">{v?.hi}</span>
                  <span className="en-text">{v?.en}</span>
                </h3>
                <p className="font-sans text-xs text-muted-foreground leading-relaxed">
                  <span className="hi-text">{v?.descHi}</span>
                  <span className="en-text">{v?.descEn}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Timeline / Milestones */}
      <section className="py-14 sm:py-20 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-px w-10 bg-primary" />
              <span className="font-sans text-xs font-bold tracking-[0.2em] uppercase text-primary">
                <span className="hi-text">यात्रा</span>
                <span className="en-text">Our Journey</span>
              </span>
              <span className="h-px w-10 bg-primary" />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground tracking-wide">
              <span className="hi-text">हमारी यात्रा</span>
              <span className="en-text">Our Journey</span>
            </h2>
          </div>

          <div className="space-y-0">
            {milestones?.map((m, i) => (
              <div key={i} className="flex gap-6 group">
                {/* Year column */}
                <div className="flex flex-col items-center w-20 flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-white text-xs font-display font-bold">{m?.year?.slice(2)}</span>
                  </div>
                  {i < milestones?.length - 1 && (
                    <div className="w-0.5 flex-1 bg-primary/20 my-1" style={{ minHeight: '32px' }} />
                  )}
                </div>
                {/* Content */}
                <div className="pb-8 pt-1.5 flex-1">
                  <div className="font-display text-xs font-bold text-primary mb-1 tracking-widest">{m?.year}</div>
                  <p className="font-sans text-sm text-foreground leading-relaxed">
                    <span className="hi-text">{m?.hi}</span>
                    <span className="en-text">{m?.en}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-14 sm:py-20 bg-primary px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute right-8 top-1/2 -translate-y-1/2 text-white opacity-5 font-display leading-none select-none pointer-events-none" style={{ fontSize: '12rem' }}>
          ॐ
        </div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <div className="text-4xl font-display text-white mb-4 om-glow">ॐ</div>
          <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-4 tracking-wide">
            <span className="hi-text">हमसे जुड़िये और ज्ञान की यात्रा प्रारम्भ करें</span>
            <span className="en-text">Join Us and Begin the Journey of Knowledge</span>
          </h2>
          <p className="font-sans text-white/80 text-sm sm:text-base mb-8 max-w-xl mx-auto">
            <span className="hi-text">सनातन धर्म के इस पवित्र मिशन का हिस्सा बनें</span>
            <span className="en-text">Be a part of this sacred mission of Sanatan Dharma</span>
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 bg-white text-primary px-7 py-3 font-display text-sm font-bold tracking-wide hover:bg-[#FFF8F2] transition-all duration-300 rounded-sm shadow-lg"
            >
              <span className="hi-text">संपर्क करें</span>
              <span className="en-text">Contact Us</span>
            </Link>
            <a
              href="https://wa.me/919111901910"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-7 py-3 font-display text-sm font-bold tracking-wide hover:bg-green-600 transition-all duration-300 rounded-sm shadow-lg"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              <span className="hi-text">WhatsApp पर जुड़ें</span>
              <span className="en-text">Join on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}