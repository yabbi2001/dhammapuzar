import { Copy, Check } from 'lucide-react';
import { DHAMMA_TOPICS } from '../../data/dhammapuzarData';

interface SectionProps {
  fontSizeClass: string;
  onCopyText: (text: string, id: string) => void;
  copiedId: string | null;
}

export function KantopSection({ fontSizeClass, onCopyText, copiedId }: SectionProps) {
  const topic = DHAMMA_TOPICS.find((t) => t.id === 'kantop');

  const handleCopy = () => {
    if (!topic) return;
    const text = topic.verses
      .map((v) => `${v.heading}\n${v.myanmar || ''}\n${v.pali || ''}`)
      .join('\n\n');
    onCopyText(text, 'kantop-full');
  };

  return (
    <section id="kantop" className="scroll-mt-28 space-y-6">
      <div className="border-b border-stone-200 pb-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200/80 p-1.5 flex items-center justify-center">
            <img src="/dhammapuzar/kantop.png" alt="Kantop" className="w-9 h-9 object-contain" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-sans">
              ၁။ ဘုရားကန်တော့ခန်း
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">Okasa & Worship Section</p>
          </div>
        </div>
        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-amber-50 text-slate-700 hover:text-amber-800 text-xs sm:text-sm font-semibold border border-stone-200 hover:border-amber-300 shadow-xs transition-colors"
        >
          {copiedId === 'kantop-full' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
          <span>ကူးယူရန်</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-stone-200/80 space-y-8">
        <div className="space-y-4">
          <h3 className="text-xl sm:text-2xl font-bold text-amber-800 border-l-4 border-amber-500 pl-3.5 font-sans">
            ဩကာသ ကန်တော့ခန်း
          </h3>
          <p className={`text-slate-800 ${fontSizeClass} indent-8 leading-loose font-medium`}>
            ဩကာသ၊ ဩကာသ၊ ဩကာသ ၊ ကာယကံ ၊ ဝစီကံ ၊ မနောကံ တည်းဟူသော အပြစ်ခပ်သိမ်း ၊ ပပျောက် ငြိမ်း၍ အသက်ရှည်စွာ အနာမဲ့ရေး၊ ရန်ဘေး ကင်းကြောင်း ကောင်းမှုမင်္ဂလာ ဖြစ်ပါစေခြင်း အကျိုးငှာ ပထမ , ဒုတိယ , တတိယ ၊ တစ်ကြိမ် , နှစ်ကြိမ် , သုံးကြိမ်မြောက်အောင် အပြစ်ခပ်သိမ်း ၊ ပပျောက် ငြိမ်း၍ အသက်ရှည်စွာ အနာမဲ့ရေး၊ ရန်ဘေး ကင်းကြောင်း ကောင်းမှုမင်္ဂလာ ဖြစ်ပါစေခြင်း အကျိုးငှာ ဘုရားရတနာ၊ တရားရတနာ၊ သံဃာရတနာ၊ ရတနာ မြတ်သုံးပါး (ဆရာသမား) တို့ကို၊ အရိုအသေ ၊ လက်အုပ်မိုး၍ ၊ ရှိခိုးပူဇော်၊ ဖူးမြော်မာန်လျှော့ ၊ ကန်တော့ပါ၏ အရှင်ဘုရား။
          </p>
          <p className="text-sm sm:text-base text-amber-900/80 italic bg-amber-50/70 p-4 rounded-xl border border-amber-200/70">
            (ဆုပေးမည့် ပုဂ္ဂိုလ် ရှိလျှင် ဤတွင် ရပ်ပါ။ ဆုပေးမည့် ပုဂ္ဂိုလ် မရှိလျှင် အောက်ပါအတိုင်း ဆက်ဆုတောင်းပါ။)
          </p>
        </div>

        <div className="space-y-4 pt-6 border-t border-stone-200/70">
          <h3 className="text-xl sm:text-2xl font-bold text-amber-800 border-l-4 border-amber-500 pl-3.5 font-sans">
            ဆုတောင်းနှင့် အဓိဋ္ဌာန်
          </h3>
          <p className={`text-slate-800 ${fontSizeClass} indent-8 leading-loose font-medium`}>
            ကန်တော့ရသော ကောင်းမှုကံ စေတနာတို့ကြောင့် အပါယ်လေးပါး၊ ကပ်သုံးပါး ၊ ရပ်ပြစ် ရှစ်ပါး ၊ ရန်သူမျိုးငါးပါး၊ ဝိပတ္တိ တရားလေးပါး၊ ဗျသနတရားငါးပါး၊ အနာမျိုး ကိုးဆယ့်ခြောက်ပါး၊ မိစ္ဆာဒိဋ္ဌိ ခြောက်ဆယ့် နှစ်ပါး တို့မှ အခါခပ်သိမ်း၊ ကင်းလွတ် ငြိမ်းသည်သာ ဖြစ်၍ မဂ်တရား ၊ ဖိုလ်တရား၊ နိဗ္ဗာန် တရားတော်မြတ်ကို လျင်မြန်စွာ ရပါလို၏ အရှင်ဘုရား။
          </p>
        </div>

        <div className="space-y-4 pt-6 border-t border-stone-200/70">
          <h3 className="text-xl sm:text-2xl font-bold text-amber-800 border-l-4 border-amber-500 pl-3.5 font-sans">
            သရဏဂုံ သုံးပါးနှင့် ငါးပါးသီလ ခံယူဆောက်တည်ခြင်း
          </h3>
          <div className="p-5 sm:p-6 rounded-2xl bg-[#FAF8F3] border border-amber-200/70 space-y-3">
            <p className="font-bold text-slate-900 text-lg sm:text-2xl leading-loose">ဗုဒ္ဓံ သရဏံ ဂစ္ဆာမိ။ ဓမ္မံ သရဏံ ဂစ္ဆာမိ။ သံဃံ သရဏံ ဂစ္ဆာမိ။</p>
            <p className="font-bold text-slate-900 text-lg sm:text-2xl leading-loose">ဒုတိယမ္ပိ ဗုဒ္ဓံ သရဏံ ဂစ္ဆာမိ။ ဒုတိယမ္ပိ ဓမ္မံ သရဏံ ဂစ္ဆာမိ။ ဒုတိယမ္ပိ သံဃံ သရဏံ ဂစ္ဆာမိ။</p>
            <p className="font-bold text-slate-900 text-lg sm:text-2xl leading-loose">တတိယမ္ပိ ဗုဒ္ဓံ သရဏံ ဂစ္ဆာမိ။ တတိယမ္ပိ ဓမ္မံ သရဏံ ဂစ္ဆာမိ။ တတိယမ္ပိ သံဃံ သရဏံ ဂစ္ဆာမိ။</p>
          </div>

          <div className="space-y-3 pt-3">
            <p className="text-slate-900 font-bold text-lg sm:text-xl">ငါးပါးသီလ သိက္ခာပုဒ်များ -</p>
            <ul className="space-y-3 text-slate-800 text-base sm:text-xl font-medium leading-loose">
              <li className="p-3.5 rounded-xl bg-[#FAF9F6] border border-stone-200/80">၁။ ပါဏာတိပါတာ ဝေရမဏိ သိက္ခာပဒံ သမာဒိယာမိ။</li>
              <li className="p-3.5 rounded-xl bg-[#FAF9F6] border border-stone-200/80">၂။ အဒိန္နာဒါနာ ဝေရမဏိ သိက္ခာပဒံ သမာဒိယာမိ။</li>
              <li className="p-3.5 rounded-xl bg-[#FAF9F6] border border-stone-200/80">၃။ ကာမေသုမိစ္ဆာစာရာ ဝေရမဏိ သိက္ခာပဒံ သမာဒိယာမိ။</li>
              <li className="p-3.5 rounded-xl bg-[#FAF9F6] border border-stone-200/80">၄။ မုသာဝါဒါ ဝေရမဏိ သိက္ခာပဒံ သမာဒိယာမိ။</li>
              <li className="p-3.5 rounded-xl bg-[#FAF9F6] border border-stone-200/80">၅။ သုရာမေရယမဇ္ဇပမာဒဋ္ဌာနာ ဝေရမဏိ သိက္ခာပဒံ သမာဒိယာမိ။</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
