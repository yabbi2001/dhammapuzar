import { Volume2, Compass, BookOpen, Sparkles } from 'lucide-react';
import { SITE_INFO } from '../data/dhammapuzarData';

export function AboutSection() {
  return (
    <section id="about" className="py-20 border-b border-stone-200/70 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="text-emerald-700 font-semibold text-xs sm:text-sm tracking-wider uppercase inline-block px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/80">
            အကြောင်းအရာ
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 font-sans tracking-tight">
            ထွဋ် ဓမ္မပူဇာ အက်ပလီကေးရှင်း၏ အဓိက အင်္ဂါရပ်များ
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            {SITE_INFO.aboutIntro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SITE_INFO.aboutFeatures.map((feat, idx) => (
            <div
              key={idx}
              className="bg-[#FAF9F6] rounded-2xl p-6 shadow-xs border border-stone-200/80 hover:border-amber-300 hover:bg-white hover:shadow-md transition-all duration-300 group hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-amber-700 mb-4 group-hover:scale-110 group-hover:bg-amber-100/70 transition-all">
                {idx === 0 && <Volume2 className="w-6 h-6" />}
                {idx === 1 && <Compass className="w-6 h-6" />}
                {idx === 2 && <BookOpen className="w-6 h-6" />}
                {idx === 3 && <Sparkles className="w-6 h-6" />}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 font-sans group-hover:text-amber-700 transition-colors">
                {feat.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
