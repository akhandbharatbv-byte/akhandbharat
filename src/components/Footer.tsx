import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white border-t-4 border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16 mb-10">
          {/* Left: Logo + Tagline */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
                  <path
                    d="M24 6C22 6 18 7 16 9C14 11 13 13 12 15C11 17 10 19 10 21C10 23 11 25 10 27C9 29 8 31 9 33C10 35 12 36 13 38C14 40 14 42 16 43C18 44 20 44 22 43C24 42 26 43 28 42C30 41 31 39 33 38C35 37 37 36 38 34C39 32 38 30 38 28C38 26 39 24 38 22C37 20 35 19 34 17C33 15 33 13 31 11C29 9 27 7 25 6C24.5 6 24.2 6 24 6Z"
                    fill="white"
                    opacity="0.9"
                  />
                  <text x="24" y="30" textAnchor="middle" fill="#E86100" fontSize="10" fontWeight="bold">ॐ</text>
                </svg>
              </div>
              <div>
                <div className="font-display text-sm font-bold text-white leading-tight">Akhand Bharat</div>
                <div className="font-display text-xs text-primary leading-tight">Adhyatmik Vishvavidhyalay</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              <span className="hi-text">सनातन धर्म के प्रकाश को जन-जन तक पहुँचाना हमारा लक्ष्य है।</span>
              <span className="en-text">Our mission is to spread the light of Sanatan Dharma to every soul.</span>
            </p>
            <div className="text-primary font-display text-2xl om-glow">ॐ नमः शिवाय</div>
          </div>

          {/* Center: Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold text-white mb-4 tracking-widest uppercase border-b border-primary/30 pb-2">
              <span className="hi-text">त्वरित लिंक</span>
              <span className="en-text">Quick Links</span>
            </h3>
            <ul className="space-y-2">
              {[
                { hi: 'होम', en: 'Home', href: '/' },
                { hi: 'हमारा परिचय', en: 'About Us', href: '/about' },
                { hi: 'सर्टिफिकेट कोर्स', en: 'Certificate', href: '/certificate' },
                { hi: 'धर्म स्थल', en: 'Dharmasthal', href: '/dharmasthal' },
                { hi: 'कुलदेवता/कुलदेवी', en: 'Kuldevta', href: '/kuldevta' },
                { hi: 'शिला कार्ड', en: 'Shila Card', href: '/adhaar-shila' },
                { hi: 'आध्यात्मिक सेवाएं', en: 'Services', href: '/#services' },
                { hi: 'ज्ञान भंडार', en: 'Knowledge', href: '/#grantha' },
                { hi: 'ग्रंथ भंडार', en: 'Shop', href: '/shop' },
                { hi: 'संपर्क करें', en: 'Contact', href: '/#contact' },
              ]?.map((link) => (
                <li key={link?.href}>
                  <Link
                    href={link?.href}
                    className="text-gray-400 hover:text-primary transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="text-primary/40 group-hover:text-primary transition-colors">›</span>
                    <span className="hi-text">{link?.hi}</span>
                    <span className="en-text">{link?.en}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Contact */}
          <div>
            <h3 className="font-display text-sm font-bold text-white mb-4 tracking-widest uppercase border-b border-primary/30 pb-2">
              <span className="hi-text">संपर्क सूत्र</span>
              <span className="en-text">Contact</span>
            </h3>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <span className="text-primary">📞</span>
                <a href="tel:+919111901910" className="hover:text-primary transition-colors">+91 9111901910</a>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-primary">💬</span>
                <a
                  href="https://wa.me/919111901910"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  WhatsApp: 9111901910
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-primary">🕐</span>
                <span>
                  <span className="hi-text">प्रतिदिन सुबह 9 बजे से रात 8 बजे</span>
                  <span className="en-text">Daily 9AM - 8PM</span>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-primary">🇮🇳</span>
                <span>
                  <span className="hi-text">अखिल भारत सेवा</span>
                  <span className="en-text">Pan India Service</span>
                </span>
              </div>
            </div>
            <a
              href="https://wa.me/919111901910"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-5 bg-[#25D366] text-white px-4 py-2.5 rounded-sm text-sm font-semibold hover:bg-green-600 transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <div>
            <span className="hi-text">© 2025 अखण्ड भारत आध्यात्मिक विश्वविद्यालय — सर्वाधिकार सुरक्षित</span>
            <span className="en-text">© 2025 Akhand Bharat Adhyatmik Vishvavidhyalay — All Rights Reserved</span>
          </div>
          <div className="font-display text-primary text-sm">
            <span className="hi-text">जय भारत 🇮🇳</span>
            <span className="en-text">Jai Bharat 🇮🇳</span>
          </div>
        </div>
      </div>
    </footer>
  );
}