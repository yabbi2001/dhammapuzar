import { ShieldCheck } from 'lucide-react';
import { DHAMMA_TOPICS } from '../../data/dhammapuzarData';

export function PaiteSection() {
  const topic = DHAMMA_TOPICS.find((t) => t.id === 'paite');

  return (
    <section id="paite" className="scroll-mt-28 space-y-6">
      <div className="border-b border-stone-200 pb-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200/80 p-1.5 flex items-center justify-center">
            <img src="/dhammapuzar/parate.png" alt="Paritta" className="w-9 h-9 object-contain" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-sans">
              ၂။ ပရိတ်ကြီး (၁၁) သုတ်
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">11 Maha Paritta Suttas</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-stone-200/80 space-y-8">
        <div className="space-y-2">
          <h3 className="text-xl sm:text-2xl font-bold text-amber-800 font-sans">နေ့အလိုက် ပရိတ်ရွတ်ဖတ်ခဲ့ကြပုံ</h3>
          <p className="text-slate-600 text-base sm:text-lg">
            အသင်းအဖွဲ့ဖြင့် ရွတ်သူများအနေဖြင့် ညှိနှိုင်း၍ ရွတ်ဆိုကြရန် ဖြစ်ပြီး တစ်ဦးချင်း ရွတ်ဆိုသူများ အနေဖြင့် နေ့အလိုက် ရွတ်ဆိုမည် ဆိုပါက -
          </p>
        </div>

        {/* Schedule Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {topic?.schedule?.map((item, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-5 rounded-2xl bg-[#FAF9F6] border border-stone-200/80 flex items-center justify-between gap-4 hover:border-amber-300 hover:bg-amber-50/30 transition-all"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-amber-600 text-white flex items-center justify-center font-bold text-sm flex-shrink-0 shadow-xs">
                  {idx + 1}
                </div>
                <div>
                  <span className="font-bold text-amber-700 text-sm sm:text-base block">{item.day}</span>
                  <span className="text-slate-900 text-base sm:text-xl font-bold">{item.sutta}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-emerald-50/60 rounded-2xl p-6 border border-emerald-200/70 space-y-3">
          <h4 className="font-bold text-emerald-800 text-base sm:text-lg flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <span>ရွတ်ဖတ်ပူဇော်ခြင်း အကျိုးကျေးဇူး</span>
          </h4>
          <ul className="text-slate-700 text-base sm:text-lg space-y-2.5 list-disc list-inside leading-relaxed">
            <li>ပရိတ်တော်များကို နေ့အလိုက် ရွတ်ဆိုပြီးတိုင်း မေတ္တာပို့ရမည်။ အမျှပေးဝေရမည် ဖြစ်ပါသည်။</li>
            <li>ဗုဒ္ဓ၏ ဒေသနာတော်များသည် ဘယ်နေ့ ဘယ်အချိန် ရွတ်ရွတ် ရွတ်ဖတ်ကောင်းသည်သာ ဖြစ်ပါသည်။</li>
            <li>မိမိတို့၏ သဒ္ဓါနှင့် သီလ အားကောင်းမှု ပေါ်တွင် အခြေခံ၍ လောကီလောကုတ် ကောင်းကျိုးချမ်းသာများ လက်ငင်းရရှိနိုင်ပါသည်။</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
