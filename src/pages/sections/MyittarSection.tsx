import { Copy, Check } from 'lucide-react';
import { DHAMMA_TOPICS } from '../../data/dhammapuzarData';

interface SectionProps {
  fontSizeClass: string;
  onCopyText: (text: string, id: string) => void;
  copiedId: string | null;
}

export function MyittarSection({ fontSizeClass, onCopyText, copiedId }: SectionProps) {
  const topic = DHAMMA_TOPICS.find((t) => t.id === 'myittar');

  const handleCopy = () => {
    if (!topic) return;
    const text = topic.verses
      .map((v) => `${v.heading}\n${v.myanmar || ''}`)
      .join('\n\n');
    onCopyText(text, 'myittar-full');
  };

  return (
    <section id="myittar" className="scroll-mt-28 space-y-6">
      <div className="border-b border-stone-200 pb-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200/80 p-1.5 flex items-center justify-center">
            <img src="/dhammapuzar/sutaung.png" alt="Metta" className="w-9 h-9 object-contain" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-sans">
              ၁၀။ မေတ္တာပို့ အမျှ ဝေ အမျိုးမျိုး
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">Loving Kindness & Merits Sharing</p>
          </div>
        </div>
        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-amber-50 text-slate-700 hover:text-amber-800 text-xs sm:text-sm font-semibold border border-stone-200 hover:border-amber-300 shadow-xs transition-colors"
        >
          {copiedId === 'myittar-full' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
          <span>ကူးယူရန်</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-stone-200/80 space-y-8">
        <div className="space-y-4">
          <h3 className="text-xl sm:text-2xl font-bold text-amber-800 border-l-4 border-amber-500 pl-3.5 font-sans">
            ဆုတောင်းပတ္ထနာ တရားတော်
          </h3>
          <p className={`text-slate-800 ${fontSizeClass} indent-8 leading-loose font-medium`}>
            ဤသို့လျှင် သုံးလောက ထွတ်ထား သဗ္ဗညု ရှင်တော် မြတ်ဘုရား၏ ဘုန်းတော် ၊ ဂုဏ်တော်၊ တန်ခိုးတော်နှင့် ဉာဏ်တော် အဖုံဖုံ ကျေးဇူးဂုဏ်ကို ကြည်ယုံမျှော်မှန်း လှူဒါန်း ဆက်ကပ်ရသော ဤဒါန ကောင်းမှု၊ ဆောက်တည်ရသော သီလ ကောင်းမှု၊ ပွားများရသော ဘာဝနာ ကောင်းမှု အစုစု တို့ကြောင့် တပည့်တော် (တို့)သည် ပညာရှိ သူတော်ကောင်း တို့နှင့်သာ တွေ့ကြုံဆုံဆည်း ပေါင်းသင်း ဆက်ဆံ ရ၍ ပညာရှိ သူတော်ကောင်းတို့ ဟောပြောသော တရားမှန် စကားမှန်တို့ ကို နာခံ မှတ်သားရသဖြင့် ပညာရှိ သူတော်ကောင်းတို့ ကျင့်ကြံနေထိုင် ကြသည့် အတိုင်း ဆင်းရဲ ငြိမ်းကြောင်း အကျင့်ကောင်း အကျင့်မှန် တို့ကို ကျင့်ကြံ ပွားများ ကြိုးစား အားထုတ် နိုင်(ကြ) သဖြင့် ဆင်းရဲ ခပ်သိမ်း ကင်းငြိမ်းရာ မြတ်နိဗ္ဗာန်ကို လျင်မြန်စွာ မျက်မှောက် ပြုရ ပါလို (ကုန်) ၏ အရှင်ဘုရား။
          </p>
        </div>

        <div className="pt-6 border-t border-stone-200/70 space-y-5">
          <h3 className="text-xl sm:text-2xl font-bold text-amber-800 border-l-4 border-amber-500 pl-3.5 font-sans">
            အမျှပေးဝေခြင်း
          </h3>
          <p className={`text-slate-800 ${fontSizeClass} indent-8 leading-loose font-medium`}>
            ဤကောင်းမှု အစုစု၏ အဖို့ဘာဂကို မိဘဘိုးဘွား ဆရာသမားတို့မှ စ၍ အလုံးစုံသော သတ္တဝါတို့အား အမျှပေးဝေ ပါကုန်၏။ အမျှရ၍ ကိုယ်စိတ်နှစ်ဖြာ ချမ်းသာ ကြပါစေ။
          </p>

          <div className="p-8 sm:p-10 rounded-3xl bg-amber-50/70 border border-amber-200/80 text-center space-y-4 shadow-xs">
            <p className="text-2xl sm:text-4xl font-extrabold text-amber-800 font-sans tracking-wide">
              အမျှ... အမျှ... အမျှ... ယူတော်မူ ကြပါကုန်လော့။
            </p>
            <p className="text-2xl sm:text-4xl font-extrabold text-amber-700 font-sans tracking-wide">
              သာဓု... သာဓု... သာဓု။
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
