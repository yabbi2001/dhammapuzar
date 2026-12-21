import { Check } from 'lucide-react';
import { DHAMMA_TOPICS } from '../../data/dhammapuzarData';

export function PahtanSection() {
  const topic = DHAMMA_TOPICS.find((t) => t.id === 'pahtan');

  return (
    <section id="pahtan" className="scroll-mt-28 space-y-6">
      <div className="border-b border-stone-200 pb-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200/80 p-1.5 flex items-center justify-center">
            <img src="/dhammapuzar/pahtanathan.png" alt="Patthana Details" className="w-9 h-9 object-contain" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-sans">
              ၄။ ပဋ္ဌာန်းပါဠိတော် အကျယ် နှင့် အသံထွက်
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">Patthana with Pronunciation & Benefits</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-stone-200/80 space-y-8">
        <div className="space-y-4">
          <h3 className="text-xl sm:text-2xl font-bold text-amber-800 font-sans">
            ပဋ္ဌာန်းဒေသနာတော်၏ ဥဒ္ဒေသ၊ နိဒ္ဒေသတို့ကို ရွတ်ဆိုသဖြင့် ရရှိနိုင်သည့် အကျိုး (၆) ပါး
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {topic?.benefits?.map((benefit, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-[#FAF9F6] border border-stone-200/80 text-slate-800 text-base sm:text-lg font-medium flex items-start gap-3">
                <Check className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-stone-200/70 space-y-5">
          <h3 className="text-xl sm:text-2xl font-bold text-amber-800 font-sans">ဟေတုပစ္စည်း အကျယ်နှင့် အသံထွက်ဖတ်ကြားနည်း</h3>
          <div className="p-5 rounded-2xl bg-[#FAF8F3] border border-amber-200/70 space-y-2">
            <span className="text-xs sm:text-sm font-bold text-amber-700 uppercase tracking-wide">ပါဠိတော် -</span>
            <p className="font-bold text-slate-900 text-lg sm:text-2xl leading-loose">
              ဟေတုပစ္စယောတိ ဟေတူ ဟေတုသမ္ပယုတ္တကာနံ ဓမ္မာနံ တံသမုဋ္ဌာနာနဉ္စ ရူပါနံ ဟေတုပစ္စယေန ပစ္စယော။
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-2">
            <span className="text-xs sm:text-sm font-bold text-amber-800 uppercase tracking-wide">မြန်မာ အသံထွက် -</span>
            <p className="text-slate-900 font-bold text-lg sm:text-2xl leading-loose">
              ဟေတု ပစ္စယောတိ - ဟေတူ ဟေတု သမ်ပယုတ်တကာနံ ဒမ်မာနံ တံသမုတ်ဌာနာနဉ်စ ရူပါနံ ဟေတု ပစ္စယေန ပစ္စယော။
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-stone-200/80 space-y-1.5">
            <span className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wide">အနက်အဓိပ္ပာယ် -</span>
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-medium">
              ဟေတုပစ္စယောတိ = အရင်းအမြစ်ဖြစ်သော အကြောင်းတရားဟူသည်ကား။ ဟေတူ = လောဘ၊ ဒေါသ၊ မောဟ၊ အလောဘ၊ အဒေါသ၊ အမောဟ ဟူသော အကြောင်းတရားတို့သည်။
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
