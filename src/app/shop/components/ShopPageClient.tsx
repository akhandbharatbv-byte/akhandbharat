'use client';
import React, { useState } from 'react';
import Image from 'next/image';

const WHATSAPP_NUMBER = '919111901910';

const products = [
  {
    id: 1,
    icon: '📖',
    nameHi: 'भागवत गीता (हिंदी)',
    nameEn: 'Bhagavat Gita (Hindi)',
    descHi: 'सरल हिंदी अनुवाद सहित',
    descEn: 'With simple Hindi translation',
    price: 149,
    badge: null,
  },
  {
    id: 2,
    icon: '📚',
    nameHi: 'भागवत गीता (संस्कृत+हिंदी)',
    nameEn: 'Bhagavat Gita (Sanskrit+Hindi)',
    descHi: 'मूल संस्कृत एवं हिंदी भाष्य',
    descEn: 'Original Sanskrit with Hindi commentary',
    price: 299,
    badge: 'bestseller',
  },
  {
    id: 3,
    icon: '🕉️',
    nameHi: 'श्रीमद् भागवतम्',
    nameEn: 'Shrimad Bhagwatam',
    descHi: '12 स्कंध सम्पूर्ण',
    descEn: 'Complete 12 Skandhas',
    price: 899,
    badge: 'premium',
  },
  {
    id: 4,
    icon: '🔱',
    nameHi: 'शिव पुराण',
    nameEn: 'Shiv Puraan',
    descHi: 'महादेव की महिमा',
    descEn: 'Glory of Mahadev',
    price: 499,
    badge: null,
  },
  {
    id: 5,
    icon: '🙏',
    nameHi: 'हनुमान चालीसा',
    nameEn: 'Hanuman Chalisa',
    descHi: 'विस्तृत अर्थ सहित',
    descEn: 'With detailed meaning',
    price: 79,
    badge: null,
  },
  {
    id: 6,
    icon: '🪷',
    nameHi: 'दुर्गा सप्तशती',
    nameEn: 'Durga Saptashati',
    descHi: 'माँ दुर्गा की स्तुति',
    descEn: 'Praise of Maa Durga',
    price: 199,
    badge: null,
  },
  {
    id: 7,
    icon: '✨',
    nameHi: 'वैदिक यंत्र',
    nameEn: 'Vedic Yantra',
    descHi: 'प्राणप्रतिष्ठित यंत्र',
    descEn: 'Consecrated Yantra',
    price: 349,
    badge: 'popular',
  },
  {
    id: 8,
    icon: '🪔',
    nameHi: 'पूजा थाली',
    nameEn: 'Puja Thali',
    descHi: 'सम्पूर्ण पूजन सामग्री',
    descEn: 'Complete puja items',
    price: 599,
    badge: null,
  },
  {
    id: 9,
    icon: '📿',
    nameHi: 'रुद्राक्ष माला',
    nameEn: 'Rudraksha Mala',
    descHi: 'पंचमुखी रुद्राक्ष',
    descEn: 'Panchmukhi Rudraksha',
    price: 449,
    badge: 'popular',
  },
  {
    id: 10,
    icon: '🌿',
    nameHi: 'धूपबत्ती सेट',
    nameEn: 'Dhoopbatti Set',
    descHi: 'प्राकृतिक सुगंध',
    descEn: 'Natural fragrance',
    price: 129,
    badge: null,
  },
];

