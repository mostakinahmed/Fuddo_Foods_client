import React from "react";
import {
  PhoneCall,
  MapPin,
  Clock,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";

const PRODUCT_LINKS = [
  "যশোরের খাঁটি পাটালি গুড়",
  "দানাদার নলেন গুড়",
  "কাঁচের বয়ামের তরল ঝোলা গুড়",
  "ফ্যামিলি মেগা কম্বো প্যাকেজ",
];

export default function BDGeoFooter() {
  return (
    <footer className="bg-[#1F1007] text-amber-50/80 border-t-4 border-amber-500">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Order strip */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 py-10 border-b border-white/10 text-center md:text-left">
          <p className="text-2xl md:text-3xl font-bold text-white leading-snug">
            শীতের খাঁটি খেজুরের গুড় আজই ঘরে আনুন
          </p>
          <a
            href="#products"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-b from-amber-400 to-amber-500 px-9 py-3.5 text-lg font-bold text-[#3B1F0E] border-b-4 border-amber-700 hover:brightness-105"
          >
            <ShoppingBag className="w-5 h-5" />
            এখনই অর্ডার করুন
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-12">
          <div>
            <img
              src="/logo.png"
              alt="ফুদ্দো ফুডস"
              className="w-32 mb-4 rounded-xl bg-[#FFFBF2] p-2"
            />
            <p className="text-sm leading-[1.9]">
              ফুদ্দো ফুডস আপনাদের জন্য নিয়ে এসেছে যশোরের প্রত্যন্ত অঞ্চলের
              খাঁটি, ঐতিহ্যবাহী ও চিনিমুক্ত খেজুরের গুড়।
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold text-amber-300 mb-4">
              আমাদের পণ্যসমূহ
            </h4>
            <ul className="space-y-3 text-sm">
              {PRODUCT_LINKS.map((name) => (
                <li key={name}>
                  <a
                    href="#products"
                    className="hover:text-amber-300 transition-colors"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-amber-300 mb-4">হেল্পলাইন</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="tel:01700000000"
                  className="flex items-center gap-2 text-lg font-bold text-white hover:text-amber-300"
                >
                  <PhoneCall className="w-5 h-5 text-amber-400" />
                  ০১৭০০-০০০০০০
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" />
                সকাল ৯টা থেকে রাত ১০টা
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400" />
                যশোর / ঢাকা, বাংলাদেশ
              </li>
              <li>ডেলিভারি সময়: ২৪ থেকে ৭২ ঘণ্টা</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-amber-300 mb-4">
              রিটার্ন পলিসি
            </h4>
            <p className="text-sm leading-[1.9] mb-4">
              পণ্য গ্রহণের সময় প্যাকেজিং বা মানে কোনো ত্রুটি পেলে সাথে সাথে
              ডেলিভারি ম্যানের কাছে ফেরত দিতে পারবেন।
            </p>
            <p className="flex items-start gap-2 rounded-xl border border-amber-500/30 bg-white/5 p-3 text-sm">
              <ShieldCheck className="w-5 h-5 shrink-0 text-amber-400" />
              ক্যাশ অন ডেলিভারি: পণ্য বুঝে নিয়ে পেমেন্ট করুন।
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 py-6 text-sm text-amber-50/60">
          <p>
            © {new Date().getFullYear()} ফুদ্দো ফুডস (Fuddo Foods)। সর্বস্বত্ব
            সংরক্ষিত।
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-amber-300">
              গোপনীয়তা নীতি
            </a>
            <a href="#" className="hover:text-amber-300">
              শর্তাবলী
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
