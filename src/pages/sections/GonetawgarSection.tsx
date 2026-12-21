import { DHAMMA_TOPICS } from '../../data/dhammapuzarData';

export function GonetawgarSection() {
  const topic = DHAMMA_TOPICS.find((t) => t.id === 'gonetawgar');

  return (
    <section id="gonetawgar" className="scroll-mt-28 space-y-6">
      <div className="border-b border-stone-200 pb-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200/80 p-1.5 flex items-center justify-center">
            <img src="/dhammapuzar/garhtar.png" alt="Gathas" className="w-9 h-9 object-contain" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-sans">
              ၈။ ဂုဏ်တော် ဂါထာများ
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">Buddha Guna & Protective Gathas</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-stone-200/80 space-y-8">
        <h3 className="text-xl sm:text-2xl font-bold text-amber-800 font-sans">ဘုရား ဂုဏ်တော် ကိုးပါး အနက်အဓိပ္ပာယ် အပြည့်အစုံ</h3>

        <div className="space-y-4">
          {topic?.verses[0]?.items?.map((item, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-[#FAF9F6] border border-stone-200/80">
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
