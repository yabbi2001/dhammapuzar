interface SectionProps {
  fontSizeClass: string;
}

export function DahamasetSection({ fontSizeClass }: SectionProps) {
  return (
    <section id="dahamaset" className="scroll-mt-28 space-y-6">
      <div className="border-b border-stone-200 pb-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200/80 p-1.5 flex items-center justify-center">
            <img src="/dhammapuzar/setkyar.png" alt="Dhammacakka" className="w-9 h-9 object-contain" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-sans">
              ၅။ ဓမ္မစကြာပါဠိတော်
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">Dhammacakkappavattana Sutta</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-stone-200/80 space-y-8">
        <div className="space-y-4">
          <h3 className="text-xl sm:text-2xl font-bold text-amber-800 font-sans">ဓမ္မစကြာ တရားတော် သမိုင်းနှင့် အနှစ်ချုပ်</h3>
          <p className={`text-slate-800 ${fontSizeClass} indent-8 leading-loose font-medium`}>
            ဗုဒ္ဓရှင်တော် ဂေါတမမြတ်စွာဘုရားသည် မဟာသက္ကရာဇ် ၁၀၃ ခုနှစ်၊ ဝါဆိုလပြည့်နေ့ နေ့ဝင်လထွက်အချိန်၌ “အရှင်ကောဏ္ဍည၊ အရှင်ဝပ္ပ၊ အရှင်ဘဒ္ဒိယ၊ အရှင်မဟာနာမ်၊ အရှင်အဿဇိ” ပဉ္စဝဂ္ဂီငါးဦးတို့ကို ဘုရားဖြစ်တော်မူကြောင်း ဝန်ခံ၍ ဓမ္မစကြာတရားတော်ကို အိန္ဒိယနိုင်ငံ ဗာရာဏသီပြည် မိဂဒါဝုန်တောဝယ် ဟောကြားတော်မူခဲ့ပါသည်။
          </p>
          <p className={`text-slate-700 ${fontSizeClass} indent-8 leading-loose`}>
            ဓမ္မစကြာ တရားတော်သည် ဝိနည်းမဟာဝါ ပါဠိတော်၌ “ပဉ္စဝဂ္ဂိယ ကထာ” အမည်ဖြင့် လာရှိပြီး ပဋိသမ္ဘိဒါမဂ္ဂ ပါဠိတော်၌ “ဓမ္မစက္က ပဝတ္တနဝါ” အမည်ဖြင့် လာရှိကာ မဟာဝဂ္ဂသံယုတ်ပါဠိတော်၌ “ဓမ္မစက္က ပဝတ္တနသုတ္တ” အမည်ဖြင့် လာရှိပါသည်။ သစ္စာလေးပါး မြတ်တရားကို ညွှန်းဆိုသော ဒေသနာတော်ဖြစ်၍ ပိဋကတ်သုံးပုံ၏ အနှစ်ချုပ်တရားဟု အဋ္ဌကထာဆရာကြီးများက ညွှန်းဆိုကြပါသည်။ ဓမ္မစက္ကပဝတ္တန၏ အဓိပ္ပာယ်မှာ “တရားတည်းဟူသော စက်ကို ဖြစ်စေခြင်း၊ လည်စေခြင်း” ဟု အဓိပ္ပာယ်ရပါသည်။
          </p>
        </div>

        <div className="pt-6 border-t border-stone-200/70 space-y-4">
          <h3 className="text-xl sm:text-2xl font-bold text-amber-800 font-sans">ဓမ္မစကြာ နိဒါန်းပါဠိတော်</h3>
          <div className="p-6 rounded-2xl bg-[#FAF8F3] border border-amber-200/70 font-bold text-slate-900 leading-loose text-base sm:text-xl">
            ဧဝံ မေ သုတံ- ဧကံ သမယံ ဘဂဝါ ဗာရာဏသိယံ ဝိဟရတိ ဣသိပတနေ မိဂဒါယေ။ တတြ ခေါ ဘဂဝါ ပဉ္စဝဂ္ဂိယေ ဘိက္ခူ အာမန္တေသိ - ဒွေမေ ဘိက္ခဝေ အန္တာ ပဗ္ဗဇိတေန န သေဝိတဗ္ဗာ၊ ကတမေ ဒွေ? ယော စာယံ ကာမေသု ကာမသုခလ္လိကာနုယောဂေါ ဟီနော ဂမ္မော ပေါထုဇ္ဇနိကော အနရိယော အနတ္ထသံဟိတော၊ ယော စာယံ အတ္တကိလမထာနုယောဂေါ ဒုက္ခော အနရိယော အနတ္ထသံဟိတော။
          </div>
        </div>
      </div>
    </section>
  );
}
