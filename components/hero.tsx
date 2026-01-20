import { Phone, Facebook, Star, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=100083372859409"; 
const PHONE_NUMBER = "tel:+21692342843"; 
export function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      
      {/* Background Image with Gradient Overlay for better text readability */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: "url('/images/plumbing-hero.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-slate-900/80 to-slate-900/90 z-0" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-12 flex flex-col items-center text-center gap-6">
        
        {/* Trust Badge (Social Proof) - استغلال للـ 1.2k followers */}
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm border border-white/20 animate-in fade-in slide-in-from-top-4 duration-700">
          <span className="flex text-yellow-400">
            <Star className="w-4 h-4 fill-current" />
            <Star className="w-4 h-4 fill-current" />
            <Star className="w-4 h-4 fill-current" />
            <Star className="w-4 h-4 fill-current" />
            <Star className="w-4 h-4 fill-current" />
          </span>
          <span dir="rtl">موثوق به من طرف +1200 حريف في تونس</span>
        </div>

        {/* Main Headline */}
        <h1 
          className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-7xl text-balance max-w-4xl" 
          dir="rtl"
        >
          عندك Fuite ولا انسداد؟ <br/>
          <span className="text-blue-400">نجوك وين ما تكون في 30 دقيقة</span>
        </h1>

        {/* Sub-headline */}
        <p 
          className="text-lg text-slate-300 md:text-xl max-w-2xl mx-auto leading-relaxed" 
          dir="rtl"
        >
          خدمة سباكة استعجالية 24/7 في تونس العاصمة والضواحي. 
          إصلاح فوري، نظافة، وضمان على الخدمة.
        </p>

        {/* Action Buttons Container */}
        <div className="flex flex-col sm:flex-row gap-4 mt-6 w-full sm:w-auto">
          
          {/* Primary Button: Call Now (مع Pulse Effect باش يجلب الانتباه) */}
          <a
            href={PHONE_NUMBER}
            className="group relative inline-flex items-center justify-center gap-3 rounded-xl bg-red-600 px-8 py-4 text-xl font-bold text-white shadow-xl transition-all hover:bg-red-700 hover:scale-105 active:scale-95 ring-offset-2 focus:ring-2 focus:ring-red-500"
          >
            <span className="absolute -inset-1 rounded-xl bg-red-500/50 animate-pulse group-hover:hidden"></span>
            <Phone className="h-6 w-6 animate-bounce" />
            <span dir="rtl">كلم السباك توة</span>
          </a>

          {/* Secondary Button: Facebook */}
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-8 py-4 text-lg font-bold text-white shadow-lg transition-all hover:bg-blue-700 hover:-translate-y-1 active:scale-95"
          >
            <Facebook className="h-6 w-6" />
            <span>Voir sur Facebook</span>
          </a>
        </div>

        {/* Features List (Small details that matter) */}
        <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm font-medium text-slate-300">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="text-green-400 w-5 h-5" />
            <span>Devis Gratuit</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="text-green-400 w-5 h-5" />
            <span>Dispo 24/7</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="text-green-400 w-5 h-5" />
            <span>Intervention Rapide</span>
          </div>
        </div>

      </div>
    </section>
  )
}
