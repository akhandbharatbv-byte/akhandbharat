'use client';
import React, { useMemo, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/app/components/FloatingWhatsApp';
import AdharShilaCard from '@/app/adhaar-shila/components/AdharShilaCard';

export default function AdhaarShilaPage() {
  const [form, setForm] = useState({
    name: '',
    gotra: '',
    vansh: '',
    peedhi2: '',
    peedhi3: '',
    peedhi4: '',
    peedhi5: '',
    peedhi6: '',
    peedhi7: '',
    location: '',
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const lines = [
      'प्राचीन आधार शिला कार्ड — विवरण',
      '',
      `नाम: ${form.name}`,
      `गोत्र: ${form.gotra}`,
      form.vansh ? `वंश: ${form.vansh}` : null,
      form.location ? `स्थान: ${form.location}` : null,
      form.peedhi2 ? `पीढ़ी 2: ${form.peedhi2}` : null,
      form.peedhi3 ? `पीढ़ी 3: ${form.peedhi3}` : null,
      form.peedhi4 ? `पीढ़ी 4: ${form.peedhi4}` : null,
      form.peedhi5 ? `पीढ़ी 5: ${form.peedhi5}` : null,
      form.peedhi6 ? `पीढ़ी 6: ${form.peedhi6}` : null,
      form.peedhi7 ? `पीढ़ी 7: ${form.peedhi7}` : null,
    ].filter(Boolean) as string[];

    const waHref = `https://wa.me/919111901910?text=${encodeURIComponent(lines.join('\n'))}`;
    window.location.href = waHref;
  };

  const live = useMemo(() => {
    return {
      name: form.name || 'आपका नाम',
      gotra: form.gotra || 'गोत्र',
      vansh: form.vansh || 'वंश',
      peedhi2: form.peedhi2 || 'पीढ़ी 2',
      peedhi3: form.peedhi3 || 'पीढ़ी 3',
      peedhi4: form.peedhi4 || 'पीढ़ी 4',
      peedhi5: form.peedhi5 || 'पीढ़ी 5',
      peedhi6: form.peedhi6 || 'पीढ़ी 6',
      peedhi7: form.peedhi7 || 'पीढ़ी 7',
      location: form.location || 'स्थान',
    };
  }, [form]);

  return (
    <div className="min-h-screen bg-background lang-hi">
      <Header />
      <main>
        <section className="py-16 sm:py-20 bg-[#FFF8F2] px-4 sm:px-6 lg:px-8 section-fade">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="h-px w-10 bg-primary" />
                <span className="font-sans text-xs font-bold tracking-[0.2em] uppercase text-primary">
                  <span className="hi-text">विशेष पृष्ठ</span>
                  <span className="en-text">Special Page</span>
                </span>
                <span className="h-px w-10 bg-primary" />
              </div>
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-wide">
                <span className="hi-text">प्राचीन आधार शिला कार्ड</span>
                <span className="en-text">Praacheen Aadhaar Shila Card</span>
              </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
              {/* Adhar Shila Card (provided design) */}
              <div className="flex justify-center lg:justify-start">
                <div className="rounded-sm bg-gradient-to-br from-orange-100 to-orange-300 p-2 sm:p-4">
                  <AdharShilaCard
                    name={live.name}
                    gotra={live.gotra}
                    vansh={live.vansh}
                    peedhi2={live.peedhi2}
                    peedhi3={live.peedhi3}
                    peedhi4={live.peedhi4}
                    peedhi5={live.peedhi5}
                    peedhi6={live.peedhi6}
                    peedhi7={live.peedhi7}
                    location={live.location}
                  />
                </div>
              </div>

              {/* Form */}
              <div className="bg-white border border-border rounded-sm p-7 sm:p-10" style={{ borderTop: '3px solid #E86100' }}>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-display text-xs font-bold text-foreground uppercase tracking-widest mb-2">
                        <span className="hi-text">नाम *</span>
                        <span className="en-text">Name *</span>
                      </label>
                      <input
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                        className="w-full border border-border bg-white px-4 py-3 font-sans text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary rounded-sm transition-colors"
                        placeholder="आपका नाम / Your Name"
                      />
                    </div>

                    <div>
                      <label className="block font-display text-xs font-bold text-foreground uppercase tracking-widest mb-2">
                        <span className="hi-text">गोत्र *</span>
                        <span className="en-text">Gotra *</span>
                      </label>
                      <input
                        value={form.gotra}
                        onChange={(e) => setForm({ ...form, gotra: e.target.value })}
                        required
                        className="w-full border border-border bg-white px-4 py-3 font-sans text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary rounded-sm transition-colors"
                        placeholder="उदाहरण: भारद्वाज / e.g. Bhardwaj"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-display text-xs font-bold text-foreground uppercase tracking-widest mb-2">
                        <span className="hi-text">वंश</span>
                        <span className="en-text">Vansh</span>
                      </label>
                      <input
                        value={form.vansh}
                        onChange={(e) => setForm({ ...form, vansh: e.target.value })}
                        className="w-full border border-border bg-white px-4 py-3 font-sans text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary rounded-sm transition-colors"
                        placeholder="वंश / Lineage"
                      />
                    </div>
                    <div>
                      <label className="block font-display text-xs font-bold text-foreground uppercase tracking-widest mb-2">
                        <span className="hi-text">स्थान</span>
                        <span className="en-text">Location</span>
                      </label>
                      <input
                        value={form.location}
                        onChange={(e) => setForm({ ...form, location: e.target.value })}
                        className="w-full border border-border bg-white px-4 py-3 font-sans text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary rounded-sm transition-colors"
                        placeholder="शहर/गाँव / City/Village"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-display text-xs font-bold text-foreground uppercase tracking-widest mb-2">
                        <span className="hi-text">पीढ़ी 2</span>
                        <span className="en-text">Generation 2</span>
                      </label>
                      <input
                        value={form.peedhi2}
                        onChange={(e) => setForm({ ...form, peedhi2: e.target.value })}
                        className="w-full border border-border bg-white px-4 py-3 font-sans text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary rounded-sm transition-colors"
                        placeholder="नाम"
                      />
                    </div>
                    <div>
                      <label className="block font-display text-xs font-bold text-foreground uppercase tracking-widest mb-2">
                        <span className="hi-text">पीढ़ी 3</span>
                        <span className="en-text">Generation 3</span>
                      </label>
                      <input
                        value={form.peedhi3}
                        onChange={(e) => setForm({ ...form, peedhi3: e.target.value })}
                        className="w-full border border-border bg-white px-4 py-3 font-sans text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary rounded-sm transition-colors"
                        placeholder="नाम"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-display text-xs font-bold text-foreground uppercase tracking-widest mb-2">
                        <span className="hi-text">पीढ़ी 4</span>
                        <span className="en-text">Generation 4</span>
                      </label>
                      <input
                        value={form.peedhi4}
                        onChange={(e) => setForm({ ...form, peedhi4: e.target.value })}
                        className="w-full border border-border bg-white px-4 py-3 font-sans text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary rounded-sm transition-colors"
                        placeholder="नाम"
                      />
                    </div>
                    <div>
                      <label className="block font-display text-xs font-bold text-foreground uppercase tracking-widest mb-2">
                        <span className="hi-text">पीढ़ी 5</span>
                        <span className="en-text">Generation 5</span>
                      </label>
                      <input
                        value={form.peedhi5}
                        onChange={(e) => setForm({ ...form, peedhi5: e.target.value })}
                        className="w-full border border-border bg-white px-4 py-3 font-sans text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary rounded-sm transition-colors"
                        placeholder="नाम"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-display text-xs font-bold text-foreground uppercase tracking-widest mb-2">
                        <span className="hi-text">पीढ़ी 6</span>
                        <span className="en-text">Generation 6</span>
                      </label>
                      <input
                        value={form.peedhi6}
                        onChange={(e) => setForm({ ...form, peedhi6: e.target.value })}
                        className="w-full border border-border bg-white px-4 py-3 font-sans text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary rounded-sm transition-colors"
                        placeholder="नाम"
                      />
                    </div>
                    <div>
                      <label className="block font-display text-xs font-bold text-foreground uppercase tracking-widest mb-2">
                        <span className="hi-text">पीढ़ी 7</span>
                        <span className="en-text">Generation 7</span>
                      </label>
                      <input
                        value={form.peedhi7}
                        onChange={(e) => setForm({ ...form, peedhi7: e.target.value })}
                        className="w-full border border-border bg-white px-4 py-3 font-sans text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary rounded-sm transition-colors"
                        placeholder="नाम"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#25D366] text-white px-6 py-4 font-display text-sm font-bold tracking-wide hover:bg-green-600 transition-all duration-300 rounded-sm shadow-lg shadow-green-500/20"
                  >
                    WhatsApp पर भेजें →
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

