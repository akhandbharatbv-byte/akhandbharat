'use client';
import React, { useMemo, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/app/components/FloatingWhatsApp';

const WA = 'https://wa.me/919111901910';

type FormState = {
  name: string;
  kuldevta: string;
  kuldevi: string;
  mandir: string;
  gotra: string;
  aarti: string;
  katha: string;
  phone: string;
};

const popular = [
  { icon: '🪷', name: 'माँ दुर्गा' },
  { icon: '🔥', name: 'काली' },
  { icon: '🌺', name: 'अम्बे' },
  { icon: '🔱', name: 'भैरव' },
  { icon: '🛡️', name: 'क्षेत्रपाल' },
  { icon: '🕉️', name: 'शिव' },
  { icon: '🏹', name: 'राम' },
  { icon: '🦚', name: 'कृष्ण' },
  { icon: '🐘', name: 'गणेश' },
];

function buildMessage(s: FormState) {
  const lines = [
    'कुलदेवता/कुलदेवी जानकारी',
    '',
    `नाम: ${s.name}`,
    `कुलदेवता: ${s.kuldevta}`,
    `कुलदेवी: ${s.kuldevi}`,
    `मंदिर स्थान: ${s.mandir}`,
    s.gotra ? `गोत्र: ${s.gotra}` : null,
    s.phone ? `फोन: ${s.phone}` : null,
    s.aarti ? `आरती: ${s.aarti}` : null,
    s.katha ? `कथा: ${s.katha}` : null,
  ].filter(Boolean);
  return lines.join('\n');
}

export default function KuldevtaPage() {
  const [form, setForm] = useState<FormState>({
    name: '',
    kuldevta: '',
    kuldevi: '',
    mandir: '',
    gotra: '',
    aarti: '',
    katha: '',
    phone: '',
  });

  const waHref = useMemo(() => {
    return `${WA}?text=${encodeURIComponent(buildMessage(form))}`;
  }, [form]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = waHref;
  };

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
                  <span className="hi-text">परंपरा</span>
                  <span className="en-text">Tradition</span>
                </span>
                <span className="h-px w-10 bg-primary" />
              </div>
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-wide">
                कुलदेवता एवं कुलदेवी
              </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-start mb-10">
              <div className="bg-white border border-border rounded-sm p-7 sm:p-10" style={{ borderTop: '3px solid #E86100' }}>
                <h2 className="font-display text-lg sm:text-xl font-bold text-foreground tracking-wide mb-3">
                  महत्व
                </h2>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed mb-6">
                  कुलदेवता/कुलदेवी की परंपरा हमारी वंश-परंपरा, संस्कार और संरक्षण से जुड़ी होती है। उनकी जानकारी सुरक्षित रखने से आने वाली पीढ़ियों को अपनी जड़ों से जुड़ने में सहायता मिलती है।
                </p>

                <h3 className="font-display text-sm sm:text-base font-bold text-primary tracking-wide mb-3">
                  पूजा विधि (संक्षेप)
                </h3>
                <ol className="list-decimal pl-5 space-y-2 font-sans text-sm text-muted-foreground">
                  <li>स्नान कर स्वच्छ वस्त्र पहनें और पूजा स्थान शुद्ध करें।</li>
                  <li>दीप, धूप, पुष्प, नैवेद्य और जल अर्पित करें।</li>
                  <li>कुलदेव/कुलदेवी का स्मरण कर नाम-मंत्र जप करें।</li>
                  <li>आरती करें और परिवार के कल्याण हेतु प्रार्थना करें।</li>
                  <li>प्रसाद वितरण करें और नियमितता बनाए रखें।</li>
                </ol>

                <div className="mt-6">
                  <a
                    href={WA}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 font-display text-sm font-bold tracking-wide hover:bg-green-600 transition-all duration-300 rounded-sm shadow-lg shadow-green-500/20"
                  >
                    WhatsApp पर पूछें
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </div>

              <div className="bg-white border border-border rounded-sm p-7 sm:p-10" style={{ borderTop: '3px solid #E86100' }}>
                <h2 className="font-display text-lg sm:text-xl font-bold text-foreground tracking-wide mb-6">
                  जानकारी सुरक्षित करें
                </h2>

                <form onSubmit={submit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-display text-xs font-bold text-foreground uppercase tracking-widest mb-2">नाम *</label>
                      <input
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full border border-border bg-white px-4 py-3 font-sans text-sm text-foreground focus:outline-none focus:border-primary rounded-sm transition-colors"
                        placeholder="आपका नाम"
                      />
                    </div>
                    <div>
                      <label className="block font-display text-xs font-bold text-foreground uppercase tracking-widest mb-2">गोत्र</label>
                      <input
                        value={form.gotra}
                        onChange={(e) => setForm({ ...form, gotra: e.target.value })}
                        className="w-full border border-border bg-white px-4 py-3 font-sans text-sm text-foreground focus:outline-none focus:border-primary rounded-sm transition-colors"
                        placeholder="उदाहरण: भारद्वाज"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-display text-xs font-bold text-foreground uppercase tracking-widest mb-2">कुलदेवता *</label>
                      <input
                        required
                        value={form.kuldevta}
                        onChange={(e) => setForm({ ...form, kuldevta: e.target.value })}
                        className="w-full border border-border bg-white px-4 py-3 font-sans text-sm text-foreground focus:outline-none focus:border-primary rounded-sm transition-colors"
                        placeholder="कुलदेवता"
                      />
                    </div>
                    <div>
                      <label className="block font-display text-xs font-bold text-foreground uppercase tracking-widest mb-2">कुलदेवी *</label>
                      <input
                        required
                        value={form.kuldevi}
                        onChange={(e) => setForm({ ...form, kuldevi: e.target.value })}
                        className="w-full border border-border bg-white px-4 py-3 font-sans text-sm text-foreground focus:outline-none focus:border-primary rounded-sm transition-colors"
                        placeholder="कुलदेवी"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-display text-xs font-bold text-foreground uppercase tracking-widest mb-2">मंदिर स्थान *</label>
                    <input
                      required
                      value={form.mandir}
                      onChange={(e) => setForm({ ...form, mandir: e.target.value })}
                      className="w-full border border-border bg-white px-4 py-3 font-sans text-sm text-foreground focus:outline-none focus:border-primary rounded-sm transition-colors"
                      placeholder="मंदिर का स्थान"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-display text-xs font-bold text-foreground uppercase tracking-widest mb-2">फोन</label>
                      <input
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full border border-border bg-white px-4 py-3 font-sans text-sm text-foreground focus:outline-none focus:border-primary rounded-sm transition-colors"
                        placeholder="+91 XXXXXXXXXX"
                      />
                    </div>
                    <div>
                      <label className="block font-display text-xs font-bold text-foreground uppercase tracking-widest mb-2">आरती</label>
                      <input
                        value={form.aarti}
                        onChange={(e) => setForm({ ...form, aarti: e.target.value })}
                        className="w-full border border-border bg-white px-4 py-3 font-sans text-sm text-foreground focus:outline-none focus:border-primary rounded-sm transition-colors"
                        placeholder="आरती (यदि हो)"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-display text-xs font-bold text-foreground uppercase tracking-widest mb-2">कथा</label>
                    <textarea
                      rows={4}
                      value={form.katha}
                      onChange={(e) => setForm({ ...form, katha: e.target.value })}
                      className="w-full border border-border bg-white px-4 py-3 font-sans text-sm text-foreground focus:outline-none focus:border-primary rounded-sm transition-colors resize-none"
                      placeholder="संक्षिप्त कथा/परंपरा"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary text-white px-6 py-4 font-display text-sm font-bold tracking-wide hover:bg-orange-700 transition-all duration-300 rounded-sm shadow-lg shadow-primary/20"
                  >
                    जानकारी सुरक्षित करें
                  </button>

                  <div className="text-center">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-sans text-xs text-muted-foreground underline underline-offset-4 hover:text-primary transition-colors"
                    >
                      WhatsApp संदेश का प्रीव्यू खोलें
                    </a>
                  </div>
                </form>
              </div>
            </div>

            <section className="bg-white border border-border rounded-sm p-7 sm:p-10" style={{ borderTop: '3px solid #E86100' }}>
              <h2 className="font-display text-lg sm:text-xl font-bold text-foreground tracking-wide mb-6 text-center">
                लोकप्रिय कुलदेवता/कुलदेवी
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
                {popular.map((p) => (
                  <div
                    key={p.name}
                    className="bg-[#FFF8F2] border border-border rounded-sm p-5 text-center hover:border-primary hover:shadow-lg transition-all duration-300"
                  >
                    <div className="text-3xl mb-2">{p.icon}</div>
                    <div className="font-display text-xs sm:text-sm font-bold text-foreground tracking-wide">
                      {p.name}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

