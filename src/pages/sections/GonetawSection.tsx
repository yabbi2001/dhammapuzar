import { DHAMMA_TOPICS } from '../../data/dhammapuzarData';

export function GonetawSection() {
  const topic = DHAMMA_TOPICS.find((t) => t.id === 'gonetaw');

  return (
    <section id="gonetaw" className="scroll-mt-28 space-y-6">
      <div className="border-b border-stone-200 pb-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200/80 p-1.5 flex items-center justify-center">
            <img src="/dhammapuzar/conchar.png" alt="Gonetaw Kunchar" className="w-9 h-9 object-contain" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-sans">
              ၇။ ဂုဏ်တော်ကွန်ချာ
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">Gonetaw Kunchar</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-stone-200/80 space-y-8">
        <p className="text-amber-900 bg-amber-50/70 p-5 rounded-2xl border border-amber-200/70 font-semibold text-base sm:text-xl leading-relaxed">
          တောင်တန်းသာသနာပြုဆရာတော် ဦးဥတ္တမသာရ ၏ ဘေးရန်ကင်းကွာ စီးပွားဖြာသည့် ဂုဏ်တော်ကွန်ချာ အပြည့်အစုံ
        </p>

        <div className="space-y-4">
          {topic?.verses[0]?.items?.map((item, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-[#FAF9F6] border border-stone-200/80 space-y-2">
              <span className="text-xs sm:text-sm font-bold text-amber-700 uppercase tracking-wide">ဂုဏ်တော်ကွန်ချာ အပိုဒ် ({idx + 1})</span>
              <p className="text-slate-900 font-bold text-base sm:text-xl leading-loose">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
