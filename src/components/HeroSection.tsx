import { BookOpen, CalendarDays, Smartphone, ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onNavigateToServices: () => void;
  onNavigateToDownload: () => void;
}

export function HeroSection({ onNavigateToServices, onNavigateToDownload }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative pt-24 pb-16 md:pt-32 md:pb-20 bg-gradient-to-b from-[#FAF9F6] via-white to-[#FAF9F6] text-slate-900 overflow-hidden border-b border-stone-200/70"
    >
      {/* Subtle warm golden ambient glow behind hero visual */}
      <div className="absolute top-0 right-1/4 w-[520px] h-[520px] rounded-full bg-amber-200/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[420px] h-[420px] rounded-full bg-emerald-100/30 blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
        {/* Main Hero Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Copy & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200/80 text-amber-800 text-xs sm:text-sm font-semibold">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>ပါဠိ - မြန်မာ နှစ်ဘာသာ ဘုရားရှိခိုးနှင့် သုတ်တော်များ</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 leading-tight tracking-tight font-sans">
              ထွဋ် ဓမ္မပူဇာ
              <span className="block text-amber-700 mt-2 text-2xl sm:text-4xl font-bold">
                နေ့စဉ် ဝတ်ပြုပူဇော်ဖွယ် ဓမ္မကျမ်းစာများ
              </span>
            </h1>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
              ဘုရားရှိခိုးအမျိုးမျိုး၊ ပရိတ်ကြီး (၁၁) သုတ်၊ ၂၄ ပစ္စည်း မဟာပဋ္ဌာန်းပါဠိတော်၊ ဓမ္မစကြာ၊ ဂုဏ်တော်ကွန်ချာနှင့် မေတ္တာပို့ အမျှဝေတို့ကို သန့်ရှင်းကြည်လင်စွာ နေ့စဉ်ရွတ်ဖတ်ပူဇော်နိုင်ပါသည်။
            </p>

            {/* Pill CTA Buttons matching the preview */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <button
                onClick={onNavigateToServices}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm sm:text-base shadow-md shadow-amber-600/20 transition-all hover:-translate-y-0.5"
              >
                <BookOpen className="w-4 h-4" />
                <span>မာတိကာ ဖတ်ရှုရန်</span>
              </button>
              <button
                onClick={onNavigateToDownload}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-stone-50 text-slate-800 font-semibold text-sm sm:text-base border border-stone-300 hover:border-amber-400 shadow-xs transition-all hover:-translate-y-0.5"
              >
                <Smartphone className="w-4 h-4 text-amber-700" />
                <span>မိုဘိုင်းအက်ပ် ရယူရန်</span>
              </button>
            </div>
          </div>

          {/* Right Serene Buddha Lotus Illustration matching the preview */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[380px] sm:max-w-[430px] flex items-center justify-center">
              <div className="absolute inset-6 rounded-full bg-amber-100/40 blur-3xl pointer-events-none" />
              <img
                src="/dhammapuzar/hero_buddha_white.jpg"
                alt="ထွဋ် ဓမ္မပူဇာ - မြတ်စွာဘုရားရှင်"
                className="relative w-full h-auto object-contain mix-blend-multiply select-none pointer-events-none"
              />
            </div>
          </div>
        </div>

        {/* 3 Core Feature Cards directly below Hero matching preview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 1: DHAMMA TEXTS */}
          <button
            onClick={onNavigateToServices}
            className="group rounded-2xl bg-white p-6 border border-stone-200/90 hover:border-amber-300 shadow-xs hover:shadow-md transition-all text-left flex items-start gap-4 focus:outline-none"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200/70 flex items-center justify-center text-amber-700 shrink-0 group-hover:scale-105 transition-transform">
              <BookOpen className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-slate-900 font-bold text-sm tracking-wider uppercase">
                  DHAMMA TEXTS
                </h3>
                <ArrowRight className="w-4 h-4 text-amber-600 opacity-70 group-hover:translate-x-1 transition-transform" />
              </div>
              <p className="text-slate-600 text-sm mt-1.5 leading-relaxed font-sans">
                ထွဋ်ဓမ္မပူဇာ ကျမ်းစာများနှင့် ပါဠိ-မြန်မာ သုတ်တော်အစုံ
              </p>
            </div>
          </button>

          {/* Card 2: EVENTS */}
          <button
            onClick={onNavigateToServices}
            className="group rounded-2xl bg-white p-6 border border-stone-200/90 hover:border-amber-300 shadow-xs hover:shadow-md transition-all text-left flex items-start gap-4 focus:outline-none"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200/70 flex items-center justify-center text-amber-700 shrink-0 group-hover:scale-105 transition-transform">
              <CalendarDays className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-slate-900 font-bold text-sm tracking-wider uppercase">
                  EVENTS
                </h3>
                <ArrowRight className="w-4 h-4 text-amber-600 opacity-70 group-hover:translate-x-1 transition-transform" />
              </div>
              <p className="text-slate-600 text-sm mt-1.5 leading-relaxed font-sans">
                နေ့အလိုက် ပရိတ်ရွတ်ဖတ်နည်း၊ လပြည့် လကွယ် ဥပုသ်နေ့ရက်များ
              </p>
            </div>
          </button>

          {/* Card 3: APPLICATIONS */}
          <button
            onClick={onNavigateToDownload}
            className="group rounded-2xl bg-white p-6 border border-stone-200/90 hover:border-amber-300 shadow-xs hover:shadow-md transition-all text-left flex items-start gap-4 focus:outline-none"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200/70 flex items-center justify-center text-amber-700 shrink-0 group-hover:scale-105 transition-transform">
              <Smartphone className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-slate-900 font-bold text-sm tracking-wider uppercase">
                  APPLICATIONS
                </h3>
                <ArrowRight className="w-4 h-4 text-amber-600 opacity-70 group-hover:translate-x-1 transition-transform" />
              </div>
              <p className="text-slate-600 text-sm mt-1.5 leading-relaxed font-sans">
                အင်တာနက်မလိုဘဲ ရွတ်ဖတ်နိုင်သည့် ထွဋ် ဓမ္မပူဇာ မိုဘိုင်းအက်ပ်
              </p>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
