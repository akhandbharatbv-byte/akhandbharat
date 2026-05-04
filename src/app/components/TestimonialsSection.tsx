import React from 'react';

const testimonials = [
  {
    nameHi: 'राजेश शर्मा',
    nameEn: 'Rajesh Sharma',
    cityHi: 'वाराणसी, उत्तर प्रदेश',
    cityEn: 'Varanasi, Uttar Pradesh',
    textHi: 'इस विश्वविद्यालय से जुड़कर मेरे जीवन में एक नई दिशा मिली। भागवत गीता के प्रवचन ने मुझे जीवन की वास्तविक समझ दी। अत्यंत प्रामाणिक और पवित्र संस्था है।',
    textEn: 'Joining this university gave a new direction to my life. The discourses on Bhagavat Gita gave me a real understanding of life. An extremely authentic and sacred institution.',
  },
  {
    nameHi: 'सुनीता देवी',
    nameEn: 'Sunita Devi',
    cityHi: 'भोपाल, मध्य प्रदेश',
    cityEn: 'Bhopal, Madhya Pradesh',
    textHi: 'वैदिक ज्ञान को इतने सरल और सुंदर तरीके से समझाया जाता है कि हर कोई आसानी से समझ सकता है। ध्यान और योग की शिक्षा ने मेरे जीवन को बदल दिया।',
    textEn: 'Vedic knowledge is explained in such a simple and beautiful way that everyone can easily understand. The education of meditation and yoga has transformed my life.',
  },
  {
    nameHi: 'अमित पटेल',
    nameEn: 'Amit Patel',
    cityHi: 'अहमदाबाद, गुजरात',
    cityEn: 'Ahmedabad, Gujarat',
    textHi: 'जंतर मंतर टाइम्स पत्रिका पढ़कर इस संस्था के बारे में जाना। यहाँ की शिक्षा पूर्णतः प्रामाणिक है। पुराण कथाओं ने हमारी संस्कृति के प्रति गहरी श्रद्धा जगाई।',
    textEn: 'I learned about this institution by reading Jantar Mantar Times magazine. The education here is completely authentic. Purana stories have awakened deep reverence for our culture.',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-20 bg-[#FFF8F2] px-4 sm:px-6 lg:px-8 section-fade">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-px w-10 bg-primary" />
            <span className="font-sans text-xs font-bold tracking-[0.2em] uppercase text-primary">
              <span className="hi-text">अनुभव</span>
              <span className="en-text">Testimonials</span>
            </span>
            <span className="h-px w-10 bg-primary" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-wide">
            <span className="hi-text">हमारे सदस्यों के अनुभव</span>
            <span className="en-text">Experiences of Our Members</span>
          </h2>
        </div>

        {/* 3 testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials?.map((t, i) => (
            <div
              key={i}
              className="bg-white border border-border rounded-sm p-6 sm:p-8 hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* Orange quote icon */}
              <div className="text-primary text-4xl font-display leading-none mb-4">"</div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5]?.map((s) => (
                  <span key={s} className="text-primary text-base">★</span>
                ))}
              </div>

              {/* Review text */}
              <p className="font-sans text-sm text-muted-foreground leading-relaxed flex-1 mb-6">
                <span className="hi-text">{t?.textHi}</span>
                <span className="en-text">{t?.textEn}</span>
              </p>

              {/* Author */}
              <div className="border-t border-border pt-4">
                <div className="font-display text-sm font-bold text-foreground tracking-wide">
                  <span className="hi-text">{t?.nameHi}</span>
                  <span className="en-text">{t?.nameEn}</span>
                </div>
                <div className="font-sans text-xs text-muted-foreground mt-1">
                  <span className="hi-text">{t?.cityHi}</span>
                  <span className="en-text">{t?.cityEn}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}