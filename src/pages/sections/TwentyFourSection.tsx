import { DHAMMA_TOPICS } from '../../data/dhammapuzarData';

export function TwentyFourSection() {
  const topic = DHAMMA_TOPICS.find((t) => t.id === 'twentyfour');

  return (
    <section id="twentyfour" className="scroll-mt-28 space-y-6">
      <div className="border-b border-stone-200 pb-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200/80 p-1.5 flex items-center justify-center">
            <img src="/dhammapuzar/pahtan.png" alt="Patthana" className="w-9 h-9 object-contain" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-sans">
              ၃။ ၂၄ ပစ္စည်းမဟာ ပဋ္ဌာန်းပါဠိတော်
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">24 Patthana Conditions</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-stone-200/80 space-y-8">
        <p className="text-amber-900 text-lg sm:text-xl font-medium leading-relaxed bg-amber-50/70 p-5 rounded-2xl border border-amber-200/70">
          ဤ (၂၄) ပစ္စည်းကို နေ့စဉ် နေ့တိုင်း ပွားများ ရသော အကျိုးအားကြောင့် ကောင်းကျိုးလိုရာ ဆန္ဒများ တစ်လုံးတစ်ဝတည်း ပြည့်စုံ ရပါစေသား။
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {topic?.verses[0]?.items?.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-[#FAF9F6] hover:bg-amber-50/50 border border-stone-200/80 hover:border-amber-300 transition-all flex items-center gap-3.5 font-bold text-slate-800 text-base sm:text-xl group"
            >
              <div className="w-8 h-8 rounded-full bg-amber-600 text-white text-xs sm:text-sm font-bold flex items-center justify-center flex-shrink-0 shadow-xs">
                {idx + 1}
              </div>
              <span className="group-hover:text-amber-800 transition-colors">{item.replace(/^[၀-၉0-9]+\s*။\s*/, '')}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