export default function ShopPageClient() {
  const [cart, setCart] = useState<number[]>([]);
  const [addedId, setAddedId] = useState<number | null>(null);

  const handleAddToCart = (id: number) => {
    setCart((prev) => [...prev, id]);
    setAddedId(id);
    setTimeout(() => setAddedId(null), 1500);
  };

  const handleRemoveItem = (indexToRemove: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const cartItems = cart
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean) as (typeof products)[number][];

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  const checkoutWhatsApp = () => {
    if (cartItems.length === 0) {
      window.alert('Cart is empty');
      return;
    }

    const itemsMessage = cartItems
      .map((item) => `* ${item.nameHi} — ₹${item.price}`)
      .join('\n');

    const finalMessage = `Namaste! 🙏 Main order karna chahta/chahti hoon:\n\n🛒 Mera Order:\n\n${itemsMessage}\n\n💰 Kul Rashi: ₹${total}\n\nKripya order confirm karein.`;

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(finalMessage)}`;
    window.open(whatsappURL, '_blank', 'noopener,noreferrer');
  };

  const badgeLabel: Record<string, { hi: string; en: string; color: string }> = {
    bestseller: { hi: 'बेस्टसेलर', en: 'Bestseller', color: 'bg-primary text-white' },
    premium: { hi: 'प्रीमियम', en: 'Premium', color: 'bg-[#1A1A1A] text-white' },
    popular: { hi: 'लोकप्रिय', en: 'Popular', color: 'bg-orange-100 text-primary' },
  };

  return (
    <>
      {/* Page Header */}
      <div className="bg-[#FFF8F2] border-b border-border py-10 sm:py-14 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute right-8 top-1/2 -translate-y-1/2 text-primary opacity-5 font-display text-[10rem] leading-none select-none pointer-events-none">
          ॐ
        </div>
        {/* Akhand Bharat map image — decorative right side */}
        <div className="absolute right-0 top-0 h-full flex items-center pointer-events-none select-none">
          <Image
            src="/assets/images/Akhand_Bharat-removebg-preview-1777837187582.png"
            alt="Akhand Bharat Map"
            width={220}
            height={280}
            className="h-full w-auto object-contain"
            style={{ opacity: 0.12 }}
          />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-2 text-xs font-sans text-muted-foreground mb-3">
            <a href="/" className="hover:text-primary transition-colors">
              <span className="hi-text">होम</span>
              <span className="en-text">Home</span>
            </a>
            <span>›</span>
            <span className="text-primary">
              <span className="hi-text">ग्रंथ भंडार</span>
              <span className="en-text">Book Store</span>
            </span>
          </div>
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-px w-8 bg-primary" />
            <span className="font-sans text-xs font-bold tracking-[0.2em] uppercase text-primary">
              <span className="hi-text">पवित्र भंडार</span>
              <span className="en-text">Sacred Store</span>
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-wide mb-3">
            <span className="hi-text">ग्रंथ भंडार</span>
            <span className="en-text">Book Store</span>
          </h1>
          <p className="font-sans text-sm sm:text-base text-muted-foreground max-w-xl">
            <span className="hi-text">पवित्र पुस्तकें, धार्मिक ग्रंथ और आध्यात्मिक वस्तुएँ — सभी प्रामाणिक और उच्च गुणवत्ता</span>
            <span className="en-text">Sacred books, religious texts and spiritual items — all authentic and high quality</span>
          </p>
          {cart.length > 0 && (
            <div className="mt-4 inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-2 rounded-sm text-sm text-primary font-display font-semibold">
              🛒 <span className="hi-text">कार्ट में {cart.length} वस्तुएं</span>
              <span className="en-text">{cart.length} items in cart</span>
            </div>
          )}
        </div>
      </div>

      {/* Products Grid */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* BENTO GRID AUDIT: 10 products, 4-col grid
              Row 1: [BhagavatGitaHindi cs-1] [BhagavatGitaSanskrit cs-1] [ShrimadBhagwatam cs-1] [ShivPuraan cs-1]
              Row 2: [HanumanChalisa cs-1] [DurgaSaptashati cs-1] [VedicYantra cs-1] [PujaThali cs-1]
              Row 3: [RudrakshaMAla cs-2] [IncenseSet cs-2]
              Placed 10/10 ✓ */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white border border-border rounded-sm overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col"
                style={{ borderTop: '3px solid #E86100' }}
              >
                {/* Product Icon Area */}
                <div className="bg-[#FFF8F2] p-6 sm:p-8 flex items-center justify-center relative min-h-[100px] sm:min-h-[120px]">
                  <span className="text-4xl sm:text-5xl group-hover:scale-110 transition-transform duration-300">
                    {product.icon}
                  </span>
                  {product.badge && (
                    <span className={`absolute top-2 right-2 text-[9px] sm:text-[10px] font-display font-bold px-2 py-0.5 rounded-sm tracking-wide ${badgeLabel[product.badge].color}`}>
                      <span className="hi-text">{badgeLabel[product.badge].hi}</span>
                      <span className="en-text">{badgeLabel[product.badge].en}</span>
                    </span>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-4 sm:p-5 flex flex-col flex-1">
                  <h3 className="font-display text-xs sm:text-sm font-bold text-foreground mb-1 tracking-wide leading-snug">
                    <span className="hi-text">{product.nameHi}</span>
                    <span className="en-text">{product.nameEn}</span>
                  </h3>
                  <p className="font-sans text-xs text-muted-foreground mb-3">
                    <span className="hi-text">{product.descHi}</span>
                    <span className="en-text">{product.descEn}</span>
                  </p>
                  <div className="mt-auto">
                    <div className="font-display text-base sm:text-lg font-bold text-primary mb-3">
                      ₹{product.price}
                    </div>
                    <button
                      onClick={() => handleAddToCart(product.id)}
                      className={`w-full py-2.5 font-display text-xs font-bold tracking-wide transition-all duration-300 rounded-sm ${
                        addedId === product.id
                          ? 'bg-green-500 text-white' :'bg-primary text-white hover:bg-orange-700'
                      }`}
                    >
                      {addedId === product.id ? (
                        <span>✓ <span className="hi-text">जोड़ा गया</span><span className="en-text">Added!</span></span>
                      ) : (
                        <>
                          <span className="hi-text">कार्ट में डालें</span>
                          <span className="en-text">Add to Cart</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 text-center">
            <p className="font-sans text-sm text-muted-foreground mb-4">
              <span className="hi-text">अधिक जानकारी के लिए WhatsApp पर संपर्क करें</span>
              <span className="en-text">Contact on WhatsApp for more information</span>
            </p>
            <a
              href="https://wa.me/919111901910"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-7 py-3 font-display text-sm font-bold tracking-wide hover:bg-green-600 transition-all duration-300 rounded-sm"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              <span className="hi-text">WhatsApp पर ऑर्डर करें</span>
              <span className="en-text">Order on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Floating Cart (WhatsApp Checkout) */}
      <div className="fixed bottom-5 left-5 w-[320px] sm:w-[340px] bg-white rounded-sm shadow-2xl border border-border p-5 z-50">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-base sm:text-lg font-bold text-foreground font-display tracking-wide">
            <span className="hi-text">कार्ट</span>
            <span className="en-text">Cart</span>
          </h2>
          <div className="bg-primary text-white w-9 h-9 rounded-full flex items-center justify-center font-bold font-display">
            {cartItems.length}
          </div>
        </div>

        <div className="space-y-3 max-h-60 overflow-y-auto">
          {cartItems.length === 0 ? (
            <p className="text-muted-foreground font-sans text-sm">
              <span className="hi-text">अभी कोई वस्तु नहीं जोड़ी गई</span>
              <span className="en-text">No items added yet</span>
            </p>
          ) : (
            cartItems.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="bg-[#FFF8F2] rounded-sm p-3 flex justify-between items-center border border-border"
                style={{ borderLeft: '3px solid #E86100' }}
              >
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-foreground text-sm truncate">
                    <span className="hi-text">{item.nameHi}</span>
                    <span className="en-text">{item.nameEn}</span>
                  </h3>
                  <p className="text-primary font-display text-xs font-bold mt-1">₹{item.price}</p>
                </div>
                <button
                  onClick={() => handleRemoveItem(index)}
                  className="bg-[#1A1A1A] hover:bg-black text-white px-3 py-1 rounded-sm text-xs font-display font-bold transition-colors"
                >
                  <span className="hi-text">हटाएँ</span>
                  <span className="en-text">Remove</span>
                </button>
              </div>
            ))
          )}
        </div>

        <div className="mt-5 flex justify-between items-center text-sm font-bold text-foreground font-display">
          <span className="hi-text">कुल</span>
          <span className="en-text">Total</span>
          <span className="text-primary">₹{total}</span>
        </div>

        <button
          onClick={checkoutWhatsApp}
          className="mt-4 w-full bg-[#25D366] hover:bg-green-600 text-white py-3 rounded-sm font-display font-bold text-sm shadow-xl transition"
        >
          <span className="hi-text">WhatsApp पर Order Karein 🛒</span>
          <span className="en-text">WhatsApp par Order Karein 🛒</span>
        </button>
      </div>
    </>
  );
}