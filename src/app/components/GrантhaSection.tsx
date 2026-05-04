import React from 'react';

const granthas = [
  { icon: '📜', hi: 'चार वेद', en: 'Four Vedas' },
  { icon: '📚', hi: '18 पुराण', en: '18 Puranas' },
  { icon: '🌸', hi: 'भागवत गीता', en: 'Bhagavat Gita' },
  { icon: '🔱', hi: 'उपनिषद', en: 'Upanishads' },
  { icon: '🏹', hi: 'रामायण', en: 'Ramayana' },
  { icon: '⚔️', hi: 'महाभारत', en: 'Mahabharata' },
  { icon: '⚖️', hi: 'धर्मशास्त्र', en: 'Dharmashastra' },
  { icon: '🪔', hi: 'स्तोत्र संग्रह', en: 'Stotram Collection' },
  {
    icon: '📕',
    hi: 'मनुस्मृति',
    hiLine: 'प्राचीन भारतीय धर्मशास्त्र एवं विधि ग्रंथ',
    en: 'Manusmriti',
    enLine: 'Ancient Indian Dharmashastra',
  },
];

export default function GrантhaSection() {
  return (
    <section id="grantha" className="py-16 sm:py-20 bg-white px-4 sm:px-6 lg:px-8 section-fade">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-px w-10 bg-primary" />
            <span className="font-sans text-xs font-bold tracking-[0.2em] uppercase text-primary">
              <span className="hi-text">शास्त्र ज्ञान</span>
              <span className="en-text">Scripture Knowledge</span>
            </span>
            <span className="h-px w-10 bg-primary" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-wide">
            <span className="hi-text">हमारा ज्ञान भंडार</span>
            <span className="en-text">Our Knowledge Treasury</span>
          </h2>
          <p className="mt-3 font-sans text-sm text-muted-foreground max-w-xl mx-auto">
            <span className="hi-text">प्राचीन भारतीय ज्ञान परम्परा के महत्वपूर्ण ग्रंथ</span>
            <span className="en-text">Important texts of ancient Indian knowledge tradition</span>
          </p>
        </div>

        {/* 8-card grid (4-col) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {granthas?.map((g, i) => (
            <div
              key={i}
              className="bg-[#FFF8F2] border border-border rounded-sm p-5 sm:p-6 text-center hover:border-primary hover:shadow-lg transition-all duration-300 group cursor-pointer"
            >
              <div className="text-3xl sm:text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                {g?.icon}
              </div>
              <h3 className="font-display text-xs sm:text-sm font-bold text-foreground group-hover:text-primary transition-colors tracking-wide">
                <span className="hi-text">{g?.hi}</span>
                <span className="en-text">{g?.en}</span>
              </h3>
              {(g as any)?.hiLine && (
                <p className="mt-2 font-sans text-[11px] sm:text-xs text-muted-foreground leading-snug">
                  <span className="hi-text">{(g as any)?.hiLine}</span>
                  <span className="en-text">{(g as any)?.enLine}</span>
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}