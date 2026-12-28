import React, { useState, useEffect } from "react";
import {
  ShoppingBag,
  ShieldCheck,
  Sparkles,
  Truck,
  Award,
  CheckCircle2,
  Star,
  ChevronDown,
  X,
  Plus,
  Minus,
  Trash2,
  HeartHandshake,
  Leaf,
  PhoneCall,
  Flame,
  Package,
  HandCoins,
  ArrowRight,
  Menu,
  Clock,
  MapPin,
} from "lucide-react";

// Google Fonts: Hind Siliguri inject
const FontInjector = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@300;400;500;600;700&display=swap');
    
    * {
      font-family: 'Hind Siliguri', sans-serif;
    }

    .amber-gradient {
      background: linear-gradient(135deg, #78350f 0%, #b45309 50%, #d97706 100%);
    }

    .warm-glow {
      box-shadow: 0 10px 30px -10px rgba(180, 83, 9, 0.3);
    }
  `}</style>
);

// Products Data
const PRODUCTS = [
  {
    id: 1,
    name: "যশোরের প্রিমিয়াম পাটালি গুড়",
    subtitle: "১০০% চিনিমুক্ত ও গাঢ় সুবাসযুক্ত শক্ত পাটালি",
    tag: "সর্বোচ্চ বিক্রিত",
    rating: 4.9,
    reviews: 142,
    sizes: [
      { weight: "১ কেজি", price: 650, original: 750 },
      { weight: "৫০০ গ্রাম", price: 350, original: 400 },
    ],
    features: [
      "হাতে তৈরি নিখুঁত পাটালি",
      "কোনো প্রকার চিনি বা হাইড্রোজ মুক্ত",
      "মিষ্টি গন্ধ ও খাঁটি স্বাদ",
    ],
    accentColor: "from-amber-700 to-amber-900",
    icon: "🪵",
  },
  {
    id: 2,
    name: "দানাদার খাঁটি নলেন গুড়",
    subtitle: "শীতের প্রথম রস থেকে তৈরি নরম দানাদার গুড়",
    tag: "স্পেশাল কালেকশন",
    rating: 5.0,
    reviews: 98,
    sizes: [
      { weight: "১ কেজি", price: 720, original: 820 },
      { weight: "৫০০ গ্রাম", price: 380, original: 430 },
    ],
    features: [
      "জিভে দিলে মিলিয়ে যাওয়া টেক্সচার",
      "পায়েস ও পিঠার জন্য সেরা",
      "ভোরে নামানো কাঁচা রসে তৈরি",
    ],
    accentColor: "from-yellow-700 to-amber-800",
    icon: "🍯",
  },
  {
    id: 3,
    name: "ঐতিহ্যবাহী ঝোলা গুড় (তরল নলেন)",
    subtitle: "কাঁচের জারে সংরক্ষিত ঘন সোনালী তরল গুড়",
    tag: "জনপ্রিয় পিঠার সঙ্গী",
    rating: 4.8,
    reviews: 86,
    sizes: [
      { weight: "১ কেজি (জার)", price: 680, original: 780 },
      { weight: "৫০০ গ্রাম (জার)", price: 360, original: 420 },
    ],
    features: [
      "কাঁচের নিরাপদ ফুটপ্রুফ বয়াম",
      "চিতই ও রুটির সাথে অনবদ্য",
      "প্রাকৃতিক উজ্জ্বল গাঢ় রঙ",
    ],
    accentColor: "from-amber-800 to-orange-950",
    icon: "🏺",
  },
  {
    id: 4,
    name: "ফুদ্দো ফ্যামিলি মেগা কম্বো",
    subtitle: "১ কেজি পাটালি + ১ কেজি ঝোলা + ৫০০ গ্রাম নলেন",
    tag: "সেরা অফার (১০% ছাড়)",
    rating: 5.0,
    reviews: 215,
    sizes: [{ weight: "মোট ২.৫ কেজি প্যাকেজ", price: 1550, original: 1850 }],
    features: [
      "সব স্বাদের এক রাজকীয় উপহার",
      "বিনামূল্যে সুন্দর প্যাকেজিং",
      "সীমিত সময়ের জন্য অফার মূল্য",
    ],
    accentColor: "from-amber-900 to-stone-900",
    icon: "🎁",
  },
];

// Testimonials Data
const TESTIMONIALS = [
  {
    name: "শায়লা পারভীন",
    location: "উত্তরা, ঢাকা",
    rating: 5,
    comment:
      "যশোরের আসল গুড়ের যে সুবাস সেটা অনেকদিন পর পেলাম। নলেন গুড় দিয়ে পায়েস বানিয়েছিলাম, পুরো ঘর ঘ্রাণে ভরে গিয়েছিল! ধন্যবাদ ফুদ্দো ফুডসকে।",
  },
  {
    name: "তানভীর আহমেদ",
    location: "ধানমন্ডি, ঢাকা",
    rating: 5,
    comment:
      "চিনি মেশানো গুড় চিনতে ভুল হয় না। কিন্তু এদের পাটালি গুড়টা সত্যি ১০০% খাঁটি ও অরগানিক। মিষ্টির অনুপাতটা একদম পারফেক্ট ছিল।",
  },
  {
    name: "ডাঃ মোস্তাফিজুর রহমান",
    location: "চট্টগ্রাম সদর",
    rating: 5,
    comment:
      "অনলাইনে এমন নিখুঁত ও স্বাস্থ্যসম্মত কাঁচের জারে ঝোলা গুড়ের ডেলিভারি পাব ভাবিনি। প্যাকেজিং আর পণ্যের মান প্রশংসনীয়।",
  },
];

// FAQs Data
const FAQS = [
  {
    q: "ফুদ্দো ফুডসের খেজুর গুড় আসলেই কি শতভাগ চিনি ও কেমিক্যালমুক্ত?",
    a: "হ্যাঁ, সম্পূর্ণ নিশ্চিত থাকুন। আমাদের গুড় যশোরের নিজস্ব গাছিদের মাধ্যমে শীতের ভোরের তাজা রস থেকে ঐতিহ্যবাহী মাটির চুলায় কাঠের জ্বাল দিয়ে তৈরি হয়। এতে কোনো চিনি, হাইড্রোজ, সোডা বা কেমিক্যাল ব্যবহার করা হয় না।",
  },
  {
    q: "গুড় খাঁটি কিনা ঘরে বসে কীভাবে পরীক্ষা করব?",
    a: "খাঁটি গুড়ের একটি টুকরো কুসুম গরম পানিতে বা দুধে দিলে দুধ কেটে যাবে না। এছাড়া খাঁটি খেজুর গুড় মুখে দিলে কোনো কড়া খসখসে চিনির ভাব থাকে না, বরং জিহ্বায় মসৃণভাবে গলে যায় এবং গাঢ় মিষ্টি সুবাস ছড়িয়ে পড়ে।",
  },
  {
    q: "ডেলিভারি পেতে কতদিন সময় লাগবে এবং খরচ কত?",
    a: "ঢাকার ভেতরে ২৪ থেকে ৪৮ ঘণ্টার মধ্যে (চার্জ ৭০ টাকা) এবং ঢাকার বাইরে ২ থেকে ৩ দিনের মধ্যে (চার্জ ১৩০ টাকা) ক্যাশ অন ডেলিভারিতে হোম ডেলিভারি পৌঁছে দেওয়া হয়।",
  },
  {
    q: "গুড় দীর্ঘদিন ভালো রাখার উপায় কী?",
    a: "পাটালি গুড় শুকনো ও বায়ুরোধী পাত্রে সাধারণ তাপমাত্রায় রেখে দিলে ২-৩ মাস ভালো থাকে। ঝোলা ও নলেন গুড় কাঁচের বয়ামে ফ্রিজের নরমাল চেম্বারে রাখলে ৬ মাস পর্যন্ত তার আসল সুবাস ও স্বাদ অটুট থাকে।",
  },
];

export default function App() {
  // Cart state
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedVariants, setSelectedVariants] = useState({
    1: 0,
    2: 0,
    3: 0,
    4: 0,
  });

  // Notification Toast
  const [toastMessage, setToastMessage] = useState(null);

  // Checkout Form State
  const [orderForm, setOrderForm] = useState({
    name: "",
    phone: "",
    address: "",
    deliveryArea: "inside_dhaka",
    notes: "",
  });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);

  // Show Toast Helper
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Add to Cart
  const addToCart = (product, sizeIndex) => {
    const selectedSize = product.sizes[sizeIndex];
    const cartItemId = `${product.id}-${sizeIndex}`;

    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === cartItemId);
      if (existing) {
        return prevCart.map((item) =>
          item.id === cartItemId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      } else {
        return [
          ...prevCart,
          {
            id: cartItemId,
            productId: product.id,
            name: product.name,
            weight: selectedSize.weight,
            price: selectedSize.price,
            quantity: 1,
            icon: product.icon,
          },
        ];
      }
    });

    showToast(
      `"${product.name} (${selectedSize.weight})" কার্টে যোগ করা হয়েছে!`,
    );
  };

  // Direct Quick Order Action
  const handleQuickBuy = (product, sizeIndex) => {
    addToCart(product, sizeIndex);
    const checkoutEl = document.getElementById("checkout-section");
    if (checkoutEl) {
      checkoutEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Cart Qty Adjust
  const updateQuantity = (id, delta) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean),
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Calculations
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const deliveryCharge =
    cart.length === 0
      ? 0
      : orderForm.deliveryArea === "inside_dhaka"
        ? 70
        : 130;
  const totalAmount = subtotal + deliveryCharge;
  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Submit Order
  const handleOrderSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      showToast("অনুগ্রহ করে অন্তত একটি পণ্য কার্টে যোগ করুন!");
      return;
    }
    if (!orderForm.name || !orderForm.phone || !orderForm.address) {
      showToast("দয়া করে আপনার নাম, মোবাইল নম্বর এবং ঠিকানা পূরণ করুন!");
      return;
    }

    setOrderPlaced(true);
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-stone-800 antialiased selection:bg-amber-200 selection:text-amber-900">
      <FontInjector />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-amber-950 text-amber-50 px-5 py-3 rounded-xl shadow-2xl border border-amber-600/40 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm md:text-base font-medium">
            {toastMessage}
          </span>
        </div>
      )}

      {/* Sticky Header / Navigation */}
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#FFFBF2]/95 backdrop-blur-md border-b-2 border-amber-400 shadow-[0_6px_20px_-12px_rgba(59,31,14,0.35)]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-3">
          <a href="#" className="shrink-0">
            <img src="/logo.png" alt="লোগো" className="w-20 md:w-32" />
          </a>

          <nav className="hidden lg:flex items-center gap-1 text-base font-semibold text-stone-700">
            {[
              ["#about", "আমাদের বৈশিষ্ট্য"],
              ["#products", "গুড়ের ধরন ও দাম"],
              ["#testimonials", "গ্রাহকদের মতামত"],
              ["#faq", "সাধারণ জিজ্ঞাসা"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="px-3 py-2 rounded-full hover:bg-amber-100 hover:text-amber-900 transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="tel:01700000000"
              className="hidden xl:flex items-center gap-2 text-amber-950 font-bold text-md"
            >
              <span className="p-2 rounded-full bg-amber-100">
                <PhoneCall className="w-4 h-4" />
              </span>
              ০১৭০০-০০০০০০
            </a>

            {/* Main sales button, visible on mobile too */}
            <a
              href="#products"
              className="whitespace-nowrap rounded-full bg-gradient-to-b from-amber-400 to-amber-500 px-4 md:px-6 py-2 md:py-2.5 text-sm md:text-base font-extrabold text-[#3B1F0E] border-b-4 border-amber-700 hover:brightness-105 active:border-b-2 active:translate-y-0.5 transition-all"
            >
              অর্ডার করুন
            </a>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full bg-[#3B1F0E] text-amber-50 hover:bg-amber-900 transition-colors"
              aria-label="কার্ট দেখুন"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-red-600 text-white text-xs font-black flex items-center justify-center ring-2 ring-[#FFFBF2]">
                  {totalCartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-[#3B1F0E] hover:bg-amber-100"
              aria-label="মেনু"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FFFBF2] border-t border-amber-200 px-4 py-3">
            {[
              ["#about", "আমাদের বৈশিষ্ট্য"],
              ["#products", "গুড়ের ধরন ও দাম"],
              ["#testimonials", "গ্রাহকদের মতামত"],
              ["#faq", "সাধারণ জিজ্ঞাসা"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 border-b border-amber-100 font-semibold text-stone-800"
              >
                {label}
              </a>
            ))}
            <a
              href="tel:01700000000"
              className="mt-3 flex items-center justify-center gap-2 py-3 rounded-xl bg-[#3B1F0E] text-amber-50 font-bold text-sm"
            >
              <PhoneCall className="w-4 h-4" />
              কল করে অর্ডার দিন: ০১৭০০-০০০০০০
            </a>
          </div>
        )}
      </header>

      {/* FUDDO FOODS - HERO SECTION */}
      <section className="relative w-full min-h-[520px] sm:min-h-[580px] lg:min-h-[680px] overflow-hidden bg-[#17351D]">
        {/* Background Image */}
        <img
          src="https://7vgva7cju0vcfvwf.public.blob.vercel-storage.com/8ccae890-bdef-4406-a353-091d66bb1bdd.png"
          alt="Fuddo Foods Traditional Khejur Gur"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Dark Overlay for Text Visibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#102515]/90 via-[#102515]/65 to-transparent" />

        {/* Bottom Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#102515]/60 via-transparent to-transparent" />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto min-h-[520px] sm:min-h-[580px] lg:min-h-[680px] px-5  flex items-center">
          <div className="max-w-xl text-center lg:text-left py-16">
            {/* Small Label */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-400/15 border border-amber-300/40 backdrop-blur-md mb-6">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-amber-200 text-sm font-semibold">
                বাংলার ঐতিহ্যবাহী স্বাদ
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.3] tracking-tight">
              রাজশাহীর
              <span className="block text-[#FFD477] mt-1">ঐতিহ্যবাহী</span>
              <span className="block mt-1">খেজুরের গুড়</span>
            </h1>

            {/* Highlight Divider */}
            <div className="flex items-center justify-center lg:justify-start gap-3 mt-6 mb-5">
              <div className="w-16 h-1 rounded-full bg-amber-400" />
              <div className="w-2 h-2 rounded-full bg-amber-200" />
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-white/90 leading-[1.9] max-w-lg mx-auto lg:mx-0">
              শীতের আমেজে উপভোগ করুন খেজুরের গুড়ের মিষ্টি ঘ্রাণ ও ঐতিহ্যবাহী
              স্বাদ। বাংলার চিরচেনা স্বাদ পৌঁছে যাক আপনার ঘরে।
            </p>

            {/* Product Highlights */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mt-7">
              {["পাটালি গুড়", "ঝোলা গুড়", "দানাদার গুড়"].map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 rounded-full bg-white/10 border border-white/25 text-white text-sm font-semibold backdrop-blur-sm"
                >
                  {item}
                </span>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#F5B942] to-[#D88B20] text-[#30200A] font-extrabold text-base shadow-xl shadow-black/20 hover:scale-105 hover:shadow-2xl transition-all duration-300"
              >
                এখনই অর্ডার করুন
                <ShoppingBag className="w-5 h-5" />
              </a>

              <a
                href="#products"
                className="text-white font-semibold text-sm sm:text-base underline underline-offset-4 decoration-amber-400 hover:text-amber-300 transition-colors"
              >
                আমাদের পণ্য দেখুন
              </a>
            </div>

            {/* Website */}
            <p className="mt-8 text-amber-100/80 text-sm font-medium tracking-wide">
              www.fuddofoods.shop
            </p>
          </div>
        </div>

        {/* Bottom Accent */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
      </section>

      {/* WHY CHOOSE US / VALUE PROPOSITIONS */}
      {/* WHY CHOOSE US */}
      {/* Add to your import: Leaf, Flame, Package, HandCoins from "lucide-react" */}
      <section id="about" className="py-14 md:py-20 bg-[#FFF8EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-10 md:mb-14">
            <h2 className="text-3xl md:text-5xl font-bold text-[#3B1F0E] leading-[1.35]">
              কেন ফুদ্দো ফুডসের গুড়?
            </h2>
            <p className="mt-3 text-base md:text-lg text-stone-600 leading-relaxed">
              বাজারে ভেজালের ভিড়ে আমরা দিচ্ছি ১০০% খাঁটি ও বিশুদ্ধতার নিশ্চয়তা
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              {
                Icon: Leaf,
                title: "চিনি ও কেমিক্যালমুক্ত",
                text: "কোনো চিনি, হাইড্রোজ কিংবা কৃত্রিম রঙ মেশানো হয় না। শুধুমাত্র ভোরের মিষ্টি খেজুর রস ফুটিয়ে তৈরি।",
              },
              {
                Icon: Flame,
                title: "ঐতিহ্যবাহী গাছিদের তৈরি",
                text: "যশোরের বংশপরম্পরায় অভিজ্ঞ গাছিদের হাতে মাটির চুলায় কাঠের জ্বাল দিয়ে তৈরি হওয়ায় এর সুবাস অটুট থাকে।",
              },
              {
                Icon: Package,
                title: "নিরাপদ ফুড-গ্রেড প্যাকিং",
                text: "স্বাস্থ্যকর পরিবেশে কাঁচের বয়াম ও মজবুত ফুড-গ্রেড বক্সে প্যাক করা হয় যাতে গুড়ের মান ও স্বাদ নষ্ট না হয়।",
              },
              {
                Icon: HandCoins,
                title: "দেখে নেওয়ার সুবিধা",
                text: "সারা বাংলাদেশে ক্যাশ অন ডেলিভারি সুবিধা। পণ্য হাতে পেয়ে ঘ্রাণ ও মান যাচাই করে মূল্য পরিশোধ করুন।",
              },
            ].map(({ Icon, title, text }) => (
              <div
                key={title}
                className="flex sm:flex-col gap-4 rounded-2xl bg-white p-5 md:p-6 border border-amber-200 border-b-4 border-b-amber-500"
              >
                <div className="shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#3B1F0E] text-amber-300 flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#3B1F0E] mb-2">
                    {title}
                  </h3>
                  <p className="text-[15px] text-stone-600 leading-[1.8]">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href="#products"
              className="inline-block rounded-full bg-gradient-to-b from-amber-400 to-amber-500 px-9 py-3.5 text-lg font-bold text-[#3B1F0E] border-b-4 border-amber-700 hover:brightness-105 active:border-b-2 active:translate-y-0.5 transition-all"
            >
              এখনই অর্ডার করুন
            </a>
          </div>
        </div>
      </section>

      {/* PRODUCT SHOWCASE SECTION */}
      {/* PRODUCT SHOWCASE */}
      <section id="products" className="py-14 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <h2 className="text-3xl md:text-5xl font-bold text-[#3B1F0E] leading-[1.35]">
              আপনার পছন্দের গুড় বেছে নিন
            </h2>
            {/* Make sure the district matches your hero (রাজশাহী / যশোর) */}
            <p className="mt-3 text-base md:text-lg text-stone-600">
              সরাসরি যশোর থেকে সংগ্রহ করা, শতভাগ ভেজালমুক্তির নিশ্চয়তা।
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {PRODUCTS.map((product) => {
              const sizeIndex = selectedVariants[product.id] || 0;
              const variant = product.sizes[sizeIndex];
              const saving = variant.original - variant.price;

              return (
                <div
                  key={product.id}
                  className="flex flex-col overflow-hidden rounded-2xl bg-white border border-amber-200 hover:border-amber-400 hover:shadow-xl transition-all"
                >
                  {/* Photo (add product.image in PRODUCTS; icon shows otherwise) */}
                  <div className="relative aspect-[4/3] bg-[#FFF3D6] flex items-center justify-center">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-7xl">{product.icon}</span>
                    )}
                    <span className="absolute top-3 left-3 rounded-full bg-[#3B1F0E] px-3 py-1 text-xs font-bold text-amber-100">
                      {product.tag}
                    </span>
                    {saving > 0 && (
                      <span className="absolute top-3 right-3 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white">
                        ৳{saving} সাশ্রয়
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-1 text-sm font-semibold text-stone-700">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      {product.rating}
                      <span className="text-stone-400">
                        ({product.reviews})
                      </span>
                    </div>

                    <h3 className="mt-2 text-xl font-bold text-[#3B1F0E]">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-sm text-stone-500 leading-relaxed">
                      {product.subtitle}
                    </p>

                    <ul className="my-4 space-y-1.5 text-sm text-stone-600">
                      {product.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          {feat}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto">
                      <div className="grid grid-cols-2 gap-2 mb-4">
                        {product.sizes.map((s, idx) => (
                          <button
                            key={s.weight}
                            type="button"
                            aria-pressed={sizeIndex === idx}
                            onClick={() =>
                              setSelectedVariants({
                                ...selectedVariants,
                                [product.id]: idx,
                              })
                            }
                            className={`rounded-xl border-2 py-2 text-sm font-bold transition-colors ${
                              sizeIndex === idx
                                ? "border-amber-500 bg-amber-100 text-[#3B1F0E]"
                                : "border-stone-200 text-stone-600 hover:border-amber-300"
                            }`}
                          >
                            {s.weight}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-baseline gap-2 mb-3">
                        <span className="text-3xl font-bold text-[#3B1F0E]">
                          ৳{variant.price}
                        </span>
                        {saving > 0 && (
                          <span className="text-base text-stone-400 line-through">
                            ৳{variant.original}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleQuickBuy(product, sizeIndex)}
                        className="w-full rounded-xl bg-gradient-to-b from-amber-400 to-amber-500 py-3 text-base font-bold text-[#3B1F0E] border-b-4 border-amber-700 hover:brightness-105 active:border-b-2 active:translate-y-0.5 transition-all"
                      >
                        এখনই অর্ডার করুন
                      </button>
                      <button
                        type="button"
                        onClick={() => addToCart(product, sizeIndex)}
                        className="mt-2 w-full flex items-center justify-center gap-1.5 rounded-xl border border-[#3B1F0E]/30 py-2.5 text-sm font-bold text-[#3B1F0E] hover:bg-amber-50 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                        কার্টে রাখুন
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      {/* DIRECT CHECKOUT */}
      <section id="checkout-section" className="py-14 md:py-20 bg-[#FFF8EA]">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-5xl font-bold text-[#3B1F0E] leading-[1.35]">
              অর্ডার করতে ফর্মটি পূরণ করুন
            </h2>
            <p className="mt-3 text-base md:text-lg text-stone-600">
              কোনো অগ্রিম পেমেন্ট নেই। পণ্য হাতে পেয়ে মূল্য পরিশোধ করুন।
            </p>
          </div>

          {orderPlaced ? (
            <div className="max-w-2xl mx-auto rounded-2xl bg-white border-2 border-emerald-500 shadow-xl p-6 sm:p-10 text-center">
              <CheckCircle2 className="w-20 h-20 mx-auto mb-4 text-emerald-600" />
              <h3 className="text-2xl sm:text-3xl font-bold text-[#3B1F0E] mb-2">
                ধন্যবাদ! আপনার অর্ডারটি গ্রহণ করা হয়েছে।
              </h3>
              <p className="text-stone-600 mb-6">
                আমাদের প্রতিনিধি শীঘ্রই <b>{orderForm.phone}</b> নম্বরে কল করে
                অর্ডারটি কনফার্ম করবেন।
              </p>
              <div className="rounded-xl bg-[#FFF8EA] p-4 text-left space-y-2 mb-6">
                <p>
                  <b>নাম:</b> {orderForm.name}
                </p>
                <p>
                  <b>ঠিকানা:</b> {orderForm.address}
                </p>
                <p>
                  <b>মোট মূল্য:</b> ৳{totalAmount} (ক্যাশ অন ডেলিভারি)
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCart([]);
                  setOrderPlaced(false);
                  setOrderForm({
                    name: "",
                    phone: "",
                    address: "",
                    deliveryArea: "inside_dhaka",
                    notes: "",
                  });
                }}
                className="rounded-full bg-[#3B1F0E] px-8 py-3 font-bold text-white hover:bg-amber-900"
              >
                আরেকটি অর্ডার করুন
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
              {/* Order summary: first on mobile, right side on desktop */}
              <div className="lg:col-span-5 lg:order-2 lg:sticky lg:top-24 rounded-2xl bg-white border border-amber-200 p-5 sm:p-6">
                <h3 className="flex items-center justify-between text-xl font-bold text-[#3B1F0E] border-b border-amber-100 pb-3">
                  আপনার অর্ডার
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs">
                    {totalCartCount} টি আইটেম
                  </span>
                </h3>

                {cart.length === 0 ? (
                  <div className="py-8 text-center">
                    <p className="text-stone-500 mb-4">আপনার কার্ট খালি আছে।</p>
                    <a
                      href="#products"
                      className="inline-block rounded-full bg-amber-400 px-6 py-2.5 font-bold text-[#3B1F0E]"
                    >
                      গুড় বেছে নিন
                    </a>
                  </div>
                ) : (
                  <>
                    <div className="divide-y divide-stone-100">
                      {cart.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-2 py-3"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="text-2xl">{item.icon}</span>
                            <div>
                              <p className="text-sm font-bold text-stone-900">
                                {item.name}
                              </p>
                              <p className="text-xs text-stone-500">
                                {item.weight}, ৳{item.price}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <div className="flex items-center rounded-lg border border-amber-200">
                              <button
                                type="button"
                                aria-label="কমান"
                                onClick={() => updateQuantity(item.id, -1)}
                                className="p-2"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="px-1 text-sm font-bold">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                aria-label="বাড়ান"
                                onClick={() => updateQuantity(item.id, 1)}
                                className="p-2"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <span className="w-14 text-right text-sm font-bold">
                              ৳{item.price * item.quantity}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-stone-200 pt-3 space-y-2 text-sm">
                      <p className="flex justify-between">
                        <span>পণ্যের মূল্য</span>
                        <span>৳{subtotal}</span>
                      </p>
                      <p className="flex justify-between">
                        <span>ডেলিভারি চার্জ</span>
                        <span>৳{deliveryCharge}</span>
                      </p>
                      <p className="flex justify-between border-t border-stone-200 pt-3 text-xl font-bold text-[#3B1F0E]">
                        <span>সর্বমোট</span>
                        <span>৳{totalAmount}</span>
                      </p>
                    </div>
                  </>
                )}
              </div>

              {/* Customer form */}
              <form
                onSubmit={handleOrderSubmit}
                className="lg:col-span-7 lg:order-1 space-y-4 rounded-2xl bg-white border border-amber-200 p-5 sm:p-8 shadow-md"
              >
                <h3 className="text-xl font-bold text-[#3B1F0E]">
                  ডেলিভারি তথ্য
                </h3>

                <label className="block text-sm font-bold text-stone-700">
                  আপনার নাম *
                  <input
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="যেমন: মোঃ রফিকুল ইসলাম"
                    value={orderForm.name}
                    onChange={(e) =>
                      setOrderForm({ ...orderForm, name: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-3 text-base font-normal focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </label>

                <label className="block text-sm font-bold text-stone-700">
                  মোবাইল নম্বর *
                  <input
                    type="tel"
                    required
                    autoComplete="tel"
                    pattern="(\+?88)?[0০][1১][3-9৩-৯][0-9০-৯]{8}"
                    title="১১ সংখ্যার সঠিক মোবাইল নম্বর লিখুন (ফাঁকা বা হাইফেন ছাড়া)"
                    placeholder="01XXXXXXXXX"
                    value={orderForm.phone}
                    onChange={(e) =>
                      setOrderForm({ ...orderForm, phone: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-3 text-base font-normal focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </label>

                <label className="block text-sm font-bold text-stone-700">
                  সম্পূর্ণ ঠিকানা *
                  <textarea
                    required
                    rows={2}
                    autoComplete="street-address"
                    placeholder="বাসা, রোড, এলাকা, উপজেলা, জেলা"
                    value={orderForm.address}
                    onChange={(e) =>
                      setOrderForm({ ...orderForm, address: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-3 text-base font-normal focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </label>

                <fieldset>
                  <legend className="mb-2 text-sm font-bold text-stone-700">
                    ডেলিভারি এলাকা
                  </legend>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      ["inside_dhaka", "ঢাকার ভেতরে", "৳৭০"],
                      ["outside_dhaka", "ঢাকার বাইরে", "৳১৩০"],
                    ].map(([value, label, fee]) => (
                      <label
                        key={value}
                        className={`cursor-pointer rounded-xl border-2 p-3 text-center text-sm font-bold ${
                          orderForm.deliveryArea === value
                            ? "border-amber-500 bg-amber-50 text-[#3B1F0E]"
                            : "border-stone-200 text-stone-600"
                        }`}
                      >
                        <input
                          type="radio"
                          name="deliveryArea"
                          checked={orderForm.deliveryArea === value}
                          onChange={() =>
                            setOrderForm({ ...orderForm, deliveryArea: value })
                          }
                          className="mr-2 accent-amber-600"
                        />
                        {label}
                        <span className="block mt-1">{fee}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <p className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">
                  <ShieldCheck className="w-5 h-5 shrink-0" />
                  ক্যাশ অন ডেলিভারি: গুড় হাতে পেয়ে, দেখে টাকা দিন।
                </p>

                <button
                  type="submit"
                  disabled={cart.length === 0}
                  className="w-full rounded-xl bg-gradient-to-b from-amber-400 to-amber-500 py-4 text-lg font-bold text-[#3B1F0E] border-b-4 border-amber-700 hover:brightness-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {cart.length === 0
                    ? "আগে পণ্য বেছে নিন"
                    : `অর্ডার কনফার্ম করুন (৳${totalAmount})`}
                </button>
              </form>
            </div>
          )}
        </div>
      </section>

      {/* CUSTOMER REVIEWS */}
      <section id="testimonials" className="py-14 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <h2 className="text-3xl md:text-5xl font-bold text-[#3B1F0E] leading-[1.35]">
              আমাদের ক্রেতারা যা বলছেন
            </h2>
            <p className="mt-3 text-base md:text-lg text-stone-600">
              যারা আমাদের গুড় খেয়েছেন, তাদের অভিজ্ঞতা
            </p>
          </div>

          {/* Swipe on mobile, grid on desktop */}
          <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-3">
            {TESTIMONIALS.map((t) => (
              <figure
                key={`${t.name}-${t.comment}`}
                className="snap-center shrink-0 w-[85%] sm:w-[60%] md:w-auto flex flex-col rounded-2xl bg-[#FFF8EA] border border-amber-200 border-b-4 border-b-amber-500 p-6"
              >
                <div
                  className="flex gap-1 mb-4"
                  aria-label={`৫ এর মধ্যে ${t.rating} রেটিং`}
                >
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < t.rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-amber-200"
                      }`}
                    />
                  ))}
                </div>

                <blockquote className="flex-1 text-base text-stone-700 leading-[1.9]">
                  “{t.comment}”
                </blockquote>

                <figcaption className="mt-5 flex items-center gap-3 border-t border-amber-200 pt-4">
                  <span className="shrink-0 w-11 h-11 rounded-full bg-[#3B1F0E] text-amber-300 text-lg font-bold flex items-center justify-center">
                    {[...new Intl.Segmenter("bn").segment(t.name)][0]?.segment}
                  </span>
                  <span>
                    <span className="block font-bold text-[#3B1F0E]">
                      {t.name}
                    </span>
                    <span className="block text-sm text-stone-500">
                      {t.location}
                    </span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-8 text-center">
            <a
              href="#products"
              className="inline-block rounded-full bg-gradient-to-b from-amber-400 to-amber-500 px-9 py-3.5 text-lg font-bold text-[#3B1F0E] border-b-4 border-amber-700 hover:brightness-105 active:border-b-2 active:translate-y-0.5 transition-all"
            >
              আপনিও অর্ডার করুন
            </a>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-14 md:py-20 bg-[#FFF8EA]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-5xl font-bold text-[#3B1F0E] leading-[1.35]">
              সাধারণ জিজ্ঞাসা
            </h2>
            <p className="mt-3 text-base md:text-lg text-stone-600">
              গুড় ও অর্ডার নিয়ে আপনার প্রশ্নের উত্তর
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={faq.q}
                  className={`overflow-hidden rounded-2xl border-2 bg-white transition-colors ${
                    isOpen ? "border-amber-500" : "border-amber-200"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      id={`faq-btn-${index}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      onClick={() => setActiveFaq(isOpen ? null : index)}
                      className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left text-base sm:text-lg font-bold text-[#3B1F0E]"
                    >
                      {faq.q}
                      <span
                        className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                          isOpen
                            ? "bg-[#3B1F0E] text-amber-300"
                            : "bg-amber-100 text-[#3B1F0E]"
                        }`}
                      >
                        <ChevronDown
                          className={`w-5 h-5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                        />
                      </span>
                    </button>
                  </h3>

                  {/* Smooth open and close */}
                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-btn-${index}`}
                    className={`grid transition-all duration-300 ${
                      isOpen
                        ? "grid-rows-[1fr] visible"
                        : "grid-rows-[0fr] invisible"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-4 sm:px-5 pb-5 text-base text-stone-600 leading-[1.9]">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Help box */}
          <div className="mt-8 rounded-2xl bg-[#3B1F0E] p-6 text-center">
            <p className="text-lg font-bold text-amber-50 mb-4">
              আরও কিছু জানতে চান?
            </p>
            <a
              href="tel:01700000000"
              className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3 font-bold text-[#3B1F0E] hover:bg-amber-300 transition-colors"
            >
              <PhoneCall className="w-5 h-5" />
              আমাদের কল করুন
            </a>
          </div>
        </div>
      </section>
      {/* SLIDE-OVER / CART DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <div
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm transition-opacity"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
              {/* Drawer Header */}
              <div className="p-5 border-b border-stone-200 flex items-center justify-between bg-amber-50/70">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-amber-800" />
                  <h3 className="font-bold text-base text-stone-900">
                    আপনার শপিং ব্যাগ ({totalCartCount})
                  </h3>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1 rounded-full text-stone-500 hover:bg-stone-200 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Body */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-20 text-stone-400">
                    <div className="text-5xl mb-3">🧺</div>
                    <p className="text-sm font-medium">ব্যাগে কোনো পণ্য নেই</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3 rounded-2xl bg-stone-50 border border-stone-200/80 gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{item.icon}</span>
                        <div>
                          <div className="text-xs font-bold text-stone-900">
                            {item.name}
                          </div>
                          <div className="text-[11px] text-stone-500">
                            {item.weight} • ৳{item.price}
                          </div>
                          <div className="font-bold text-xs text-amber-900 mt-1">
                            ৳{item.price * item.quantity}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center border border-stone-300 rounded-lg bg-white">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-1 text-stone-600 hover:text-amber-800"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2 text-xs font-bold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-1 text-stone-600 hover:text-amber-800"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition"
                          title="মুছে ফেলুন"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Drawer Footer */}
              {cart.length > 0 && (
                <div className="p-5 border-t border-stone-200 bg-stone-50 space-y-3">
                  <div className="flex justify-between items-center text-sm font-bold text-stone-900">
                    <span>উপমোট (Subtotal):</span>
                    <span className="text-lg text-amber-950">৳{subtotal}</span>
                  </div>
                  <p className="text-[11px] text-stone-500">
                    *ডেলিভারি চার্জ চেকআউটের সময় নির্ধারণ করা হবে
                  </p>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      const el = document.getElementById("checkout-section");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full py-3.5 rounded-xl bg-amber-900 hover:bg-amber-950 text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
                  >
                    <span>অর্ডারের জন্য এগিয়ে যান</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
